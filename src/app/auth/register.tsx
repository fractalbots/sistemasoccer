// src/app/auth/register.tsx
'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function Register({ isAdmin = false }: { isAdmin?: boolean }) {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    let userEmail = email;
    if (isAdmin) {
      userEmail = `${nombre[0]}${apellido}@fln.com`.toLowerCase();
    }
    const { error } = await supabase.auth.signUp({
      email: userEmail,
      password,
      options: {
        data: { nombre, apellido, rol: isAdmin ? 'admin' : 'user' }
      }
    });
    if (error) {
      setError(error.message);
    } else {
      setSuccess('Usuario registrado correctamente.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4">Registrar usuario</h2>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          required
        />
        <input
          type="text"
          placeholder="Apellido"
          value={apellido}
          onChange={e => setApellido(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          required
        />
        {!isAdmin && (
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-2 mb-4 border rounded"
            required
          />
        )}
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          required
        />
        {error && <div className="text-red-500 mb-2">{error}</div>}
        {success && <div className="text-green-600 mb-2">{success}</div>}
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Registrar</button>
      </form>
    </div>
  );
}
