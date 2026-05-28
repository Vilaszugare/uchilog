import React from 'react';
import { Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, UserCircle } from 'lucide-react';

export const Layout: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl hover:text-indigo-400 transition-colors">
              <LayoutDashboard className="w-6 h-6 text-indigo-500" />
              <span>uchilog</span>
            </Link>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-slate-300 bg-slate-900/50 px-3 py-1.5 rounded-full">
                <UserCircle className="w-5 h-5 text-slate-400" />
                <span className="font-medium">{user.role === 'admin' ? 'Admin' : 'Assignee'}</span>
                <span className="text-slate-500">({user.id})</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};
