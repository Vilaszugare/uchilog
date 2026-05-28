import React, { useState, useRef } from 'react';
import type { Task } from '../types';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { UploadCloud, MessageSquare, FileText, CheckSquare, Square } from 'lucide-react';
import { cn } from '../lib/utils';

interface TaskRowProps {
  task: Task;
}

export const TaskRow: React.FC<TaskRowProps> = ({ task }) => {
  const { user } = useAuth();
  const { updateTask, uploadTaskDocument } = useData();
  const [comment, setComment] = useState(task.comments);
  const [isEditingComment, setIsEditingComment] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isAdmin = user?.role === 'admin';
  const isAssignee = user?.role === 'assignee';

  const canComplete = isAdmin || (isAssignee && (!task.mandatoryUpload || task.docUploaded));

  const handleUploadClick = () => {
    if (!task.docUploaded && isAssignee) {
      fileInputRef.current?.click();
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadTaskDocument(task.id, file);
    }
    // Clear input so same file can be selected again if needed
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleToggleComplete = () => {
    if (!canComplete) return;
    updateTask(task.id, { completed: !task.completed });
  };

  const handleSaveComment = () => {
    updateTask(task.id, { comments: comment });
    setIsEditingComment(false);
  };

  const typeStyles = {
    'CODE and practice': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'Exploring': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'Theory and general': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  };

  return (
    <div className={cn(
      "group flex flex-col md:flex-row gap-4 p-4 md:p-6 rounded-2xl border transition-all duration-300",
      task.completed ? "bg-slate-800/40 border-emerald-500/30" : "bg-slate-800 border-slate-700 hover:border-slate-600"
    )}>
      {/* Status & Basic Info */}
      <div className="flex-1 min-w-[200px]">
        <div className="flex items-start justify-between mb-2">
          <h4 className={cn("font-semibold text-lg transition-colors", task.completed ? "text-emerald-400" : "text-slate-100")}>
            {task.name}
          </h4>
          <span className={cn("px-2.5 py-1 rounded-md text-xs font-medium border", typeStyles[task.type])}>
            {task.type}
          </span>
        </div>
        <p className="text-slate-400 text-sm whitespace-pre-wrap mb-4">{task.description}</p>
        
        {isAdmin && (
          <div className="flex items-center gap-2 mb-2">
            <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={task.mandatoryUpload}
                onChange={(e) => updateTask(task.id, { mandatoryUpload: e.target.checked })}
                className="rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-900"
              />
              Mandatory Document Upload
            </label>
          </div>
        )}
      </div>

      <div className="w-px bg-slate-700/50 hidden md:block mx-2" />

      {/* Interactions */}
      <div className="flex flex-col sm:flex-row gap-4 flex-1 md:max-w-md items-start sm:items-center">
        {/* Comments Section */}
        <div className="flex-1 w-full">
          {isEditingComment ? (
            <div className="flex flex-col gap-2">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add query or comment..."
                className="w-full h-20 text-sm p-2 rounded-lg bg-slate-900 border border-slate-600 text-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
              />
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => setIsEditingComment(false)}
                  className="text-xs px-3 py-1.5 rounded-md hover:bg-slate-700 text-slate-400"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveComment}
                  className="text-xs px-3 py-1.5 rounded-md bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 font-medium"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div 
              onClick={() => (isAssignee || isAdmin) && setIsEditingComment(true)}
              className={cn(
                "w-full min-h-[40px] text-sm p-3 rounded-lg border flex items-start gap-2 transition-colors",
                task.comments 
                  ? "bg-slate-900/50 border-slate-700 text-slate-300" 
                  : "bg-slate-900/20 border-dashed border-slate-700 text-slate-500 hover:border-slate-600 hover:bg-slate-900/50 cursor-text"
              )}
            >
              <MessageSquare className="w-4 h-4 mt-0.5 shrink-0 opacity-70" />
              <span className={task.comments ? "" : "italic"}>
                {task.comments || (isAssignee ? "Click to add comment/query..." : "No comments")}
              </span>
            </div>
          )}
        </div>

        {/* Actions Section */}
        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
          {/* Upload Button */}
          <div className="flex flex-col items-center">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileSelect} 
              className="hidden" 
            />
            <button
              onClick={handleUploadClick}
              disabled={task.docUploaded || !isAssignee}
              className={cn(
                "p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-center",
                task.docUploaded
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : isAssignee
                    ? "bg-slate-800 border-slate-600 hover:border-indigo-400 hover:text-indigo-400 text-slate-400 cursor-pointer"
                    : "bg-slate-800/50 border-slate-700 text-slate-600 cursor-not-allowed opacity-50"
              )}
              title={task.docUploaded ? `Uploaded: ${task.docFileName}` : "Upload Document"}
            >
              {task.docUploaded ? <FileText className="w-5 h-5" /> : <UploadCloud className="w-5 h-5" />}
            </button>
            {task.mandatoryUpload && !task.docUploaded && (
              <span className="text-[10px] text-orange-400 font-medium mt-1 uppercase tracking-wide">Required</span>
            )}
          </div>

          {/* Complete Button */}
          <button
            onClick={handleToggleComplete}
            disabled={!canComplete}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium transition-all duration-300",
              task.completed
                ? "bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20"
                : canComplete
                  ? "bg-slate-800 border-slate-600 text-slate-300 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400"
                  : "bg-slate-800/50 border-slate-700 text-slate-600 cursor-not-allowed opacity-50"
            )}
            title={!canComplete && isAssignee && task.mandatoryUpload && !task.docUploaded ? "Upload required first" : ""}
          >
            {task.completed ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
            <span className="hidden sm:inline">{task.completed ? 'Completed' : 'Complete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
