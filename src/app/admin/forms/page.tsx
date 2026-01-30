// src/app/admin/forms/page.tsx
'use client';
import { useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';

export default function AdminFormsPage() {
  const [title, setTitle] = useState('');
  const [fields, setFields] = useState<any[]>([]);
  const [fieldType, setFieldType] = useState('text');
  const [fieldLabel, setFieldLabel] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const addField = () => {
    if (!fieldLabel) return;
    setFields([...fields, { label: fieldLabel, type: fieldType }]);
    setFieldLabel('');
    setFieldType('text');
  };

  const handleCreateForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess('');
    const { error } = await supabase.from('forms').insert([{ title, fields }]);
    if (error) setError(error.message);
    else {
      setSuccess('Formulario creado.');
      setTitle(''); setFields([]);
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Crear Formulario</h1>
      <form onSubmit={handleCreateForm} className="bg-white p-6 rounded shadow mb-6">
        <input type="text" placeholder="Título del formulario" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 mb-2 border rounded" required />
        <div className="mb-2">
          <input type="text" placeholder="Etiqueta del campo" value={fieldLabel} onChange={e => setFieldLabel(e.target.value)} className="p-2 border rounded mr-2" />
          <select value={fieldType} onChange={e => setFieldType(e.target.value)} className="p-2 border rounded">
            <option value="text">Texto</option>
            <option value="number">Número</option>
            <option value="date">Fecha</option>
            <option value="select">Selección</option>
            <option value="file">Archivo</option>
          </select>
          <button type="button" onClick={addField} className="ml-2 bg-blue-600 text-white px-3 py-1 rounded">Agregar campo</button>
        </div>
        <ul className="mb-2">
          {fields.map((f, i) => (
            <li key={i}>{f.label} ({f.type})</li>
          ))}
        </ul>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        {success && <div className="text-green-600 mb-2">{success}</div>}
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Crear formulario</button>
      </form>
    </div>
  );
}
