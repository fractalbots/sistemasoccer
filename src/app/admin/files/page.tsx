// src/app/admin/files/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';

export default function AdminFilesPage() {
  const [session, setSession] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [files, setFiles] = useState<any[]>([]);
  const [folder, setFolder] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchUsers();
    });
  }, []);

  const fetchUsers = async () => {
    const { data, error } = await supabase.auth.admin.listUsers();
    if (!error && data?.users) setUsers(data.users);
  };

  const fetchFiles = async () => {
    if (!selectedUser) return;
    const { data, error } = await supabase.storage.from('docs').list(selectedUser + (folder ? `/${folder}` : ''), { limit: 100, offset: 0 });
    if (error) setError(error.message);
    else setFiles(data?.map((f: any) => ({ ...f, path: `${selectedUser}/${folder ? folder + '/' : ''}${f.name}` })) || []);
  };

  useEffect(() => { fetchFiles(); }, [selectedUser, folder]);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Archivos de Usuarios</h1>
      <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)} className="w-full p-2 mb-4 border rounded">
        <option value="">Selecciona un usuario</option>
        {users.map(u => (
          <option key={u.id} value={u.id}>{u.email}</option>
        ))}
      </select>
      <input type="text" placeholder="Carpeta (opcional)" value={folder} onChange={e => setFolder(e.target.value)} className="w-full p-2 mb-2 border rounded" />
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
      {error && <div className="text-red-500 mt-2">{error}</div>}
    </div>
  );
}
