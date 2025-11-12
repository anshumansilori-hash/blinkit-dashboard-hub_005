import React from 'react';
import { useFileSystem } from './hooks/useFileSystem';
import FileExplorer from './components/FileExplorer';
import { BlinkitLogoIcon } from './components/icons';

const App: React.FC = () => {
  const fileSystem = useFileSystem();

  return (
    <div className="flex flex-col h-screen font-sans">
      <header className="flex items-center p-4 bg-surface shadow-sm z-10 border-b border-border">
        <BlinkitLogoIcon className="w-8 h-8 text-primary" />
        <h1 className="ml-3 text-2xl font-semibold text-secondary">Blinkit Dashboard Hub</h1>
      </header>
      <main className="flex-1 overflow-hidden">
        <FileExplorer fileSystem={fileSystem} />
      </main>
    </div>
  );
};

export default App;