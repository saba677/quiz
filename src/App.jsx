import React from 'react';
import ProfileContainer from './components/ProfileContainer';
import './App.css';

function App() {
  const user = {
    name: 'Saba Mansha',
   
    bio: 'Web developer and IT student',
    followers: 500,
    posts: 40,
    likes:800
  };

  return (
    <div className="App" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #66eac0ff 0%, #764ba2 100%)', padding: '20px', fontFamily: "'Roboto', sans-serif" }}>
      <h1 style={{ textAlign: 'center', color: '#fff', marginTop: '20px', fontSize: '2.5em', fontWeight: '700', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', marginBottom: '40px' }}>Professional Profile Card</h1>
      <ProfileContainer user={user} />
    </div>
  );
}

export default App;
