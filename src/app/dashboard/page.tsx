'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se usuário está autenticado
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userData = localStorage.getItem('user');

    if (!isLoggedIn || !userData) {
      router.push('/dashboard/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    } catch (err) {
      router.push('/dashboard/login');
    }

    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    router.push('/dashboard/login');
  };

  if (isLoading) {
    return <div className="loading">Carregando...</div>;
  }

  if (!user) {
    return null;
  }

  const tools = [
    {
      id: 'sipat',
      title: '📚 Treinamento SIPAT',
      description: 'Módulos de treinamento de Saúde e Segurança do Trabalho',
      icon: 'fas fa-graduation-cap',
      link: '/ferramentas/treinamento-sipat',
    },
    {
      id: 'calendario',
      title: '📅 Calendário Corporativo',
      description: 'Visualize eventos e datas importantes da empresa',
      icon: 'fas fa-calendar-alt',
      link: '/ferramentas/calendario-corporativo',
    },
    {
      id: 'documentos',
      title: '📄 Documentos RH',
      description: 'Acesse seus documentos e informações de RH',
      icon: 'fas fa-file-alt',
      link: '/ferramentas/documentos-rh',
    },
  ];

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="dashboard-header-content">
            <div>
              <h1>Bem-vindo, {user.name}!</h1>
              <p>Acesse as ferramentas corporativas disponíveis</p>
            </div>
            <div className="dashboard-header-actions">
              <span className="user-badge">{user.role === 'admin' ? '👨‍💼 Administrador' : '👤 Colaborador'}</span>
              <button onClick={handleLogout} className="logout-btn">
                Sair
              </button>
            </div>
          </div>
        </div>

        {/* User Info Card */}
        <div className="user-info-card">
          <div className="info-item">
            <span className="info-label">E-mail:</span>
            <span className="info-value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Perfil:</span>
            <span className="info-value">{user.role === 'admin' ? 'Administrador' : 'Colaborador'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">ID Usuário:</span>
            <span className="info-value">{user.id}</span>
          </div>
        </div>

        {/* Toolbox */}
        <div className="toolbox-section">
          <h2>Ferramentas Disponíveis</h2>
          <p className="section-subtitle">Acesse as plataformas de treinamento e gestão</p>
          
          <div className="tools-grid">
            {tools.map((tool) => (
              <Link key={tool.id} href={tool.link} className="tool-card">
                <div className="tool-icon">
                  <i className={tool.icon}></i>
                </div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <div className="tool-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Admin Section */}
        {user.role === 'admin' && (
          <div className="admin-section">
            <h2>Seção Administrativa</h2>
            <div className="admin-grid">
              <div className="admin-card">
                <i className="fas fa-users-cog"></i>
                <h3>Gerenciar Usuários</h3>
                <p>Adicione, edite ou remova usuários do sistema</p>
                <button className="admin-btn">Em Breve</button>
              </div>
              <div className="admin-card">
                <i className="fas fa-chart-bar"></i>
                <h3>Relatórios</h3>
                <p>Visualize relatórios de progresso e desempenho</p>
                <button className="admin-btn">Em Breve</button>
              </div>
              <div className="admin-card">
                <i className="fas fa-cog"></i>
                <h3>Configurações</h3>
                <p>Configure parâmetros do sistema</p>
                <button className="admin-btn">Em Breve</button>
              </div>
            </div>
          </div>
        )}

        {/* Quick Links */}
        <div className="quick-links">
          <h3>Links Rápidos</h3>
          <div className="links-grid">
            <Link href="/" className="quick-link">
              ← Voltar ao Site
            </Link>
            <Link href="#cotacao" className="quick-link">
              📞 Falar com Suporte
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dashboard-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #e9ecf1 100%);
          padding: 20px;
        }

        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .dashboard-header {
          background: white;
          border-radius: 10px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .dashboard-header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .dashboard-header h1 {
          margin-bottom: 5px;
          color: #003366;
        }

        .dashboard-header p {
          color: #666;
          margin-bottom: 0;
        }

        .dashboard-header-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .user-badge {
          background: #e8f1f8;
          color: #003366;
          padding: 8px 16px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 14px;
        }

        .logout-btn {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }

        .logout-btn:hover {
          background: #c0392b;
          transform: translateY(-2px);
        }

        .user-info-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          margin-bottom: 30px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .info-item {
          display: flex;
          flex-direction: column;
        }

        .info-label {
          font-weight: 600;
          color: #666;
          font-size: 12px;
          text-transform: uppercase;
          margin-bottom: 5px;
        }

        .info-value {
          color: #003366;
          font-size: 16px;
          font-weight: 600;
        }

        .toolbox-section {
          margin-bottom: 40px;
        }

        .toolbox-section h2 {
          color: #003366;
          margin-bottom: 10px;
        }

        .section-subtitle {
          color: #666;
          margin-bottom: 20px;
        }

        .tools-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .tool-card {
          background: white;
          border-radius: 10px;
          padding: 25px;
          text-decoration: none;
          color: inherit;
          transition: all 0.3s;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          position: relative;
          overflow: hidden;
          display: block;
        }

        .tool-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .tool-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, #003366, #e74c3c);
        }

        .tool-icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
          color: #003366;
        }

        .tool-card h3 {
          margin-bottom: 10px;
          color: #003366;
        }

        .tool-card p {
          color: #666;
          font-size: 14px;
          margin-bottom: 15px;
        }

        .tool-arrow {
          color: #e74c3c;
          transition: transform 0.3s;
        }

        .tool-card:hover .tool-arrow {
          transform: translateX(5px);
        }

        .admin-section {
          background: white;
          border-radius: 10px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .admin-section h2 {
          color: #003366;
          margin-bottom: 20px;
        }

        .admin-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .admin-card {
          background: linear-gradient(135deg, #f5f7fa 0%, #e9ecf1 100%);
          padding: 20px;
          border-radius: 8px;
          text-align: center;
          border-left: 4px solid #003366;
        }

        .admin-card i {
          font-size: 2rem;
          color: #003366;
          margin-bottom: 10px;
        }

        .admin-card h3 {
          margin-bottom: 10px;
        }

        .admin-card p {
          color: #666;
          font-size: 14px;
          margin-bottom: 15px;
        }

        .admin-btn {
          background: #003366;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 5px;
          cursor: not-allowed;
          opacity: 0.7;
        }

        .quick-links {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .quick-links h3 {
          margin-bottom: 15px;
        }

        .links-grid {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .quick-link {
          background: #003366;
          color: white;
          padding: 10px 20px;
          border-radius: 5px;
          text-decoration: none;
          transition: all 0.3s;
          display: inline-block;
        }

        .quick-link:hover {
          background: #004d99;
          transform: translateY(-2px);
        }

        .loading {
          text-align: center;
          padding: 50px 20px;
          font-size: 18px;
          color: #003366;
        }

        @media (max-width: 768px) {
          .dashboard-header-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .tools-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
