import React, { useState } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, grapeVarieties, tastingNotes, onLogout, onCreateTastingNote, onDeleteTastingNote }) => {
  const [newNote, setNewNote] = useState({ rating: 3, notes: '', aroma: '', taste: '', grape: '' });

  const handleCreateNote = (e) => {
    e.preventDefault();
    if (!newNote.grape) {
        alert('Please select a grape variety.');
        return;
    }
    const noteData = { ...newNote, author: user.id };
    onCreateTastingNote(noteData);
    setNewNote({ rating: 3, notes: '', aroma: '', taste: '', grape: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">GrapeNotes</h1>
            <p className="text-gray-600">Welcome, {user.name} ({user.role})!</p>
          </div>
          <div className="space-x-4">
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition">Admin Panel</a>
            <button onClick={onLogout} className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700 transition">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Create Note & Grape Varieties */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Add a Tasting Note</h2>
              <form onSubmit={handleCreateNote} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Grape Variety</label>
                  <select value={newNote.grape} onChange={(e) => setNewNote({...newNote, grape: e.target.value})} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md" required>
                    <option value="">Select a grape</option>
                    {grapeVarieties.map(v => <option key={v.id} value={v.id}>{v.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Rating (1-5)</label>
                  <input type="number" min="1" max="5" value={newNote.rating} onChange={(e) => setNewNote({...newNote, rating: parseInt(e.target.value)})} className="mt-1 w-full p-2 border border-gray-300 rounded-md" />
                </div>
                <input type="text" placeholder="Aroma (e.g., cherry, oak)" value={newNote.aroma} onChange={(e) => setNewNote({...newNote, aroma: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Taste (e.g., bold, acidic)" value={newNote.taste} onChange={(e) => setNewNote({...newNote, taste: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md" />
                <textarea placeholder="Tasting notes..." value={newNote.notes} onChange={(e) => setNewNote({...newNote, notes: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md" rows="3"></textarea>
                <button type="submit" className="w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition">Add Note</button>
              </form>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Grape Varieties</h2>
                <ul className="space-y-2 max-h-96 overflow-y-auto">
                    {grapeVarieties.map(v => (
                        <li key={v.id} className="p-2 rounded-md hover:bg-gray-50">
                            <p className="font-medium text-gray-800">{v.title} <span className={`text-xs px-2 py-0.5 rounded-full ${v.color === 'Red' ? 'bg-red-100 text-red-800' : v.color === 'White' ? 'bg-yellow-100 text-yellow-800' : 'bg-pink-100 text-pink-800'}`}>{v.color}</span></p>
                            <p className="text-sm text-gray-500">{v.origin}</p>
                        </li>
                    ))}
                </ul>
            </div>
          </div>

          {/* Right Column: Tasting Notes Feed */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Tasting Notes</h2>
            <div className="space-y-6">
              {tastingNotes.length > 0 ? tastingNotes.map(note => (
                <div key={note.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-purple-700">{note.grape.title}</h3>
                      <p className="text-sm text-gray-500">by {note.author.name} on {new Date(note.createdAt).toLocaleDateString()}</p>
                      <div className="flex items-center my-2">
                        <p className="font-semibold mr-4">Rating: {note.rating}/5</p>
                        {'★'.repeat(note.rating)}{'☆'.repeat(5 - note.rating)}
                      </div>
                    </div>
                    {user.id === note.author.id && (
                        <button onClick={() => onDeleteTastingNote(note.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                    )}
                  </div>
                  <p className="text-gray-700 mt-2"><strong>Aroma:</strong> {note.aroma}</p>
                  <p className="text-gray-700"><strong>Taste:</strong> {note.taste}</p>
                  <p className="text-gray-600 mt-1 italic">\"{note.notes}\"</p>
                </div>
              )) : <p className="text-gray-500">No tasting notes yet. Add one to get started!</p>}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
