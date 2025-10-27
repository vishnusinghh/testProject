"use client";

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUsername, getUserRole, clearAuth } from '@/lib/auth';
import { useTheme } from '@/components/ThemeProvider';

export default function Navbar() {
  const router = useRouter();
  const username = getUsername();
  const role = getUserRole();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    clearAuth();
    router.push('/login');
  };

  const handleToggle = () => {
    toggleTheme();
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Product Catalog Admin
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => { console.log('[ui] theme button clicked'); handleToggle(); }}
              title="Toggle theme"
              aria-pressed={theme === 'dark'}
              className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm flex items-center gap-2"
            >
              <span className="sr-only">Toggle theme</span>
              <span aria-hidden>{theme === 'dark' ? '🌙' : '☀️'}</span>
              <span className="text-xs text-gray-600 dark:text-gray-300">{theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>

            <div className="text-sm">
              <span className="text-gray-600 dark:text-gray-300">Welcome, </span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">{username}</span>
              <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
