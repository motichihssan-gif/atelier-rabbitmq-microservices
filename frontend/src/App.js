import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    total: ''
  });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [queues, setQueues] = useState([]);

  // Fetch queue status every 2 seconds
  useEffect(() => {
    const fetchQueues = async () => {
      try {
        const apiUrl = process.env.REACT_APP_ADMIN_API_URL || 'http://127.0.0.1:4000';
        const res = await fetch(`${apiUrl}/api/queues`);
        const data = await res.json();
        if (data.queues) {
          setQueues(data.queues);
        }
      } catch (err) {
        console.error('Erreur dashboard:', err);
      }
    };

    fetchQueues();
    const interval = setInterval(fetchQueues, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const apiUrl = process.env.REACT_APP_ORDERS_API_URL || 'http://127.0.0.1:3000';
      const res = await fetch(`${apiUrl}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          total: parseFloat(formData.total)
        })
      });

      if (!res.ok) {
        throw new Error('Erreur lors de la création de la commande');
      }

      const data = await res.json();
      setResponse(data);
      setFormData({ email: '', total: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <h1>🚀 RabbitMQ Microservices Hub</h1>
          <div className="status-badges">
            <span className="badge online">Orders API: Online</span>
            <span className="badge online">Admin UI: Online</span>
            <span className="badge worker">Email Worker: Active</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="grid-layout">
          {/* PARTIE ORDERS */}
          <section className="card orders-section">
            <div className="card-header">
              <i className="icon">🛒</i>
              <h2>Système de Commandes</h2>
            </div>
            <form onSubmit={handleSubmit} className="premium-form">
              <div className="form-group">
                <label>Email du Client</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="exemple@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Montant de la Commande (€)</label>
                <input
                  type="number"
                  name="total"
                  value={formData.total}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  required
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Traitement en cours...' : 'Placer la Commande'}
              </button>
            </form>

            {response && (
              <div className="alert success">
                <strong>✅ Succès!</strong> {response.message}
              </div>
            )}
            {error && (
              <div className="alert error">
                <strong>❌ Erreur:</strong> {error}
              </div>
            )}
          </section>

          {/* PARTIE ADMIN & EMAIL WORKER */}
          <section className="card admin-dashboard">
            <div className="card-header">
              <i className="icon">📊</i>
              <h2>Tableau de Bord Admin</h2>
            </div>
            
            <div className="stats-grid">
              {queues.map(q => (
                <div key={q.name} className="stat-card">
                  <span className="stat-label">Queue: {q.name}</span>
                  <div className="stat-value-group">
                    <div className="stat-item">
                      <span className="val">{q.ready}</span>
                      <span className="lbl">En attente (RabbitMQ)</span>
                    </div>
                    <div className="stat-item highlight">
                      <span className="val">{q.consumed}</span>
                      <span className="lbl">Emails Envoyés (Worker)</span>
                    </div>
                  </div>
                </div>
              ))}
              {queues.length === 0 && (
                <div className="loading-state">Connexion à RabbitMQ en cours...</div>
              )}
            </div>

            <div className="worker-status">
              <h3>📡 État du Email-Worker</h3>
              <div className="worker-box">
                <div className="pulse-container">
                  <div className="pulse"></div>
                  <span>En veille - Prêt à traiter</span>
                </div>
                <p className="description">
                  Le worker écoute la queue <code>order_created</code>. 
                  Dès qu'une commande arrive, il simule l'envoi d'un email en 1.5s.
                </p>
              </div>
            </div>
          </section>
        </div>

        <section className="workflow-section">
          <h3>🔄 Flux de données :</h3>
          <div className="workflow-steps">
            <div className="step">1. React ➔ API</div>
            <div className="step-arrow">➔</div>
            <div className="step">2. API ➔ RabbitMQ</div>
            <div className="step-arrow">➔</div>
            <div className="step">3. RabbitMQ ➔ Worker</div>
            <div className="step-arrow">➔</div>
            <div className="step">4. Worker ➔ Email ✅</div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
