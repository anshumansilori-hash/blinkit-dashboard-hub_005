import React, { useState } from 'react';
import type { UseFileSystem } from '../types';
import FolderTree from './FolderTree';
import ContentView from './ContentView';

interface FileExplorerProps {
  fileSystem: UseFileSystem;
}

const FileExplorer: React.FC<FileExplorerProps> = ({ fileSystem }) => {
  const [currentFolderId, setCurrentFolderId] = useState<string>('root');

  return (
    <div className="flex h-full bg-background">
      <aside className="w-1/4 max-w-xs h-full bg-surface overflow-y-auto p-4 border-r border-border">
        <FolderTree
          fileSystem={fileSystem}
          currentFolderId={currentFolderId}
          onSelectFolder={setCurrentFolderId}
        />
      </aside>
      <section className="flex-1 h-full overflow-y-auto">
        <ContentView 
          fileSystem={fileSystem}
          currentFolderId={currentFolderId}
          onNavigate={setCurrentFolderId}
        />
      </section>
    </div>
  );
};

export default FileExplorer;