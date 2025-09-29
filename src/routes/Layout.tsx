import React from 'react';
import { Outlet, Link } from '@tanstack/react-router';

export function Layout() {
  return (
    <div>
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Rick & Morty — Characters</h1>
        <Link to="/" className="text-sm underline">
          Home
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
