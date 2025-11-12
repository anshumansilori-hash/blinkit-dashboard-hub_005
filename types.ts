
export type ItemType = 'folder' | 'file';

export interface FileSystemItem {
  id: string;
  name: string;
  type: ItemType;
  parentId: string | null;
  url?: string;
  description?: string;
  tags?: string; // comma-separated
  owner?: string; // for files
}

export interface UseFileSystem {
  items: FileSystemItem[];
  getItem: (id: string) => FileSystemItem | undefined;
  getChildren: (parentId: string | null) => FileSystemItem[];
  getFolderPath: (itemId: string | null) => FileSystemItem[];
  addItem: (name: string, type: ItemType, parentId: string | null, url?: string, description?: string, tags?: string, owner?: string) => void;
  updateItem: (id: string, newName: string, newUrl?: string, newDescription?: string, newTags?: string, newOwner?: string) => void;
  deleteItem: (id: string) => void;
}