import React from 'react';
import { Link } from '@tanstack/react-router';

export function RowLink({ id, children }: { id: number; children: React.ReactNode }) {
  return (
    <Link to={`/character/${id}`} className="text-blue-600 hover:underline">
      {children}
    </Link>
  );
}

