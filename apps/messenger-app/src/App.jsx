import { useEffect, useState } from 'react';
import { supabase } from '../../../shared/supabaseClient';
import { submitReport, blockUser } from '../../../shared/services/moderationService';

export default function MessengerApp() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [status, setStatus] = useState('Connecting to FLOOP Messenger...');
  const [tab, setTab] = useState('chats');

  useEffect(() => {
    fetchMessages();

    const channel = supabase
      .channel('public:Messages:messenger')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'Messages' },
        (payload) => setMessages((prev) => [...prev, payload.new])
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
      setStatus(`Error: ${error.message}`);
    } else {
      setMessages(data || []);
      setStatus('Connected to Shared FLOOP Backend');
    }
  }

  async function sendMessage(e) {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const textToSend = newMessage.trim();
    setNewMessage('');

    const { error } = await supabase.from('Messages').insert([{ Content: textToSend }]);
    if (error) alert(`Error sending message: ${error.message}`);
  }

  async function onReport(msgId) {
    const reason = prompt('Reason for reporting (Spam, Harassment, Inappropriate):');
    if (!reason) return;
    try {
      await submitReport({ reportedItemId: msgId, reason });
      alert('Report submitted.');
    } catch (err) {
      alert(`Error reporting: ${err.message}`);
    }
  }

  async function onBlock(userId) {
    if (!window.confirm('Block this user?')) return;
    try {
      await blockUser(userId);
      alert('User blocked.');
    } catch (err) {
      alert(`Error blocking: ${err.message}`);
    }
  }

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>FLOOP Messenger</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setTab('chats')}>Chats</button>
          <button onClick={() => setTab('settings')}>Settings</button>
        </div>
      </div>

      <p style={{ fontSize: '13px', color: '#2b6cb0' }}>{status}</p>

      {tab === 'chats' ? (
        <>
          <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '12px', height: '300px', overflowY: 'auto', marginBottom: '12px', background: '#f9f9f9' }}>
            {messages.map((msg) => (
              <div key={msg.id} style={{ background: '#fff', padding: '10px', borderRadius: '6px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span><strong>#{msg.id}:</strong> {msg.Content}</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button onClick={() => onReport(msg.id)}>Report</button>
                  <button onClick={() => onBlock(msg.user_id)}>Block</button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message in FLOOP Messenger..."
              style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
            />
            <button type="submit" style={{ padding: '10px 18px', borderRadius: '6px' }}>Send</button>
          </form>
        </>
      ) : (
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', background: '#f9f9f9' }}>
          <h3>Messenger Settings & Legal</h3>
          <p>Shared moderation and identity integration ready.</p>
        </div>
      )}
    </div>
  );
}