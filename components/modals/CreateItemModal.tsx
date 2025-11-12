import React, { useState } from 'react';
import type { ItemType, UseFileSystem } from '../../types';
import { XIcon } from '../icons';

interface CreateItemModalProps {
  onClose: () => void;
  onCreate: (name: string, type: ItemType, url?: string, description?: string, tags?: string, owner?: string) => void;
  fileSystem: UseFileSystem;
  parentId: string | null;
}

const CreateItemModal: React.FC<CreateItemModalProps> = ({ onClose, onCreate, fileSystem, parentId }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<ItemType>('folder');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [owner, setOwner] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name cannot be empty.');
      return;
    }
    const siblings = fileSystem.getChildren(parentId);
    if (siblings.some(item => item.name.toLowerCase() === name.trim().toLowerCase())) {
        setError('An item with this name already exists in this folder.');
        return;
    }

    if (type === 'file') {
        if (!url.trim()) {
            setError('URL is required for a dashboard link.');
            return;
        }
        try {
            new URL(url);
        } catch (_) {
            setError('Please enter a valid URL.');
            return;
        }
        if (siblings.some(item => item.type === 'file' && item.url?.trim().toLowerCase() === url.trim().toLowerCase())) {
            setError('A dashboard with this URL already exists in this folder.');
            return;
        }
    }
    
    onCreate(name.trim(), type, type === 'file' ? url.trim() : undefined, description.trim(), tags.trim(), type === 'file' ? owner.trim() : undefined);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-secondary">Create New</h2>
          <button onClick={onClose} className="text-muted hover:text-secondary">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-muted mb-2">Type</label>
            <div className="flex space-x-4">
              <button type="button" onClick={() => setType('folder')} className={`px-4 py-2 rounded-lg w-full font-semibold transition-colors ${type === 'folder' ? 'bg-primary text-white' : 'bg-gray-100 text-secondary hover:bg-gray-200'}`}>Folder</button>
              <button type="button" onClick={() => setType('file')} className={`px-4 py-2 rounded-lg w-full font-semibold transition-colors ${type === 'file' ? 'bg-primary text-white' : 'bg-gray-100 text-secondary hover:bg-gray-200'}`}>Dashboard Link</button>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Name</label>
            <input type="text" id="name" value={name} onChange={e => { setName(e.target.value); setError(''); }} className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
          </div>
          {type === 'file' && (
            <div className="mb-4">
              <label htmlFor="url" className="block text-sm font-medium text-muted mb-2">Dashboard URL</label>
              <input type="text" id="url" value={url} onChange={e => { setUrl(e.target.value); setError(''); }} placeholder="https://superset.example.com/..." className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
            </div>
          )}
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-muted mb-2">Description (Optional)</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={2} className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
          </div>
          <div className="mb-4">
            <label htmlFor="tags" className="block text-sm font-medium text-muted mb-2">Tags (Optional, comma-separated)</label>
            <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} placeholder="e.g. Sales, Q1, Marketing" className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
          </div>
          {type === 'file' && (
            <div className="mb-4">
              <label htmlFor="owner" className="block text-sm font-medium text-muted mb-2">Owner (Optional)</label>
              <input type="text" id="owner" value={owner} onChange={e => setOwner(e.target.value)} placeholder="e.g. John Doe" className="w-full bg-background border border-border rounded-lg p-2 focus:ring-primary focus:border-primary" />
            </div>
          )}
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <div className="flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-secondary font-semibold rounded-lg hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover">Create</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateItemModal;