import { FormEvent, useState } from 'react';

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

function App() {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setReply('');

    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/gemini/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      setReply(data.reply ?? 'No response returned.');
    } catch (fetchError) {
      setError(`Request failed: ${fetchError}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header>
        <h1>Gemini AI Chat</h1>
        <p>Send a prompt to your Nest backend and receive generated text.</p>
      </header>

      <form onSubmit={handleSubmit} className="prompt-form">
        <label htmlFor="prompt">Prompt</label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask Gemini something..."
          rows={6}
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Send Prompt'}
        </button>
      </form>

      {error && <div className="alert error">{error}</div>}
      {reply && (
        <section className="reply-card">
          <h2>Response</h2>
          <p>{reply}</p>
        </section>
      )}
    </div>
  );
}

export default App;
