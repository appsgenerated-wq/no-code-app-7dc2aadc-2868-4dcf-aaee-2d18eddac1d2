import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import './index.css';
import { testBackendConnection, createManifestWithLogging } from './services/apiService.js';

function App() {
  const [user, setUser] = useState(null);
  const [backendConnected, setBackendConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('Testing...');
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [grapeVarieties, setGrapeVarieties] = useState([]);
  const [tastingNotes, setTastingNotes] = useState([]);
  const manifest = createManifestWithLogging('${appId}');

  useEffect(() => {
    manifest.from('User').me()
      .then(currentUser => {
        if (currentUser) {
          setUser(currentUser);
          setCurrentScreen('dashboard');
          loadData();
        }
      })
      .catch(() => setUser(null));
  }, [])

  useEffect(() => {
    // Enhanced backend connection test with detailed logging
    const testConnection = async () => {
      console.log('🚀 [APP] Starting enhanced backend connection test...');
      console.log('🔍 [APP] Backend URL:', 'https://no-code-app-7dc2aadc-2868-4dcf-aaee-2d18eddac1d2-generated-apps-234234-234.us-central1.run.app');
      console.log('🔍 [APP] App ID:', '7dc2aadc-2868-4dcf-aaee-2d18eddac1d2');
      
      setConnectionStatus('Testing connection...');
      
      const result = await testBackendConnection(3);
      setBackendConnected(result.success);
      
      if (result.success) {
        console.log('✅ [APP] Backend connection successful - proceeding with app initialization');
        setConnectionStatus('Connected');
        
        // Test Manifest SDK connection
        console.log('🔍 [APP] Testing Manifest SDK connection...');
        try {
          const manifest = createManifestWithLogging('7dc2aadc-2868-4dcf-aaee-2d18eddac1d2');
          console.log('✅ [APP] Manifest SDK initialized successfully');
        } catch (error) {
          console.error('❌ [APP] Manifest SDK initialization failed:', error);
          setConnectionStatus('SDK Error');
        }
      } else {
        console.error('❌ [APP] Backend connection failed - app may not work properly');
        console.error('❌ [APP] Connection error:', result.error);
        setConnectionStatus('Connection Failed');
      }
    };
    
    testConnection();
  }, []);;

  const login = async (email, password) => {
    try {
      await manifest.login(email, password);
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
      setCurrentScreen('dashboard');
      loadData();
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const logout = async () => {
    await manifest.logout();
    setUser(null);
    setGrapeVarieties([]);
    setTastingNotes([]);
    setCurrentScreen('landing');
  };

  const loadData = async () => {
    try {
      const varietiesRes = await manifest.from('GrapeVariety').find({ sort: { title: 'asc' } });
      setGrapeVarieties(varietiesRes.data);

      const notesRes = await manifest.from('TastingNote').find({ include: ['author', 'grape'], sort: { createdAt: 'desc' } });
      setTastingNotes(notesRes.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const createTastingNote = async (noteData) => {
    try {
      const newNote = await manifest.from('TastingNote').create(noteData);
      // Refetch notes to get the populated new note
      loadData();
    } catch (error) {
      console.error('Failed to create tasting note:', error);
      alert('Could not create tasting note. Please try again.');
    }
  };

  const deleteTastingNote = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
        try {
            await manifest.from('TastingNote').delete(noteId);
            setTastingNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
        } catch (error) {
            console.error('Failed to delete tasting note:', error);
            alert('Failed to delete note. You may not be the owner.');
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Enhanced Backend Connection Status Indicator */}
      <div className="fixed top-4 right-4 z-50">
        <div className={`px-3 py-2 rounded-lg text-xs font-medium shadow-lg ${backendConnected ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'}`}>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span>{backendConnected ? '✅ Backend Connected' : '❌ Backend Disconnected'}</span>
          </div>
          <div className="text-xs opacity-75 mt-1">{connectionStatus}</div>
        </div>
      </div>
      
      {currentScreen === 'landing' || !user ? (
        <LandingPage onLogin={login} />
      ) : (
        <DashboardPage 
          user={user} 
          grapeVarieties={grapeVarieties}
          tastingNotes={tastingNotes}
          onLogout={logout} 
          onCreateTastingNote={createTastingNote}
          onDeleteTastingNote={deleteTastingNote}
        />
      )}
    </div>
  );
}

export default App;
