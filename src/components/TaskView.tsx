import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { TaskRow } from './TaskRow';
import { ArrowLeft, Plus, Calendar } from 'lucide-react';
import type { TaskType } from '../types';

export const TaskView: React.FC = () => {
  const { folderId } = useParams<{ folderId: string }>();
  const { folders, getTasksByFolder, addTask } = useData();
  const { user } = useAuth();
  
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskType, setNewTaskType] = useState<TaskType>('CODE and practice');
  const [newTaskMandatoryUpload, setNewTaskMandatoryUpload] = useState(false);

  const folder = folders.find(f => f.id === folderId);
  const tasks = folderId ? getTasksByFolder(folderId) : [];

  if (!folder) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-slate-300">Folder not found</h2>
        <Link to="/" className="text-indigo-400 hover:underline mt-4 inline-block">Return to Dashboard</Link>
      </div>
    );
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim() || !folderId) return;

    addTask({
      folderId,
      name: newTaskName.trim(),
      description: newTaskDesc.trim(),
      type: newTaskType,
      comments: '',
      docUploaded: false,
      mandatoryUpload: newTaskMandatoryUpload,
      completed: false
    });

    setNewTaskName('');
    setNewTaskDesc('');
    setNewTaskType('CODE and practice');
    setNewTaskMandatoryUpload(false);
    setIsAddingTask(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/" className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors text-slate-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Calendar className="w-6 h-6 text-indigo-400" />
            {folder.name}
          </h1>
          <p className="text-slate-400 text-sm mt-1">{folder.dateString}</p>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/30 rounded-2xl border border-slate-700/50 border-dashed">
          <p className="text-slate-400 mb-4">No tasks available for this day.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {tasks.map(task => (
            <TaskRow key={task.id} task={task} />
          ))}
        </div>
      )}

      {user?.role === 'admin' && (
        <div className="mt-8">
          {!isAddingTask ? (
            <button
              onClick={() => setIsAddingTask(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium border border-slate-700 transition-colors w-full sm:w-auto justify-center"
            >
              <Plus className="w-5 h-5" />
              Add New Task
            </button>
          ) : (
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Create New Task</h3>
              <form onSubmit={handleAddTask} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Task Name</label>
                  <input
                    type="text"
                    value={newTaskName}
                    onChange={(e) => setNewTaskName(e.target.value)}
                    required
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Description / Guide</label>
                  <textarea
                    value={newTaskDesc}
                    onChange={(e) => setNewTaskDesc(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Task Type</label>
                    <select
                      value={newTaskType}
                      onChange={(e) => setNewTaskType(e.target.value as TaskType)}
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white appearance-none"
                    >
                      <option value="CODE and practice">CODE and practice</option>
                      <option value="Exploring">Exploring</option>
                      <option value="Theory and general">Theory and general</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center mt-6">
                    <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-slate-700/50">
                      <input
                        type="checkbox"
                        checked={newTaskMandatoryUpload}
                        onChange={(e) => setNewTaskMandatoryUpload(e.target.checked)}
                        className="rounded border-slate-600 bg-slate-900 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-800 w-5 h-5"
                      />
                      <span className="text-slate-300 font-medium">Mandatory Upload</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-700">
                  <button
                    type="button"
                    onClick={() => setIsAddingTask(false)}
                    className="px-5 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20"
                  >
                    Add Task
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
