import { useAuth } from '../context/AuthContext';

export default function Pendiente() {
  const { signOut, refreshProfile } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hueso px-6 text-center">
      <div className="mb-4 rounded-full bg-sello/15 p-4">
        <span className="text-3xl">⏳</span>
      </div>
      <h1 className="font-display text-xl font-semibold text-hoja-dark">
        Tu cuenta está pendiente de aprobación
      </h1>
      <p className="mt-2 max-w-xs font-body text-sm text-stone-500">
        Un administrador tiene que activar tu acceso antes de que puedas entrar. Avisale al CEO
        o a RRHH que ya te registraste.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => refreshProfile()}
          className="rounded-lg border border-hoja px-4 py-2 font-body text-sm font-medium text-hoja hover:bg-hoja/5"
        >
          Ya me aprobaron, revisar de nuevo
        </button>
        <button
          onClick={() => signOut()}
          className="rounded-lg px-4 py-2 font-body text-sm text-stone-500 hover:text-stone-700"
        >
          Salir
        </button>
      </div>
    </div>
  );
}
