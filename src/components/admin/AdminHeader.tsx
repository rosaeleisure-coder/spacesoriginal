'use client';

import Link from 'next/link';
import { signOut } from 'next-auth/react';

export default function AdminHeader({ user }: { user: any }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-display font-bold text-gray-900">
            Spaces & Stories CMS
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <Link href="/admin/profile" className="block hover:opacity-80 transition-opacity">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </Link>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
