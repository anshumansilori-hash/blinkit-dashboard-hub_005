import React from 'react';
import type { UseFileSystem } from '../types';
import { ChevronRightIcon } from './icons';

interface BreadcrumbsProps {
  fileSystem: UseFileSystem;
  currentFolderId: string;
  onNavigate: (folderId: string) => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ fileSystem, currentFolderId, onNavigate }) => {
  const path = fileSystem.getFolderPath(currentFolderId);

  return (
    <nav className="flex items-center text-lg" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
        {path.map((folder, index) => (
          <li key={folder.id} className="inline-flex items-center">
            {index > 0 && <ChevronRightIcon className="w-5 h-5 text-muted mx-1" />}
            <button
              onClick={() => onNavigate(folder.id)}
              disabled={index === path.length - 1}
              className={`text-lg font-medium ${index === path.length - 1 ? 'text-secondary' : 'text-muted hover:text-primary'}`}
            >
              {folder.name}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;