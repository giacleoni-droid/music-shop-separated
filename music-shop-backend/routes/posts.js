const express = require('express');
const router = express.Router();

const mockPosts = [
  { id: 1, title: 'Come Scegliere la Tua Prima Chitarra', excerpt: 'Guida completa per principianti nella scelta della chitarra perfetta.', content: '...', author: 'Marco Rossi', date: '2024-03-15', category: 'guide', featured: true },
  { id: 2, title: 'Manutenzione del Pianoforte: Consigli Utili', excerpt: 'Come mantenere il tuo pianoforte in perfette condizioni.', content: '...', author: 'Anna Verdi', date: '2024-03-10', category: 'manutenzione', featured: false },
  { id: 3, title: 'Storia del Jazz: Dalle Origini a Oggi', excerpt: 'Un viaggio attraverso la storia del jazz.', content: '...', author: 'Luigi Bianchi', date: '2024-03-05', category: 'storia', featured: true },
  { id: 4, title: 'Tecniche Avanzate per Batteristi', excerpt: 'Esercizi e tecniche per migliorare coordinazione e velocità.', content: '...', author: 'Sara Neri', date: '2024-03-01', category: 'tutorial', featured: false },
  { id: 5, title: 'Recensione: I Migliori Amplificatori per Chitarra', excerpt: 'Confronto dettagliato tra i migliori amplificatori.', content: '...', author: 'Paolo Gialli', date: '2024-02-25', category: 'recensioni', featured: true },
  { id: 6, title: 'Imparare il Solfeggio: Guida per Principianti', excerpt: 'Le basi della teoria musicale in modo semplice.', content: '...', author: 'Elena Blu', date: '2024-02-20', category: 'teoria', featured: false }
];

router.get('/', (req, res) => {
  try {
    const { category, featured, limit } = req.query;
    let filtered = [...mockPosts];
    if (category) filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    if (featured !== undefined) filtered = filtered.filter(p => p.featured === (featured === 'true'));
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    if (limit && !isNaN(parseInt(limit))) filtered = filtered.slice(0, parseInt(limit));
    res.json({ posts: filtered, total: filtered.length, success: true });
  } catch (e) {
    res.status(500).json({ error: 'Errore nel caricamento dei post', success: false });
  }
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const post = mockPosts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: 'Post non trovato', success: false });
  res.json({ post, success: true });
});

router.get('/category/:category', (req, res) => {
  const cat = req.params.category.toLowerCase();
  const filtered = mockPosts.filter(p => p.category.toLowerCase() === cat);
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json({ posts: filtered, category: req.params.category, total: filtered.length, success: true });
});

module.exports = router;
