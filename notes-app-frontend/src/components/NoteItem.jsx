import { useState } from 'react';

const PRIORITY_CONFIG = {
  Haute:   { label: 'Haute',   className: 'badge-high'   },
  Moyenne: { label: 'Moyenne', className: 'badge-medium' },
  Basse:   { label: 'Basse',   className: 'badge-low'    },
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function NoteItem({ note, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const priority = PRIORITY_CONFIG[note.priority] || PRIORITY_CONFIG.Basse;

  return (
    <div className={`note-card priority-${note.priority.toLowerCase()}`}>
      <div className="note-card-header">
        <span className={`badge ${priority.className}`}>{priority.label}</span>
        <span className="note-date">{formatDate(note.created_at)}</span>
      </div>

      <h3 className="note-title">{note.title}</h3>

      {note.content && (
        <p className="note-content">{note.content}</p>
      )}

      <div className="note-actions">
        {!confirmDelete ? (
          <>
            <button className="btn-edit" onClick={() => onEdit(note)}>
              ✏️ Modifier
            </button>
            <button className="btn-delete" onClick={() => setConfirmDelete(true)}>
              🗑️ Supprimer
            </button>
          </>
        ) : (
          <div className="confirm-delete">
            <span>Supprimer définitivement ?</span>
            <button className="btn-confirm-yes" onClick={() => onDelete(note.id)}>
              Oui, supprimer
            </button>
            <button className="btn-confirm-no" onClick={() => setConfirmDelete(false)}>
              Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
