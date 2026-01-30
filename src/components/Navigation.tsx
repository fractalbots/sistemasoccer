"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Navigation() {
  const [session, setSession] = useState<any>(null);
  const [rol, setRol] = useState<string>("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setRol(session?.user?.user_metadata?.rol || "");
    });
  }, []);

  if (!session) {
    return (
      <nav className="w-full flex justify-end gap-4 p-4 bg-gray-100">
        <a href="/auth/login" className="text-blue-600 hover:underline">Login</a>
      </nav>
    );
  }

  return (
    <nav className="w-full flex justify-end gap-4 p-4 bg-gray-100">
      <a href="/files" className="text-blue-600 hover:underline">Mis Archivos</a>
      {rol === "admin" && (
        <>
          <a href="/admin/files" className="text-purple-600 hover:underline">Archivos Usuarios</a>
          <a href="/admin/forms" className="text-green-600 hover:underline">Formularios</a>
          <a href="/admin" className="text-orange-600 hover:underline">Usuarios</a>
        </>
      )}
    </nav>
  );
}
