import { useEffect, useState } from 'react';
import { supabase } from '../../../shared/supabaseClient';

export default function SocialApp() {
  const [session, setSession] = useState(null);
  const [activeView, setActiveView] = useState('feed');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h1 style={{ margin: 0 }}>FLOOP Social</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setActiveView('feed')}>Feed</button>
          <button onClick={() => setActiveView('settings')}>Settings & Legal</button>
        </div>
      </header>

      <p style={{ fontSize: '13px', color: '#555' }}>
        Identity Status: {session?.user ? `Signed in (${session.user.email || session.user.id})` : 'Shared Auth Ready'}
      </p>

      {activeView === 'feed' ? (
        <section style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', background: '#fafafa' }}>
          <h2>Main Social Feed</h2>
          <p>Community posts, profiles, and discovery live here—decoupled from Messenger.</p>
        </section>
      ) : (
        <section style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', background: '#fafafa' }}>
          <h3>Settings & Compliance</h3>
          <p>Shared backend legal terms and zero-tolerance reporting rules active.</p>
        </section>
      )}
    </div>
  );
}