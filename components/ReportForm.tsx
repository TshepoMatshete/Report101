'use client';
import React, { useState } from 'react';
import type { Category, Report } from '../Types';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation'; // correct import for App Router

const MapPicker = dynamic(() => import('./MapPicker'), { ssr: false });

interface Props {
  onSubmit: (data: Omit<Report, 'id'>) => void;
  initialLocation?: { lat: number; lng: number };
}

const categories: Category[] = ['road', 'water', 'electricity', 'waste', 'other'];

export default function ReportForm({ onSubmit, initialLocation }: Props) {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('road');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const router = useRouter(); // <-- inside component

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalLocation = location || initialLocation;
    if (!finalLocation) return alert('Location is required!');

    onSubmit({
      description,
      category,
      status: 'pending',
      severity: 'low',
      location: finalLocation,
      createdAt: new Date().toISOString(),
    });

    setDescription(''); // reset form

    // Wait .5 seconds then redirect
    setTimeout(() => {
      router.push('/Dashboard'); // correct path for App Router
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-medium mb-1">Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className="border rounded p-2 w-full">
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-medium mb-1">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="border rounded p-2 w-full" rows={3}></textarea>
      </div>

      <div>
        <label className="block font-medium mb-1">Location</label>
        <MapPicker onChange={(loc) => setLocation(loc)} />
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Submit Report
      </button>
    </form>
  );
}

