const express = require('express');
const router = express.Router();

const mockProducts = [
  { id: 1, name: 'Chitarra Elettrica Stratocaster', description: 'Chitarra elettrica professionale con pickup single-coil', price: 899.99, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop', category: 'chitarre', inStock: true },
  { id: 2, name: 'Piano Digitale 88 Tasti', description: 'Piano digitale con tasti pesati e suoni campionati', price: 1299.99, image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=300&fit=crop', category: 'pianoforti', inStock: true },
  { id: 3, name: 'Batteria Acustica Completa', description: 'Set batteria completo con rullante, tom e piatti', price: 1599.99, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop', category: 'batterie', inStock: true },
  { id: 4, name: 'Violino 4/4 Professionale', description: 'Violino in legno massello con archetto e custodia', price: 649.99, image: 'https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?w=400&h=300&fit=crop', category: 'archi', inStock: true },
  { id: 5, name: 'Sassofono Alto in Mib', description: 'Sassofono alto dorato con custodia rigida', price: 1899.99, image: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?w=400&h=300&fit=crop', category: 'fiati', inStock: false },
  { id: 6, name: 'Basso Elettrico 4 Corde', description: 'Basso elettrico con pickup attivi e equalizzatore', price: 749.99, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop', category: 'bassi', inStock: true }
];

router.get('/', (req, res) => {
  try {
    const { category, inStock } = req.query;
    let filtered = [...mockProducts];
    if (category) filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    if (inStock !== undefined) filtered = filtered.filter(p => p.inStock === (inStock === 'true'));
    res.json({ products: filtered, total: filtered.length, success: true });
  } catch (e) {
    res.status(500).json({ error: 'Errore nel caricamento dei prodotti', success: false });
  }
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = mockProducts.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Prodotto non trovato', success: false });
  res.json({ product, success: true });
});

router.get('/category/:category', (req, res) => {
  const cat = req.params.category.toLowerCase();
  const filtered = mockProducts.filter(p => p.category.toLowerCase() === cat);
  res.json({ products: filtered, category: req.params.category, total: filtered.length, success: true });
});

module.exports = router;
