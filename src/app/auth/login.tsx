// src/app/auth/login.tsx
'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useRouter } from 'next/navigation';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-200 via-white to-green-200">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md flex flex-col items-center">
        <img src="/images/logo.jpeg" alt="Logo" className="w-24 h-24 rounded-full shadow mb-6 border-4 border-blue-300 object-cover" />
        <h2 className="text-3xl font-extrabold mb-6 text-blue-800 tracking-tight">Iniciar sesión</h2>
        <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
            required
          />
          {error && <div className="text-red-500 text-center text-sm -mt-2">{error}</div>}
          <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-green-400 text-white font-bold py-3 rounded-lg shadow hover:from-blue-600 hover:to-green-500 transition">Entrar</button>
        </form>
      </div>
    </div>
  );
}
