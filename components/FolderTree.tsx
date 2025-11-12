import React, { useState } from 'react';
import type { UseFileSystem, FileSystemItem } from '../types';
import { FolderIcon, ChevronRightIcon, ChevronDownIcon } from './icons';

interface FolderTreeProps {
  fileSystem: UseFileSystem;
  currentFolderId: string;
  onSelectFolder: (id: string) => void;
}

const FolderTree: React.FC<FolderTreeProps> = ({ fileSystem, currentFolderId, onSelectFolder }) => {
  const rootItem = fileSystem.items.find(i => i.id === 'root');

  // Don't render the tree until the root item is available.
  if (!rootItem) {
    return null;
  }

  return (
    <nav>
      <ul>
        <TreeNode
          item={rootItem}
          fileSystem={fileSystem}
          currentFolderId={currentFolderId}
          onSelectFolder={onSelectFolder}
          level={0}
        />
      </ul>
    </nav>
  );
};


interface TreeNodeProps {
    item: FileSystemItem;
    fileSystem: UseFileSystem;
    currentFolderId: string;
    onSelectFolder: (id: string) => void;
    level: number;
}

const TreeNode: React.FC<TreeNodeProps> = ({ item, fileSystem, currentFolderId, onSelectFolder, level }) => {
  // Guard moved to the top to prevent accessing properties of a potentially undefined item.
  if (!item || item.type !== 'folder') return null;
  
  const [isOpen, setIsOpen] = useState(true);
  const children = fileSystem.getChildren(item.id).filter(child => child.type === 'folder');
  const isSelected = currentFolderId === item.id;

  return (
    <li>
      <div
        onClick={() => onSelectFolder(item.id)}
        className={`flex items-center p-2 rounded-md cursor-pointer transition-colors ${isSelected ? 'bg-primary-light text-primary' : 'hover:bg-gray-100 text-secondary'}`}
        style={{ paddingLeft: `${level * 1.5 + 0.5}rem` }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className={`mr-2 ${isSelected ? 'text-primary' : 'text-muted hover:text-secondary'}`}
          disabled={children.length === 0}
        >
          {children.length > 0 ? (
            isOpen ? <ChevronDownIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />
          ) : (
            <span className="w-4 h-4 inline-block"></span>
          )}
        </button>
        <FolderIcon className={`w-5 h-5 mr-2 ${isSelected ? 'text-primary' : 'text-primary'}`} />
        <span className={`truncate font-medium ${isSelected ? 'font-semibold' : ''}`}>{item.name}</span>
      </div>
      {isOpen && children.length > 0 && (
        <ul>
          {children.map(child => (
            <TreeNode
              key={child.id}
              item={child}
              fileSystem={fileSystem}
              currentFolderId={currentFolderId}
              onSelectFolder={onSelectFolder}
              level={level + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
};


export default FolderTree;