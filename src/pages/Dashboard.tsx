import { useAuth } from '../context/AuthContext';

const ETIQUETAS_ROL: Record<string, string> = {
  ceo: 'CEO',
  regional_manager: 'Encargado Regional',
  hr_manager: 'Recursos Humanos',
  representative: 'Representante',
};

export default function Dashboard() {
  const { profile, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-hueso px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-hoja-dark">
              Hola, {profile?.full_name?.split(' ')[0] ?? ''}
            </h1>
            <p className="font-body text-sm text-tierra">
              {ETIQUETAS_ROL[profile?.role ?? ''] ?? profile?.role} · {profile?.region}
            </p>
          </div>
          <button
            onClick={() => signOut()}
            className="rounded-lg border border-stone-200 px-3 py-1.5 font-body text-sm text-stone-500 hover:bg-stone-50"
          >
            Salir
          </button>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6">
          <p className="font-body text-sm text-stone-500">
            El motor de autenticación y roles ya está funcionando. Los próximos módulos
            (catálogo de ventas, caja, inventario) se van a enchufar acá, sobre esta misma
            sesión.
          </p>
        </div>
      </div>
    </div>
  );
}
