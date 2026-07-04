import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [masterKey, setMasterKey] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await signUp({ fullName, email, password, phoneNumber, masterKey });
    setLoading(false);
    if (error) {
      setError(error);
      return;
    }
    // Toda cuenta nueva sin clave maestra queda "pending" hasta aprobación.
    navigate('/pendiente');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-hueso px-6 py-12">
      <div className="w-full max-w-sm">
        <h1 className="mb-1 font-display text-2xl font-semibold text-hoja-dark">Crear cuenta</h1>
        <p className="mb-6 font-body text-sm text-tierra">
          Tu cuenta quedará pendiente de aprobación hasta que el equipo la active.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Campo label="Nombre completo" value={fullName} onChange={setFullName} required />
          <Campo label="Correo electrónico" type="email" value={email} onChange={setEmail} required />
          <Campo label="Celular" value={phoneNumber} onChange={setPhoneNumber} />
          <Campo
            label="Contraseña"
            type="password"
            value={password}
            onChange={setPassword}
            required
          />
          <Campo
            label="Clave maestra (opcional)"
            type="password"
            value={masterKey}
            onChange={setMasterKey}
            hint="Solo si te la dio el CEO para activar acceso administrador."
          />

          {error && (
            <p className="rounded-md bg-red-50 px-3 py-2 font-body text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-hoja py-2.5 font-body font-medium text-white transition hover:bg-hoja-dark disabled:opacity-60"
          >
            {loading ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="mt-6 text-center font-body text-sm text-stone-500">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="font-medium text-hoja hover:underline">
            Iniciá sesión
          </Link>
        </p>
      </div>
    </div>
  );
}

function Campo({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  hint?: string;
}) {
  return (
    <div>
      <label className="mb-1 block font-body text-sm text-tierra">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-stone-200 bg-white px-4 py-2.5 font-body text-stone-800 outline-none focus:border-hoja focus:ring-2 focus:ring-hoja/20"
      />
      {hint && <p className="mt-1 font-body text-xs text-stone-400">{hint}</p>}
    </div>
  );
}
