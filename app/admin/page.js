'use client'
import { useEffect } from 'react';

export default function AdminPage() {
  useEffect(() => {
    // In production, this will redirect to Tina Cloud admin
    // In development, it redirects to local admin
    window.location.href = '/admin/index.html';
  }, []);

  return <div>Redirecting to admin...</div>;
}