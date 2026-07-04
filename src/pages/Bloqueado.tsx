import { useAuth } from '../context/AuthContext';

export default function Bloqueado() {
  const { signOut } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hueso px-6 text-center">
      <h1 className="font-display text-xl font-semibold text-tierra">Cuenta bloqueada</h1>
      <p className="mt-2 max-w-xs font-body text-sm text-stone-500">
        Tu acceso fue suspendido. Contactate con el CEO si creés que es un error.
      </p>
      <button
        onClick={() => signOut()}
        className="mt-6 rounded-lg px-4 py-2 font-body text-sm text-stone-500 hover:text-stone-700"
      >
        Salir
      </button>
    </div>
  );
}
