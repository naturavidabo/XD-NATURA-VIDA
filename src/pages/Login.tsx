import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      setError(error);
      return;
    }
    navigate('/');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-hueso px-6">
      <div className="w-full max-w-sm">
        {/* Signature: gota orgánica como acento del logo, en vez de un ícono genérico */}
        <div className="mb-8 flex flex-col items-center">
          <svg width="40" height="52" viewBox="0 0 40 52" fill="none" aria-hidden="true">
            <path
              d="M20 2C20 2 4 24 4 34C4 43.9411 11.1634 50 20 50C28.8366 50 36 43.9411 36 34C36 24 20 2 20 2Z"
              fill="#15803D"
            />
            <path
              d="M20 2C20 2 4 24 4 34C4 43.9411 11.1634 50 20 50"
              stroke="#EAB308"
              strokeWidth="1.5"
              strokeOpacity="0.6"
              fill="none"
            />
          </svg>
          <h1 className="mt-3 font-display text-2xl font-semibold text-hoja-dark">
            Natura Vida
          </h1>
          <p className="font-body text-sm text-tierra">Panel de gestión</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block font-body text-sm text-tierra">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-stone-200 bg-white px-4 py-2.5 font-body text-stone-800 outline-none focus:border-hoja focus:ring-2 focus:ring-hoja/20"
              placeholder="vos@naturavida.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block font-body text-sm text-tierra">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-stone-200 bg-white px-4 py-2.5 font-body text-stone-800 outline-none focus:border-hoja focus:ring-2 focus:ring-hoja/20"
              placeholder="••••••••"
            />
          </div>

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
            {loading ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>

        <p className="mt-6 text-center font-body text-sm text-stone-500">
          ¿Sos nuevo en el equipo?{' '}
          <Link to="/registro" className="font-medium text-hoja hover:underline">
            Creá tu cuenta
          </Link>
        </p>
      </div>
    </div>
  );
}
