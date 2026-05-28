import React from 'react';
import type { Folder } from '../types';
import { useData } from '../context/DataContext';
import { Calendar, CheckCircle2, CircleDashed, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

interface FolderCardProps {
  folder: Folder;
}

export const FolderCard: React.FC<FolderCardProps> = ({ folder }) => {
  const { getFolderProgress } = useData();
  const progress = getFolderProgress(folder.id);

  const statusColors = {
    green: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20 hover:border-emerald-500/30',
    yellow: 'bg-amber-500/10 border-amber-500/20 text-amber-500 hover:bg-amber-500/20 hover:border-amber-500/30',
    red: 'bg-rose-500/10 border-rose-500/20 text-rose-500 hover:bg-rose-500/20 hover:border-rose-500/30',
  };

  const statusIcons = {
    green: <CheckCircle2 className="w-6 h-6 text-emerald-500" />,
    yellow: <CircleDashed className="w-6 h-6 text-amber-500" />,
    red: <AlertCircle className="w-6 h-6 text-rose-500" />,
  };

  return (
    <Link 
      to={`/folder/${folder.id}`}
      className={cn(
        "group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 transform hover:-translate-y-1",
        statusColors[progress.status]
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-900/50 rounded-xl">
          <Calendar className="w-6 h-6 opacity-80" />
        </div>
        {statusIcons[progress.status]}
      </div>
      
      <div className="mt-auto">
        <h3 className="font-semibold text-lg mb-1 text-slate-100">{folder.name}</h3>
        <p className="text-sm opacity-80 mb-4">{folder.dateString}</p>
        
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-slate-900/50 rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full rounded-full transition-all duration-500",
                progress.status === 'green' ? 'bg-emerald-500' : progress.status === 'yellow' ? 'bg-amber-500' : 'bg-rose-500'
              )}
              style={{ width: `${progress.total === 0 ? 0 : (progress.completed / progress.total) * 100}%` }}
            />
          </div>
          <span className="text-sm font-medium">
            {progress.completed}/{progress.total}
          </span>
        </div>
      </div>
    </Link>
  );
};
