import NoteItem from './NoteItem';

export default function NoteList({ notes, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="notes-loading">
        <div className="spinner"></div>
        <p>Chargement des notes…</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="notes-empty">
        <span className="empty-icon">🗒️</span>
        <p>Aucune note pour l'instant.</p>
        <small>Créez votre première note ci-dessus !</small>
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
