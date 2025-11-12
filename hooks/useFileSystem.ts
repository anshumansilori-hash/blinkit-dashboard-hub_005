import { useState, useEffect, useCallback } from 'react';
import type { FileSystemItem, ItemType, UseFileSystem } from '../types';

const LOCAL_STORAGE_KEY = 'supersetDashboardManagerData';
const ROOT_FOLDER: FileSystemItem = { id: 'root', name: 'Home', type: 'folder', parentId: null };

export const useFileSystem = (): UseFileSystem => {
  const [items, setItems] = useState<FileSystemItem[]>([]);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        if (parsedData.length > 0) {
          setItems(parsedData);
        } else {
          setItems([ROOT_FOLDER]);
        }
      } else {
        setItems([ROOT_FOLDER]);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      setItems([ROOT_FOLDER]);
    }
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [items]);

  const getItem = useCallback((id: string) => items.find(item => item.id === id), [items]);

  const getChildren = useCallback((parentId: string | null) => {
    return items.filter(item => item.parentId === parentId).sort((a, b) => {
      if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }, [items]);

  const getFolderPath = useCallback((itemId: string | null): FileSystemItem[] => {
    if (!itemId) return [];
    const path: FileSystemItem[] = [];
    let currentItem = getItem(itemId);
    while (currentItem) {
      path.unshift(currentItem);
      currentItem = currentItem.parentId ? getItem(currentItem.parentId) : undefined;
    }
    return path;
  }, [getItem]);

  const addItem = (name: string, type: ItemType, parentId: string | null, url: string = '', description: string = '', tags: string = '', owner: string = '') => {
    const newItem: FileSystemItem = {
      id: `item_${new Date().getTime()}_${Math.random()}`,
      name,
      type,
      parentId,
      description,
      tags,
      ...(type === 'file' && { url, owner }),
    };
    setItems(current => [...current, newItem]);
  };

  const updateItem = (id: string, newName: string, newUrl?: string, newDescription?: string, newTags?: string, newOwner?: string) => {
    setItems(current => current.map(item => {
      if (item.id === id) {
        const updatedItem: FileSystemItem = { 
          ...item, 
          name: newName,
          description: newDescription,
          tags: newTags,
        };
        if (item.type === 'file') {
            if (newUrl !== undefined) updatedItem.url = newUrl;
            if (newOwner !== undefined) updatedItem.owner = newOwner;
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const deleteItem = (itemId: string) => {
    const itemsToDelete = new Set<string>([itemId]);
    const queue: string[] = [itemId];

    while (queue.length > 0) {
      const currentId = queue.shift()!;
      items.forEach(item => {
        if (item.parentId === currentId) {
          itemsToDelete.add(item.id);
          if (item.type === 'folder') {
            queue.push(item.id);
          }
        }
      });
    }

    setItems(current => current.filter(item => !itemsToDelete.has(item.id)));
  };
  
  return { items, getItem, getChildren, getFolderPath, addItem, updateItem, deleteItem };
};