import React from 'react';
import type { FileSystemItem } from '../../types';

interface ConfirmDeleteModalProps {
  item: FileSystemItem;
  onClose: () => void;
  onDelete: (id: string) => void;
}

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({ item, onClose, onDelete }) => {
  const handleDelete = () => {
    onDelete(item.id);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-secondary mb-4">Confirm Deletion</h2>
        <p className="text-muted mb-6">
          Are you sure you want to delete <strong className="text-secondary">"{item.name}"</strong>?
          {item.type === 'folder' && (
            <span className="block mt-2 text-yellow-600">This will permanently delete the folder and all of its contents.</span>
          )}
          This action cannot be undone.
        </p>
        <div className="flex justify-end space-x-4">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-secondary font-semibold rounded-lg hover:bg-gray-300">Cancel</button>
          <button type="button" onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;