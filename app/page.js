'use client';

import { useState } from 'react';

export default function Home() {
  const [joke, setJoke] = useState('Click a button to get started!');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState('en');

  const fetchJoke = async (category = 'random') => {
    setLoading(true);
    setError('');
    try {
      let url = 'https://official-joke-api.appspot.com/random_joke';
      
      if (category !== 'random') {
        url = `https://official-joke-api.appspot.com/jokes/${category}/random`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch joke');
      
      const data = await response.json();
      const fullJoke = `${data.setup}\n\n${data.punchline}`;
      
      setJoke(fullJoke);
    } catch (err) {
      setError('Failed to load joke. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const jokeCategories = [
    { name: 'Random', value: 'random' },
    { name: 'General', value: 'general' },
    { name: 'Programming', value: 'programming' },
    { name: 'Knock-Knock', value: 'knock-knock' },
  ];

  return (
    <div className="container">
      <h1>😂 Joke Generator</h1>
      
      <div className="joke-box" style={{ opacity: loading ? 0.5 : 1 }}>
        {loading ? 'Loading... 🤔' : joke}
      </div>

      {error && <div className="error">{error}</div>}

      <div className="category-buttons">
        <p style={{ marginBottom: '15px', color: '#666' }}>Choose a category:</p>
        <div className="button-group">
          {jokeCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => fetchJoke(cat.value)}
              disabled={loading}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => fetchJoke('random')}
        disabled={loading}
        style={{ marginTop: '20px', fontSize: '1.2rem' }}
      >
        {loading ? 'Loading...' : '🎲 Get Random Joke'}
      </button>
    </div>
  );
}
