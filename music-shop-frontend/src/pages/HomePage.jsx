import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState(new Set());

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Errore nel caricamento dei prodotti:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductSelection = (productId) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedProducts(newSelected);
  };

  const handleAddSingleToCart = (product) => {
    addToCart(product);
    const el = document.querySelector(`[data-product-id="${product.id}"] .add-to-cart-btn`);
    if (el) {
      const originalText = el.textContent;
      el.textContent = '✅ Aggiunto!';
      el.style.background = '#27ae60';
      setTimeout(() => {
        el.textContent = originalText;
        el.style.background = '#3498db';
      }, 1500);
    }
  };

  const handleAddSelectedToCart = () => {
    if (selectedProducts.size === 0) {
      alert('Seleziona almeno un prodotto!');
      return;
    }
    const selectedItems = products.filter(p => selectedProducts.has(p.id));
    selectedItems.forEach(addToCart);
    setSelectedProducts(new Set());
    alert(`${selectedItems.length} prodotti aggiunti al carrello!`);
  };

  const selectAllProducts = () => {
    if (selectedProducts.size === products.length) {
      setSelectedProducts(new Set());
    } else {
      setSelectedProducts(new Set(products.map(p => p.id)));
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <p>Caricamento prodotti...</p>
      </div>
    );
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Benvenuto in MusicShop</h1>
          <p>Scopri la migliore selezione di strumenti musicali</p>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="section-title" style={{ margin: 0 }}>Strumenti in Evidenza</h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button onClick={selectAllProducts} style={{ background: selectedProducts.size === products.length ? '#e74c3c' : '#95a5a6', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.9rem' }}>
                {selectedProducts.size === products.length ? 'Deseleziona Tutto' : 'Seleziona Tutto'}
              </button>
              {selectedProducts.size > 0 && (
                <>
                  <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                    {selectedProducts.size} prodotti selezionati
                  </span>
                  <button onClick={handleAddSelectedToCart} style={{ background: '#27ae60', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', fontSize: '0.9rem' }}>
                    🛒 Aggiungi Selezionati al Carrello
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card" data-product-id={product.id} style={{ border: selectedProducts.has(product.id) ? '3px solid #3498db' : 'none', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 10, background: 'rgba(255,255,255,0.9)', borderRadius: '50%', padding: '5px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={selectedProducts.has(product.id)} onChange={() => handleProductSelection(product.id)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                </div>
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-price">€{product.price}</div>
                  <button className="add-to-cart-btn" onClick={() => handleAddSingleToCart(product)}>
                    Aggiungi al Carrello
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h3 style={{ marginBottom: '2rem', color: '#2c3e50' }}>Esplora per Categoria</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
              <div className="category-card" style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.3s' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎸</div>
                <h4>Chitarre</h4>
              </div>
              <div className="category-card" style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.3s' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎹</div>
                <h4>Pianoforti</h4>
              </div>
              <div className="category-card" style={{ padding: '2rem', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.3s' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🥁</div>
                <h4>Batterie</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: '#f8f9fa', padding: '4rem 0' }}>
        <div className="container">
          <h2 className="section-title">Perché Scegliere MusicShop</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🚚</div>
              <h4>Spedizione Gratuita</h4>
              <p>Su ordini superiori a €50</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎵</div>
              <h4>Qualità Garantita</h4>
              <p>Solo strumenti di alta qualità</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔧</div>
              <h4>Assistenza Tecnica</h4>
              <p>Supporto post-vendita completo</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
