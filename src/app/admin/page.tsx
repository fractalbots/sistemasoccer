// src/app/admin/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function AdminPanel() {
  const [session, setSession] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [rol, setRol] = useState('user');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) router.push('/auth/login');
    });
  }, [router]);

  // Solo muestra el panel si el usuario es admin
  useEffect(() => {
    if (session?.user) {
      const rol = session.user.user_metadata?.rol;
      if (rol !== 'admin') router.push('/');
    }
  }, [session, router]);

  // Listar usuarios (solo si tienes la tabla de perfiles)
  // Puedes omitir esto si no tienes la tabla
  // useEffect(() => {
  //   supabase.from('profiles').select('*').then(({ data }) => setUsers(data || []));
  // }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const { error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { nombre, apellido, rol },
    });
    if (error) setError(error.message);
    else setSuccess('Usuario creado correctamente.');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-200 via-white to-green-200">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-lg flex flex-col items-center">
        <h1 className="text-3xl font-extrabold mb-6 text-blue-800 tracking-tight">Panel de Administración</h1>
        <form onSubmit={handleCreateUser} className="w-full flex flex-col gap-4 mb-6">
          <h2 className="text-lg font-semibold mb-2 text-blue-700">Crear nuevo usuario</h2>
          <input type="email" placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" required />
          <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" required />
          <input type="text" placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" required />
          <input type="text" placeholder="Apellido" value={apellido} onChange={e => setApellido(e.target.value)} className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition" required />
          <select value={rol} onChange={e => setRol(e.target.value)} className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition">
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
          {error && <div className="text-red-500 text-center text-sm -mt-2">{error}</div>}
          {success && <div className="text-green-600 text-center text-sm -mt-2">{success}</div>}
          <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-green-400 text-white font-bold py-3 rounded-lg shadow hover:from-blue-600 hover:to-green-500 transition">Crear usuario</button>
        </form>
        {/* Aquí puedes listar usuarios si tienes la tabla de perfiles */}
      </div>
    </div>
  );
}
