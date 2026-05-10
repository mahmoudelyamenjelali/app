import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';
import Toast from '../components/Toast';

export default function Notes() {
  const { user, logout } = useAuth();
  const navigate          = useNavigate();

  const [notes, setNotes]       = useState([]);
  const [editNote, setEditNote] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('Toutes');
  const [toast, setToast]       = useState({ message: '', type: 'success' });

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (_) {
      showToast('Impossible de charger les notes.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const handleSuccess = (msg) => {
    showToast(msg);
    setEditNote(null);
    fetchNotes();
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      showToast('Note supprimée.');
      fetchNotes();
    } catch (_) {
      showToast('Erreur lors de la suppression.', 'error');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Filtre par priorité (bonus)
  const filteredNotes = filter === 'Toutes'
    ? notes
    : notes.filter((n) => n.priority === filter);

  return (
    <div className="notes-page">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <span className="header-logo">📝</span>
          <h1>Notes Perso</h1>
        </div>
        <div className="header-right">
          <span className="header-user">👤 {user?.name}</span>
          <button className="btn-logout" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </header>

      <main className="notes-main">
        {/* Formulaire */}
        <aside className="notes-sidebar">
          <NoteForm
            editNote={editNote}
            onSuccess={handleSuccess}
            onCancel={() => setEditNote(null)}
          />
        </aside>

        {/* Liste */}
        <section className="notes-content">
          {/* Filtre par priorité (BONUS) */}
          <div className="filter-bar">
            <span className="filter-label">Filtrer :</span>
            {['Toutes', 'Haute', 'Moyenne', 'Basse'].map((p) => (
              <button
                key={p}
                className={`filter-btn ${filter === p ? 'active' : ''}`}
                onClick={() => setFilter(p)}
              >
                {p}
              </button>
            ))}
            <span className="notes-count">{filteredNotes.length} note(s)</span>
          </div>

          <NoteList
            notes={filteredNotes}
            onEdit={setEditNote}
            onDelete={handleDelete}
            loading={loading}
          />
        </section>
      </main>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '' })}
      />
    </div>
  );
}
