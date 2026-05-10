import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function NoteForm({ editNote, onSuccess, onCancel }) {
  const [form, setForm]     = useState({ title: '', content: '', priority: 'Basse' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Pré-remplissage si mode édition
  useEffect(() => {
    if (editNote) {
      setForm({
        title:    editNote.title,
        content:  editNote.content || '',
        priority: editNote.priority,
      });
    } else {
      setForm({ title: '', content: '', priority: 'Basse' });
    }
    setErrors({});
  }, [editNote]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrors({ title: 'Le titre est obligatoire.' });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      if (editNote) {
        await api.put(`/notes/${editNote.id}`, form);
      } else {
        await api.post('/notes', form);
      }
      onSuccess(editNote ? 'Note modifiée avec succès !' : 'Note ajoutée avec succès !');
      setForm({ title: '', content: '', priority: 'Basse' });
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        setErrors({ general: 'Une erreur est survenue.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="note-form-card">
      <h2>{editNote ? '✏️ Modifier la note' : '➕ Nouvelle note'}</h2>

      {errors.general && <div className="alert alert-error">{errors.general}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Titre <span className="required">*</span></label>
          <input
            type="text"
            name="title"
            maxLength={100}
            placeholder="Titre de la note…"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <span className="field-error">{Array.isArray(errors.title) ? errors.title[0] : errors.title}</span>}
          <small>{form.title.length}/100 caractères</small>
        </div>

        <div className="form-group">
          <label>Contenu <span className="optional">(optionnel)</span></label>
          <textarea
            name="content"
            rows={4}
            placeholder="Contenu de la note…"
            value={form.content}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Priorité</label>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="Basse">🟢 Basse</option>
            <option value="Moyenne">🟠 Moyenne</option>
            <option value="Haute">🔴 Haute</option>
          </select>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Enregistrement…' : editNote ? 'Mettre à jour' : 'Ajouter la note'}
          </button>
          {editNote && (
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
