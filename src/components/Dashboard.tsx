import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { FolderCard } from './FolderCard';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';

export const Dashboard: React.FC = () => {
  const { folders, addFolder } = useData();
  const { user } = useAuth();
  
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleCreateFolder = () => {
    if (!selectedDate) return;
    const existing = folders.find(f => f.dateString === selectedDate);
    if (existing) {
      alert("A folder for this date already exists! Please select a different date.");
      return;
    }
    const [year, month, day] = selectedDate.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    addFolder(date);
  };

  // Sort folders by date descending
  const sortedFolders = [...folders].sort((a, b) => b.dateString.localeCompare(a.dateString));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Daily Folders</h1>
          <p className="text-slate-400">Manage and track your daily tasks.</p>
        </div>
        
        {user?.role === 'admin' && (
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <input 
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white w-full sm:w-auto"
            />
            <button
              onClick={handleCreateFolder}
              className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 active:scale-95 w-full sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              Create Folder
            </button>
          </div>
        )}
      </div>

      {sortedFolders.length === 0 ? (
        <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-slate-700/50 border-dashed">
          <p className="text-slate-400 text-lg">No folders created yet.</p>
          {user?.role === 'admin' && (
            <p className="text-sm text-slate-500 mt-2">Click the button above to create today's folder.</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedFolders.map(folder => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>
      )}
    </div>
  );
};
