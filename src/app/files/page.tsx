// src/app/files/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function FilesPage() {
  const [session, setSession] = useState<any>(null);
  const [files, setFiles] = useState<any[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [folder, setFolder] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchFiles();
    });
  }, []);

  const fetchFiles = async () => {
    if (!session) return;
    const userId = session.user.id;
    const { data, error } = await supabase.storage.from('docs').list(userId + (folder ? `/${folder}` : ''), { limit: 100, offset: 0 });
    if (error) setError(error.message);
    else setFiles(data?.map((f: any) => ({ ...f, path: `${userId}/${folder ? folder + '/' : ''}${f.name}` })) || []);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!file || !session) return;
    const userId = session.user.id;
    const path = `${userId}/${folder ? folder + '/' : ''}${file.name}`;
    const { error } = await supabase.storage.from('docs').upload(path, file);
    if (error) setError(error.message);
    else { setSuccess('Archivo subido.'); fetchFiles(); }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Mis Archivos</h1>
      <form onSubmit={handleUpload} className="bg-white p-6 rounded shadow mb-6">
        <input type="text" placeholder="Carpeta (opcional)" value={folder} onChange={e => setFolder(e.target.value)} className="w-full p-2 mb-2 border rounded" />
        <input type="file" accept=".pdf,image/*" onChange={e => setFile(e.target.files?.[0] || null)} className="w-full p-2 mb-2 border rounded" required />
        {error && <div className="text-red-500 mb-2">{error}</div>}
        {success && <div className="text-green-600 mb-2">{success}</div>}
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Subir archivo</button>
      </form>
      <div>
        <h2 className="font-semibold mb-2">Archivos en {folder || 'raíz'}:</h2>
        <ul>
          {files.map(f => (
            <li key={f.name} className="mb-1 flex items-center justify-between">
              <span>{f.name}</span>
              <a href={supabase.storage.from('docs').getPublicUrl(f.path).data.publicUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 ml-2">Ver</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
