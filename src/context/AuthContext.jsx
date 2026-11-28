import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);

  async function cargarPerfil(userId) {
    const { data, error } = await supabase
      .from('perfiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (!error) {
      setPerfil(data);
    } else {
      setPerfil(null);
    }
  }

  useEffect(() => {
    let activo = true;

    async function inicializar() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!activo) return;
      setSesion(session);
      if (session?.user) {
        await cargarPerfil(session.user.id);
      }
      if (activo) {
        setCargando(false);
      }
    }

    inicializar();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSesion(session);
        if (session?.user) {
          setCargando(true);
          await cargarPerfil(session.user.id);
          setCargando(false);
        } else {
          setPerfil(null);
          setCargando(false);
        }
      }
    );

    return () => {
      activo = false;
      subscription.unsubscribe();
    };
  }, []);

  async function cerrarSesion() {
    await supabase.auth.signOut();
    setSesion(null);
    setPerfil(null);
  }

  return (
    <AuthContext.Provider value={{ sesion, perfil, cargando, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
