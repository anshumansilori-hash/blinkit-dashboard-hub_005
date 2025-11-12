import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { UseFileSystem, FileSystemItem, ItemType } from '../types';
import { FolderIcon, FileIcon, MoreVerticalIcon, PlusIcon } from './icons';
import CreateItemModal from './modals/CreateItemModal';
import RenameItemModal from './modals/RenameItemModal';
import ConfirmDeleteModal from './modals/ConfirmDeleteModal';
import Breadcrumbs from './Breadcrumbs';

interface ContentViewProps {
  fileSystem: UseFileSystem;
  currentFolderId: string;
  onNavigate: (folderId: string) => void;
}

const ContentView: React.FC<ContentViewProps> = ({ fileSystem, currentFolderId, onNavigate }) => {
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [itemToRename, setItemToRename] = useState<FileSystemItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<FileSystemItem | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  
  const children = fileSystem.getChildren(currentFolderId);

  const handleCreate = (name: string, type: ItemType, url?: string, description?: string, tags?: string, owner?: string) => {
    fileSystem.addItem(name, type, currentFolderId, url, description, tags, owner);
    setCreateModalOpen(false);
  };

  const handleRename = (id: string, newName: string, newUrl?: string, newDescription?: string, newTags?: string, newOwner?: string) => {
    fileSystem.updateItem(id, newName, newUrl, newDescription, newTags, newOwner);
    setItemToRename(null);
  };

  const handleDelete = (id: string) => {
    fileSystem.deleteItem(id);
    setItemToDelete(null);
  };

  const menuRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setActiveMenu(null);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]);

  return (
    <div className="p-6 h-full flex flex-col">
      <header className="flex justify-between items-center mb-6 pb-4 border-b border-border">
        <Breadcrumbs fileSystem={fileSystem} currentFolderId={currentFolderId} onNavigate={onNavigate} />
        <button
          onClick={() => setCreateModalOpen(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-all shadow-sm font-semibold"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          Add New
        </button>
      </header>

      {children.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-muted">
            <FolderIcon className="w-24 h-24 text-border mb-4"/>
            <p className="text-xl font-medium text-secondary">This folder is empty</p>
            <p>Click "Add New" to create a folder or a dashboard link.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {children.map(item => (
            <div key={item.id} className="relative group flex">
              <div
                onDoubleClick={() => item.type === 'folder' && onNavigate(item.id)}
                className="flex flex-col p-4 text-center bg-surface rounded-lg cursor-pointer hover:shadow-md hover:-translate-y-1 border border-border transition-all w-full"
              >
                <div className="flex-shrink-0">
                    {item.type === 'folder' ? (
                    <FolderIcon className="w-16 h-16 text-primary mb-2" />
                    ) : (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center">
                        <FileIcon className="w-16 h-16 text-muted mb-2" />
                    </a>
                    )}
                </div>

                <div className="flex-grow flex flex-col justify-start w-full min-h-[4rem]">
                    <span className="w-full text-sm break-words font-medium text-secondary">{item.name}</span>
                    {item.description && (
                        <p className="text-xs text-muted mt-1 w-full break-words">{item.description}</p>
                    )}
                    {item.type === 'file' && item.owner && (
                        <p className="text-xs text-muted mt-1 w-full break-words">
                        <span className="font-semibold">Owner:</span> {item.owner}
                        </p>
                    )}
                </div>
                
                {item.tags && item.tags.trim() && (
                    <div className="flex-shrink-0 flex flex-wrap gap-1 mt-2 justify-center pt-2 border-t border-border w-full">
                        {item.tags.split(',').map(tag => tag.trim()).filter(Boolean).map((tag, index) => (
                            <span key={index} className="text-xs bg-primary-light text-primary-hover font-semibold px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                    </div>
                )}
              </div>

              <button
                onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
                className="absolute top-2 right-2 p-1.5 rounded-full text-muted hover:bg-gray-100 hover:text-secondary opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreVerticalIcon className="w-5 h-5" />
              </button>
              {activeMenu === item.id && (
                <div ref={menuRef} className="absolute top-10 right-2 w-32 bg-surface border border-border rounded-lg shadow-lg z-10 py-1">
                  <button
                    onClick={() => { setItemToRename(item); setActiveMenu(null); }}
                    className="block w-full text-left px-4 py-2 text-sm text-secondary hover:bg-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => { setItemToDelete(item); setActiveMenu(null); }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-500"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isCreateModalOpen && <CreateItemModal onClose={() => setCreateModalOpen(false)} onCreate={handleCreate} fileSystem={fileSystem} parentId={currentFolderId}/>}
      {itemToRename && <RenameItemModal item={itemToRename} onClose={() => setItemToRename(null)} onRename={handleRename} fileSystem={fileSystem} />}
      {itemToDelete && <ConfirmDeleteModal item={itemToDelete} onClose={() => setItemToDelete(null)} onDelete={handleDelete} />}
    </div>
  );
};

export default ContentView;