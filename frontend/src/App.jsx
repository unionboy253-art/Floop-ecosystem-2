import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [status, setStatus] = useState('Connecting to Floop Database...');

  useEffect(() => {
    fetchMessages();

    const channel = supabase
      .channel('public:Messages')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'Messages' },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function fetchMessages() {
    const { data, error } = await supabase
      .from('Messages')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      setStatus(`❌ Error: ${error.message}`);
    } else {
      setMessages(data || []);
      setStatus('🟢 Connected to Floop Supabase Ecosystem');
    }
  }

  async function sendMessage(e) {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const textToSend = newMessage;
    setNewMessage('');

    const { error } = await supabase
      .from('Messages')
      .insert([{ Content: textToSend }]);

    if (error) {
      alert(`Error sending message: ${error.message}`);
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>🚀 Floop Ecosystem</h1>
      <p style={{ color: status.includes('❌') ? 'red' : 'green', fontWeight: 'bold' }}>
        {status}
      </p>

      <div style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '15px',
        height: '320px',
        overflowY: 'auto',
        marginBottom: '15px',
        background: '#f9f9f9',
        textAlign: 'left'
      }}>
        {messages.length === 0 ? (
          <p style={{ color: '#888' }}>No messages yet. Write one below!</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} style={{
              background: '#fff',
              padding: '10px 14px',
              borderRadius: '6px',
              marginBottom: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <strong style={{ color: '#0066cc' }}>#{msg.id}:</strong> {msg.Content}
            </div>
          ))
        )}
      </div>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{
          padding: '12px 20px',
          background: '#0066cc',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}>
          Send
        </button>
      </form>
    </div>
  );
}
