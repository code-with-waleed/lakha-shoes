'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { isAdminAuthenticated, adminLogout } from '@/lib/admin-store';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (pathname === '/admin') return;
    if (!isAdminAuthenticated()) {
      router.push('/admin');
    } else {
      setAuthed(true);
    }
  }, [pathname, router]);

  const handleLogout = () => {
    adminLogout();
    router.push('/admin');
  };

  if (pathname === '/admin') return <>{children}</>;

  if (!authed) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-6">
            <Link href="/admin/dashboard" className="font-semibold text-sm">Lakha Admin</Link>
            <Link href="/admin/dashboard" className={`text-xs ${pathname === '/admin/dashboard' ? 'text-accent' : 'text-white/70 hover:text-white'}`}>Products</Link>
            <Link href="/admin/products/add" className={`text-xs ${pathname === '/admin/products/add' ? 'text-accent' : 'text-white/70 hover:text-white'}`}>Add New</Link>
          </div>
          <button onClick={handleLogout} className="text-xs text-white/70 hover:text-white">Logout</button>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {children}
      </div>
    </div>
  );
}
