import React, { useState, useEffect } from 'react';
import { MatchProvider, useMatch } from './hooks/useMatch';
import { PlayerAvatar } from './components/PlayerAvatar';
import { Home } from './views/Home';
import { Contract } from './views/Contract';
import { Scoreboard } from './views/Scoreboard';
import { PostMatch } from './views/PostMatch';
import { History } from './views/History';
import { Ranking } from './views/Ranking';
import './App.css'; // Will create global styles here or utilize main.css

// Layout Component
const Layout = () => {
  const { match, loading, syncing, error } = useMatch();
  const [view, setView] = useState('home');

  // Auto-redirect logic based on match status could go here, 
  // but better to let user navigate or use "Home" as hub.
  // Exception: if match just finished, maybe go to PostMatch?
  // For now, simple manual navigation.

  // If match is active, Home should show "Active Match" card which leads to Scoreboard.

  const renderView = () => {
    switch (view) {
      case 'home': return <Home setView={setView} />;
      case 'contract': return <Contract setView={setView} />;
      case 'scoreboard': return <Scoreboard setView={setView} />;
      case 'post-match': return <PostMatch setView={setView} />;
      case 'history': return <History setView={setView} />;
      case 'ranking': return <Ranking setView={setView} />;
      default: return <Home setView={setView} />;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="players-header">
          <PlayerAvatar player="Perch" size="sm" />
          <span className="vs">VS</span>
          <PlayerAvatar player="Paquete" size="sm" />
        </div>
        <div className="status-indicators">
          {syncing && <span className="sync-indicator">Syncing...</span>}
          {error && <span className="error-indicator">!</span>}
        </div>
      </header>

      <main className="app-content">
        {renderView()}
      </main>

      <nav className="bottom-nav">
        <button className={view === 'home' ? 'active' : ''} onClick={() => setView('home')}>🏠</button>
        <button className={view === 'ranking' ? 'active' : ''} onClick={() => setView('ranking')}>🏆</button>
        <button className={view === 'history' ? 'active' : ''} onClick={() => setView('history')}>📜</button>
      </nav>
    </div>
  );
};

function App() {
  return (
    <MatchProvider>
      <Layout />
    </MatchProvider>
  );
}

export default App;
