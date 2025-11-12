import React, { useState } from 'react';
import type { FileSystemItem, UseFileSystem } from '../../types';
import { XIcon } from '../icons';

interface RenameItemModalProps {
  item: FileSystemItem;
  onClose: () => void;
  onRename: (id: string, newName: string, newUrl?: string, newDescription?: string, newTags?: string, newOwner?: string) => void;
  fileSystem: UseFileSystem;
}

const RenameItemModal: React.FC<RenameItemModalProps> = ({ item, onClose, onRename, fileSystem }) => {
  const [newName, setNewName] = useState(item.name);
  const [newUrl, setNewUrl] = useState(item.url || '');
  const [newDescription, setNewDescription] = useState(item.description || '');
  const [newTags, setNewTags] = useState(item.tags || '');
  const [newOwner, setNewOwner] = useState(item.owner || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      setError('Name cannot be empty.');
      return;
    }
    const siblings = fileSystem.getChildren(item.parentId);
    if (siblings.some(sibling => sibling.id !== item.id && sibling.name.toLowerCase() === newName.trim().toLowerCase())) {
        setError('An item with this name already exists in this folder.');
        return;
    }
    if (item.type === 'file') {
        if (!newUrl.trim()) {
            setError('URL cannot be empty for a dashboard link.');
            return;
        }
        try {
            new URL(newUrl);
        } catch (_) {
            setError('Please enter a valid URL.');
            return;
        }
        if (siblings.some(sibling => sibling.id !== item.id && sibling.type === 'file' && sibling.url?.trim().toLowerCase() === newUrl.trim().toLowerCase())) {
            setError('A dashboard with this URL already exists in this folder.');
            return;
        }
    }
    
    onRename(item.id, newName.trim(), item.type === 'file' ? newUrl.trim() : undefined, newDescription.trim(), newTags.trim(), item.type === 'file' ? newOwner.trim() : undefined);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-secondary">Edit {item.type}</h2>
          <button onClick={onClose} className="text-muted hover:text-secondary">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Name</label>
            <input type="text" id="name" value={newName} onChange={e => { setNewName(e.target.value); setError(''); }} className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
          </div>
          {item.type === 'file' && (
             <div className="mb-4">
             <label htmlFor="url" className="block text-sm font-medium text-muted mb-2">Dashboard URL</label>
             <input type="text" id="url" value={newUrl} onChange={e => { setNewUrl(e.target.value); setError(''); }} className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
           </div>
          )}
           <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-muted mb-2">Description (Optional)</label>
            <textarea id="description" value={newDescription} onChange={e => setNewDescription(e.target.value)} rows={2} className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
          </div>
          <div className="mb-4">
            <label htmlFor="tags" className="block text-sm font-medium text-muted mb-2">Tags (Optional, comma-separated)</label>
            <input type="text" id="tags" value={newTags} onChange={e => setNewTags(e.target.value)} placeholder="e.g. Sales, Q1, Marketing" className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
          </div>
          {item.type === 'file' && (
            <div className="mb-4">
              <label htmlFor="owner" className="block text-sm font-medium text-muted mb-2">Owner (Optional)</label>
              <input type="text" id="owner" value={newOwner} onChange={e => setNewOwner(e.target.value)} placeholder="e.g. John Doe" className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
            </div>
          )}
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <div className="flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-secondary font-semibold rounded-lg hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RenameItemModal;