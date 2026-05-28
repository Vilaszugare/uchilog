import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Folder, Task } from '../types';
import { format } from 'date-fns';

interface DataContextType {
  folders: Folder[];
  tasks: Task[];
  addFolder: (date: Date) => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  uploadTaskDocument: (taskId: string, file: File) => Promise<void>;
  getTasksByFolder: (folderId: string) => Task[];
  getFolderProgress: (folderId: string) => { total: number; completed: number; status: 'green' | 'yellow' | 'red' };
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch initial data from Postgres via Express API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [foldersRes, tasksRes] = await Promise.all([
          fetch('/api/folders'),
          fetch('/api/tasks')
        ]);
        
        if (foldersRes.ok) setFolders(await foldersRes.json());
        if (tasksRes.ok) setTasks(await tasksRes.json());
      } catch (err) {
        console.error("Failed to fetch initial data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const addFolder = async (date: Date) => {
    const dateString = format(date, 'yyyy-MM-dd');
    const existing = folders.find(f => f.dateString === dateString);
    if (existing) return;

    try {
      const res = await fetch('/api/folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dateString,
          name: format(date, 'EEEE, MMMM d, yyyy')
        })
      });
      if (res.ok) {
        const newFolder = await res.json();
        setFolders(prev => [newFolder, ...prev]);
      }
    } catch (err) {
      console.error("Failed to create folder:", err);
    }
  };

  const addTask = async (task: Omit<Task, 'id'>) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      });
      if (res.ok) {
        const newTask = await res.json();
        setTasks(prev => [...prev, newTask]);
      }
    } catch (err) {
      console.error("Failed to create task:", err);
    }
  };

  const updateTask = async (taskId: string, updates: Partial<Task>) => {
    // Optimistic UI Update
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t));
    
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (!res.ok) {
        // Revert on failure by fetching latest (simplified fallback)
        const fetchTasks = await fetch('/api/tasks');
        if (fetchTasks.ok) setTasks(await fetchTasks.json());
      }
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  const deleteTask = async (taskId: string) => {
    // API deletion endpoint not implemented yet, just optimistic remove for now
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const uploadTaskDocument = async (taskId: string, file: File) => {
    const formData = new FormData();
    formData.append('document', file);
    try {
      const res = await fetch(`/api/tasks/${taskId}/upload`, {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const updatedTask = await res.json();
        setTasks(prev => prev.map(t => t.id === taskId ? updatedTask : t));
      }
    } catch (err) {
      console.error("Failed to upload document:", err);
    }
  };

  const getTasksByFolder = (folderId: string) => tasks.filter(t => t.folderId === folderId);

  const getFolderProgress = (folderId: string) => {
    const folderTasks = getTasksByFolder(folderId);
    const total = folderTasks.length;
    const completed = folderTasks.filter(t => t.completed).length;
    
    let status: 'green' | 'yellow' | 'red' = 'red';
    if (total === 0) status = 'red';
    else if (completed === total) status = 'green';
    else if (completed > 0) status = 'yellow';

    return { total, completed, status };
  };

  return (
    <DataContext.Provider value={{ folders, tasks, addFolder, addTask, updateTask, deleteTask, uploadTaskDocument, getTasksByFolder, getFolderProgress, isLoading }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
