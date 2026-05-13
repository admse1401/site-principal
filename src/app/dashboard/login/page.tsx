'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Credenciais padrão para demo
  const DEMO_USERS = {
    'admin@aliancatur.com': { password: 'admin123', role: 'admin' as const, name: 'Administrador' },
    'colaborador@aliancatur.com': { password: 'senha123', role: 'employee' as const, name: 'Colaborador' },
  };

  useEffect(() => {
    // Se já está logado, redirecionar para dashboard
    if (localStorage.getItem('isLoggedIn')) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simular delay de autenticação
      await new Promise(resolve => setTimeout(resolve, 500));

      const user = DEMO_USERS[email as keyof typeof DEMO_USERS];

      if (!user || user.password !== password) {
        setError('Email ou senha inválidos');
        setIsLoading(false);
        return;
      }

      // Salvar usuário no localStorage
      const loggedInUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: user.name,
        email,
        role: user.role,
      };

      localStorage.setItem('user', JSON.stringify(loggedInUser));
      localStorage.setItem('isLoggedIn', 'true');

      // Redirecionar para dashboard
      router.push('/dashboard');
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.');
      setIsLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <h1>Aliança Tur</h1>
            <p>Portal do Colaborador</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Senha</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              type="submit"
              className="login-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className="demo-credentials">
            <p><strong>Credenciais de Demonstração:</strong></p>
            <p>Admin: admin@aliancatur.com / admin123</p>
            <p>Colaborador: colaborador@aliancatur.com / senha123</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #003366 0%, #004d99 100%);
          padding: 20px;
        }

        .login-container {
          width: 100%;
          max-width: 400px;
        }

        .login-box {
          background: white;
          border-radius: 10px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .login-header h1 {
          color: #003366;
          margin-bottom: 5px;
          font-size: 2rem;
        }

        .login-header p {
          color: #666;
          margin-bottom: 0;
          font-size: 14px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .form-group input {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 16px;
          transition: all 0.3s;
          font-family: inherit;
        }

        .form-group input:focus {
          outline: none;
          border-color: #003366;
          box-shadow: 0 0 0 3px rgba(0, 51, 102, 0.1);
        }

        .error-message {
          background-color: #fee;
          color: #c33;
          padding: 12px;
          border-radius: 5px;
          font-size: 14px;
          text-align: center;
          border: 1px solid #fcc;
        }

        .login-btn {
          background: linear-gradient(45deg, #003366, #004d99);
          color: white;
          padding: 12px;
          font-weight: 600;
          margin-top: 10px;
          cursor: pointer;
          border-radius: 5px;
          border: none;
          transition: all 0.3s;
          font-size: 16px;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 51, 102, 0.3);
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .demo-credentials {
          background-color: #f0f0f0;
          padding: 15px;
          border-radius: 5px;
          margin-top: 25px;
          font-size: 13px;
          color: #666;
          border-left: 4px solid #003366;
        }

        .demo-credentials p {
          margin: 5px 0;
        }

        .demo-credentials strong {
          color: #003366;
          display: block;
          margin-bottom: 8px;
        }
      `}</style>
    </main>
  );
}
