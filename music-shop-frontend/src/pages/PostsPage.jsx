import React, { useEffect, useState } from 'react';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Errore nel caricamento dei post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <p>Caricamento articoli...</p>
      </div>
    );
  }

  return (
    <div className="blog-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#2c3e50', marginBottom: '1rem' }}>
            Blog Musicale
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#7f8c8d', maxWidth: '600px', margin: '0 auto' }}>
            Consigli, recensioni e curiosità dal mondo della musica
          </p>
        </div>

        <div className="posts-grid">
          {posts.map(post => (
            <article key={post.id} className="post-card">
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="post-meta">
                <span>📅 {post.date}</span>
                <span style={{ marginLeft: '1rem' }}>👤 {post.author}</span>
              </div>
              <button style={{
                marginTop: '1rem',
                background: '#3498db',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'background 0.3s'
              }}>
                Leggi di più
              </button>
            </article>
          ))}
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '3rem',
          borderRadius: '15px',
          textAlign: 'center',
          marginTop: '4rem'
        }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.8rem' }}>
            Rimani aggiornato!
          </h3>
          <p style={{ marginBottom: '2rem', opacity: 0.9 }}>
            Iscriviti alla nostra newsletter per ricevere le ultime novità sui prodotti e articoli del blog
          </p>
          <div style={{ display: 'flex', gap: '1rem', maxWidth: '400px', margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
            <input type="email" placeholder="La tua email..." style={{ flex: 1, minWidth: '200px', padding: '0.75rem', border: 'none', borderRadius: '6px', fontSize: '1rem' }} />
            <button style={{ background: '#27ae60', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', transition: 'background 0.3s' }}>
              Iscriviti
            </button>
          </div>
        </div>

        <div style={{ marginTop: '4rem' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2c3e50' }}>
            Categorie del Blog
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            {['🎸 Recensioni','📚 Tutorial','🎵 Teoria Musicale','🎤 Interviste','🔧 Manutenzione','🎼 Storia della Musica'].map((c, i) => (
              <div key={i} style={{ background: '#f8f9fa', padding: '0.75rem 1.5rem', borderRadius: '25px', cursor: 'pointer', transition: 'all 0.3s', border: '2px solid transparent' }}
                  onMouseEnter={(e) => { e.target.style.background = '#3498db'; e.target.style.color = 'white'; }}
                  onMouseLeave={(e) => { e.target.style.background = '#f8f9fa'; e.target.style.color = 'inherit'; }}>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
