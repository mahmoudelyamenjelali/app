<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;

class NoteController extends Controller
{
    /**
     * Lister toutes les notes de l'utilisateur connecté (tri décroissant).
     */
    public function index(Request $request)
    {
        $notes = Note::where('user_id', $request->user()->id)
                     ->orderBy('created_at', 'desc')
                     ->get();

        return response()->json($notes);
    }

    /**
     * Créer une nouvelle note.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'title'    => 'required|string|max:100',
            'content'  => 'nullable|string',
            'priority' => 'required|in:Basse,Moyenne,Haute',
        ]);

        $note = Note::create([
            'title'    => $data['title'],
            'content'  => $data['content'] ?? null,
            'priority' => $data['priority'],
            'user_id'  => $request->user()->id,
        ]);

        return response()->json($note, 201);
    }

    /**
     * Modifier une note existante.
     */
    public function update(Request $request, $id)
    {
        $note = Note::where('id', $id)
                    ->where('user_id', $request->user()->id)
                    ->firstOrFail();

        $data = $request->validate([
            'title'    => 'required|string|max:100',
            'content'  => 'nullable|string',
            'priority' => 'required|in:Basse,Moyenne,Haute',
        ]);

        $note->update($data);

        return response()->json($note);
    }

    /**
     * Supprimer une note.
     */
    public function destroy(Request $request, $id)
    {
        $note = Note::where('id', $id)
                    ->where('user_id', $request->user()->id)
                    ->firstOrFail();

        $note->delete();

        return response()->json(['message' => 'Note supprimée']);
    }
}
