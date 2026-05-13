
'use client';
import React from 'react';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../../lib/store';
import { LogOut, ShoppingCart, Star, Plus, Minus, X, CreditCard } from 'lucide-react';

const translations = {
  en: {
    marketplace: 'Material Marketplace',
    buyQuality: 'Buy Quality Construction Materials',
    logout: 'Logout',
    english: 'English',
    kiswahili: 'Kiswahili',
  },
  sw: {
    marketplace: 'Soko la Vifaa',
    buyQuality: 'Nunua Vifaa Bora vya Ujenzi',
    logout: 'Ondoka',
    english: 'English',
    kiswahili: 'Kiswahili',
  }
};

export default function CustomerDashboard() {
  const router = useRouter();
  const currentUser = useStore(state => state.currentUser);
  const logout = useStore(state => state.logout);
  const getMaterials = useStore(state => state.getMaterials);
  const addToCart = useStore(state => state.addToCart);
  const removeFromCart = useStore(state => state.removeFromCart);
  const updateCartQuantity = useStore(state => state.updateCartQuantity);
  const getCartTotal = useStore(state => state.getCartTotal);
  const cartItems = useStore(state => state.cartItems);
  const createOrder = useStore(state => state.createOrder);
  const reportIssue = useStore(state => state.reportIssue);
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  const [materials, setMaterials] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportSuccess, setReportSuccess] = useState(false);

  const colors = isDark ? {
    bg: '#0f172a',
    bgSecondary: '#1e293b',
    text: '#f8fafc',
    textSecondary: '#cbd5e1',
    border: '#334155',
    accent: '#10b981',
  } : {
    bg: '#ffffff',
    bgSecondary: '#f8fafc',
    text: '#0f172a',
    textSecondary: '#475569',
    border: '#e2e8f0',
    accent: '#10b981',
  };

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'customer') {
      router.push('/');
    } else {
      setMaterials(getMaterials().filter(m => m.status === 'approved'));
    }
  }, [currentUser, router]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleCheckout = () => {
    const order = createOrder(paymentMethod);
    if (order) {
      setOrderPlaced(order);
      setShowCheckout(false);
      setShowCart(false);
    }
  };

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || material.category === filterCategory;
    const price = material.adminFinalPrice || material.uploadedPrice;
    const matchesMin = minPrice === '' || price >= parseInt(minPrice);
    const matchesMax = maxPrice === '' || price <= parseInt(maxPrice);
    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  });

  const cartTotal = getCartTotal();

  if (!currentUser || currentUser.role !== 'customer') {
    return null;
  }

  return (
    <div style={{ background: isDark ? '#0f172a' : '#f8fafc', color: colors.text, fontFamily: 'system-ui, sans-serif', position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}`, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '28px' }}>🛍️</div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '700', margin: '0' }}>{t.marketplace}</h1>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0.25rem 0 0' }}>{t.buyQuality}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* Language Switcher */}
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.3rem 0.7rem', background: colors.bgSecondary, color: colors.text, fontWeight: 600, fontSize: 13, marginRight: 8 }}>
            <option value="en">{t.english}</option>
            <option value="sw">{t.kiswahili}</option>
          </select>
          <span style={{ fontSize: '13px', fontWeight: '500' }}>{currentUser.name}</span>
          <button
            onClick={() => setShowCart(true)}
            style={{
              position: 'relative',
              background: colors.bgSecondary,
              border: `1px solid ${colors.border}`,
              borderRadius: '6px',
              padding: '0.5rem 0.75rem',
              cursor: 'pointer',
              color: colors.text,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <ShoppingCart size={18} />
            {cartItems.length > 0 && (
              <span style={{ fontSize: '12px', fontWeight: '700', background: '#ef4444', color: 'white', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'absolute', top: '-8px', right: '-8px' }}>
                {cartItems.length}
              </span>
            )}
          </button>
          <button onClick={() => setIsDark(!isDark)} style={{ background: colors.bgSecondary, border: `1px solid ${colors.border}`, borderRadius: '6px', padding: '0.4rem', cursor: 'pointer', color: colors.text, fontSize: '16px' }}>
            {isDark ? '☀️' : '🌙'}
          </button>
          <button onClick={handleLogout} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '13px', fontWeight: '600' }}>
            <LogOut size={16} />
            {t.logout}
          </button>
        </div>
      </div>

      {/* Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>
        {/* Sidebar */}
        <aside style={{ width: 260, background: colors.bgSecondary, borderRight: `1px solid ${colors.border}`, padding: '2rem 1rem', minHeight: '100%', display: 'flex', flexDirection: 'column', gap: 24, boxShadow: '2px 0 16px 0 rgba(16,24,40,0.06)', animation: 'slideInLeft 0.7s cubic-bezier(.4,0,.2,1)' }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Filters</h3>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Category</label>
            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              style={{ width: '100%', marginBottom: 16, border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.5rem', background: colors.bg, color: colors.text }}
            >
              <option value="all">All</option>
              <option value="tiles">Tiles</option>
              <option value="timber">Timber</option>
              <option value="metal">Metal</option>
              <option value="cement">Cement</option>
              <option value="stone">Stone</option>
              <option value="other">Other</option>
            </select>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Price Range (KES)</label>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input type="number" placeholder="Min" value={minPrice} onChange={e => setMinPrice(e.target.value)} style={{ flex: 1, border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.5rem', background: colors.bg, color: colors.text }} />
              <input type="number" placeholder="Max" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} style={{ flex: 1, border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.5rem', background: colors.bg, color: colors.text }} />
            </div>
          </div>
          <button onClick={() => setShowReportModal(true)} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, padding: '0.75rem 1rem', fontWeight: 600, fontSize: 15, cursor: 'pointer', marginTop: 16, boxShadow: '0 2px 8px rgba(239,68,68,0.12)', transition: 'background 0.2s, transform 0.2s', outline: 'none' }} onMouseOver={e => e.currentTarget.style.background='#dc2626'} onMouseOut={e => e.currentTarget.style.background='#ef4444'}>Report Issue or Fraud</button>
        </aside>
        <div style={{ flex: 1, maxWidth: '1140px', margin: '0 auto', padding: '2rem', width: '100%' }}>
              {/* Report Issue Modal */}
              {showReportModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, animation: 'fadeIn 0.4s' }}>
                  <div style={{ background: colors.bg, borderRadius: 16, padding: '2rem', maxWidth: 400, width: '100%', boxShadow: '0 8px 32px rgba(16,24,40,0.18)', animation: 'slideInUp 0.5s cubic-bezier(.4,0,.2,1)' }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Report Issue or Fraud</h2>
                    {reportSuccess ? (
                      <div style={{ color: colors.accent, fontWeight: 600, marginBottom: 16 }}>Thank you. Your report has been submitted.</div>
                    ) : (
                      <>
                        <textarea
                          value={reportText}
                          onChange={e => setReportText(e.target.value)}
                          placeholder="Describe the issue or fraud..."
                          style={{ width: '100%', minHeight: 100, border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.75rem', fontSize: 14, marginBottom: 16, background: colors.bgSecondary, color: colors.text }}
                        />
                        <button
                          onClick={() => {
                            if (reportText.trim().length < 10) return alert('Please provide more details.');
                            reportIssue({ text: reportText });
                            setReportText('');
                            setReportSuccess(true);
                            setTimeout(() => { setShowReportModal(false); setReportSuccess(false); }, 1500);
                          }}
                          style={{ background: colors.accent, color: 'white', border: 'none', borderRadius: 6, padding: '0.75rem 1.2rem', fontWeight: 600, fontSize: 15, cursor: 'pointer', width: '100%', boxShadow: '0 2px 8px rgba(16,185,129,0.12)', transition: 'background 0.2s, transform 0.2s', outline: 'none' }}
                          onMouseOver={e => e.currentTarget.style.background='#059669'}
                          onMouseOut={e => e.currentTarget.style.background=colors.accent}
                        >Submit Report</button>
                      </>
                    )}
                    <button onClick={() => setShowReportModal(false)} style={{ marginTop: 16, background: colors.bgSecondary, color: colors.text, border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.5rem 1rem', fontWeight: 600, fontSize: 14, cursor: 'pointer', width: '100%', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background=colors.bg} onMouseOut={e => e.currentTarget.style.background=colors.bgSecondary}>Cancel</button>
                        {/* Animations */}
                        <style>{`
                          @keyframes slideInLeft {
                            from { transform: translateX(-60px); opacity: 0; }
                            to { transform: translateX(0); opacity: 1; }
                          }
                          @keyframes slideInUp {
                            from { transform: translateY(60px); opacity: 0; }
                            to { transform: translateY(0); opacity: 1; }
                          }
                          @keyframes fadeIn {
                            from { opacity: 0; }
                            to { opacity: 1; }
                          }
                        `}</style>
                  </div>
                </div>
              )}
        {orderPlaced && (
          <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: '10px', padding: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#166534', marginBottom: '0.5rem' }}>✅ Order Placed Successfully!</div>
            <p style={{ color: '#166534', fontSize: '14px', margin: '0.5rem 0' }}>Order ID: <strong>{orderPlaced.id}</strong></p>
            <p style={{ color: '#166534', fontSize: '14px', margin: '0.5rem 0' }}>Total: <strong>KES {orderPlaced.total.toLocaleString()}</strong></p>
            <p style={{ color: '#166534', fontSize: '14px', margin: '0' }}>Payment Method: <strong>{paymentMethod.toUpperCase()}</strong></p>
            <button
              onClick={() => setOrderPlaced(null)}
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                background: colors.accent,
                color: 'white',
                border: 'none',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}

        {/* Search and Filter */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '1rem', marginBottom: '2rem' }}>
          <input
            type="text"
            placeholder={lang === 'en' ? 'Search materials...' : 'Tafuta vifaa...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '0.75rem',
              borderRadius: '6px',
              border: `1px solid ${colors.border}`,
              background: colors.bg,
              color: colors.text,
              fontSize: '14px',
            }}
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{
              padding: '0.75rem',
              borderRadius: '6px',
              border: `1px solid ${colors.border}`,
              background: colors.bg,
              color: colors.text,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            <option value="all">{lang === 'en' ? 'All Categories' : 'Aina Zote'}</option>
            <option value="tiles">{lang === 'en' ? 'Tiles' : 'Vigae'}</option>
            <option value="timber">{lang === 'en' ? 'Timber' : 'Mbao'}</option>
            <option value="metal">{lang === 'en' ? 'Metal' : 'Chuma'}</option>
            <option value="cement">{lang === 'en' ? 'Cement' : 'Saruji'}</option>
            <option value="stone">{lang === 'en' ? 'Stone' : 'Mawe'}</option>
          </select>
        </div>

        {/* Materials Grid */}
        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1rem' }}>{lang === 'en' ? 'Available Materials' : 'Vifaa Vinavyopatikana'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {filteredMaterials.map(material => {
            const cartItem = cartItems.find(item => item.id === material.id);
            return (
              <div key={material.id} style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', overflow: 'hidden' }}>
                {/* Image Placeholder */}
                <div style={{ background: colors.bgSecondary, height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
                  {material.category === 'tiles' && '🟡'}
                  {material.category === 'timber' && '🟫'}
                  {material.category === 'metal' && '⚫'}
                  {material.category === 'cement' && '⚪'}
                  {material.category === 'stone' && '🟫'}
                  {material.category === 'other' && '📦'}
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem', marginTop: 0 }}>{material.name}</h3>
                  <p style={{ fontSize: '12px', color: colors.textSecondary, marginBottom: '1rem', margin: 0 }}>
                    {material.quantity} {material.unit} • Grade {material.adminRating}
                  </p>

                  {/* Rating */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem', fontSize: '12px' }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={14} fill={colors.accent} style={{ color: colors.accent }} />
                    ))}
                    <span style={{ color: colors.textSecondary, marginLeft: '0.5rem' }}>4.8</span>
                  </div>

                  {/* Price */}
                  <div style={{ background: colors.bgSecondary, padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.25rem' }}>Price</p>
                    <p style={{ fontSize: '18px', fontWeight: '700', color: colors.accent, margin: '0' }}>KES {material.adminFinalPrice.toLocaleString()}</p>
                    <p style={{ fontSize: '11px', color: colors.textSecondary, margin: '0.25rem 0 0' }}>per {material.unit}</p>
                  </div>

                  {/* Add to Cart */}
                  {!cartItem ? (
                    <button
                      onClick={() => addToCart(material.id)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '6px',
                        background: colors.accent,
                        color: 'white',
                        border: 'none',
                        fontWeight: '600',
                        fontSize: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <Plus size={16} />
                      Add to Cart
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <button
                        onClick={() => updateCartQuantity(material.id, cartItem.quantity - 1)}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          borderRadius: '6px',
                          background: colors.bgSecondary,
                          border: `1px solid ${colors.border}`,
                          color: colors.text,
                          cursor: 'pointer',
                          fontWeight: '600',
                        }}
                      >
                        <Minus size={16} />
                      </button>
                      <span style={{ flex: 1, textAlign: 'center', fontWeight: '600' }}>{cartItem.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(material.id, cartItem.quantity + 1)}
                        style={{
                          flex: 1,
                          padding: '0.75rem',
                          borderRadius: '6px',
                          background: colors.accent,
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '600',
                        }}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredMaterials.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: colors.textSecondary }}>
            <ShoppingCart size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p style={{ fontSize: '16px', fontWeight: '500', marginBottom: '0.5rem' }}>{lang === 'en' ? 'No materials found' : 'Hakuna vifaa vilivyopatikana'}</p>
            <p style={{ fontSize: '13px' }}>{lang === 'en' ? 'Try adjusting your search or filters' : 'Jaribu kubadilisha utafutaji au vichujio'}</p>
          </div>
        )}
        </div>
      </main>

      {/* Shopping Cart Sidebar */}
      {showCart && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 50, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: colors.bg, width: '100%', maxWidth: '450px', height: '100vh', display: 'flex', flexDirection: 'column', boxShadow: '-4px 0 6px rgba(0,0,0,0.1)' }}>
            {/* Cart Header */}
            <div style={{ background: colors.bgSecondary, padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${colors.border}` }}>
              <h2 style={{ fontSize: '16px', fontWeight: '700', margin: '0' }}>{lang === 'en' ? 'Shopping Cart' : 'Kikapu'}</h2>
              <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: colors.text, fontSize: '24px' }}>×</button>
            </div>

            {/* Cart Items */}
            <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', color: colors.textSecondary, padding: '2rem 0' }}>
                  <ShoppingCart size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                  <p style={{ fontSize: '14px' }}>{lang === 'en' ? 'Your cart is empty' : 'Kikapu chako kipo tupu'}</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                  {cartItems.map(item => (
                    <div key={item.id} style={{ background: colors.bgSecondary, padding: '1rem', borderRadius: '8px', border: `1px solid ${colors.border}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: '600', margin: '0' }}>{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.75rem' }}>
                        {item.quantity} × KES {(item.adminFinalPrice || item.uploadedPrice).toLocaleString()}
                      </p>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: colors.accent, margin: '0' }}>
                        KES {((item.adminFinalPrice || item.uploadedPrice) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div style={{ borderTop: `1px solid ${colors.border}`, padding: '1.5rem', background: colors.bgSecondary }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '14px' }}>
                  <span style={{ fontWeight: '600' }}>Total:</span>
                  <span style={{ fontSize: '18px', fontWeight: '700', color: colors.accent }}>KES {cartTotal.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    background: colors.accent,
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    marginBottom: '0.75rem',
                  }}
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setShowCart(false)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    background: colors.bgSecondary,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '1rem' }}>
          <div style={{ background: colors.bg, borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1.5rem' }}>Checkout</h2>

            {/* Order Summary */}
            <div style={{ background: colors.bgSecondary, padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.75rem', fontWeight: '600' }}>Order Summary</p>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '0.5rem' }}>
                  <span>{item.name}</span>
                  <span>KES {((item.adminFinalPrice || item.uploadedPrice) * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: '0.75rem', marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: '700' }}>
                <span>Total</span>
                <span style={{ color: colors.accent }}>KES {cartTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.75rem' }}>Select Payment Method</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  { id: 'mpesa', name: 'M-Pesa', icon: '📱' },
                  { id: 'bank', name: 'Bank Transfer', icon: '🏦' },
                ].map(method => (
                  <label key={method.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: '6px', border: paymentMethod === method.id ? `2px solid ${colors.accent}` : `1px solid ${colors.border}`, background: paymentMethod === method.id ? colors.bgSecondary : 'transparent', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      style={{ cursor: 'pointer' }}
                    />
                    <span style={{ fontSize: '14px' }}>{method.icon} {method.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Info */}
            {paymentMethod === 'mpesa' && (
              <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: '6px', padding: '0.75rem', marginBottom: '1.5rem', fontSize: '12px', color: '#166534' }}>
                📱 Send <strong>KES {cartTotal.toLocaleString()}</strong> to M-Pesa till <strong>254100</strong> for immediate delivery
              </div>
            )}

            {paymentMethod === 'bank' && (
              <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: '6px', padding: '0.75rem', marginBottom: '1.5rem', fontSize: '12px', color: '#166534' }}>
                🏦 Bank details will be provided after order confirmation. Contact support for wire instructions.
              </div>
            )}

            {/* Terms */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '12px', marginBottom: '1.5rem', color: colors.textSecondary }}>
              <input type="checkbox" defaultChecked style={{ cursor: 'pointer' }} />
              I agree to the terms and conditions
            </label>

            {/* Actions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <button
                onClick={() => setShowCheckout(false)}
                style={{
                  padding: '0.75rem',
                  borderRadius: '6px',
                  background: colors.bgSecondary,
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                Back
              </button>
              <button
                onClick={handleCheckout}
                style={{
                  padding: '0.75rem',
                  borderRadius: '6px',
                  background: colors.accent,
                  color: 'white',
                  border: 'none',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                <CreditCard size={16} />
                Complete Order
              </button>
            </div>
          </div>
        </div>
      )}
      {/* AI Chatbot Widget */}
      <ChatbotWidget />
      {/* Material Estimator Widget */}
      <MaterialEstimatorWidget />
      {/* Footer */}
      <footer style={{ background: colors.bgSecondary, borderTop: `1px solid ${colors.border}`, color: colors.textSecondary, textAlign: 'center', padding: '1.2rem 0', fontSize: 15, fontWeight: 500, marginTop: 'auto' }}>
        ReJenga Africa &middot; <span style={{ color: colors.accent }}>Lets reduce reuse and recycle</span>
      </footer>
    </div>
  );
}

// --- Material Estimator Widget ---
function MaterialEstimatorWidget() {
  const [open, setOpen] = React.useState(false);
  const [type, setType] = React.useState('flooring');
  const [inputs, setInputs] = React.useState({});
  const [result, setResult] = React.useState(null);

  // Reset form on type change
  React.useEffect(() => {
    setInputs({});
    setResult(null);
  }, [type]);

  // --- Calculation logic ---
  function handleInput(e) {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  }

  function estimate(e) {
    e.preventDefault();
    let res = '';
    if (type === 'flooring') {
      // Area = length x width, Tiles = area / tile area
      const length = parseFloat(inputs.length);
      const width = parseFloat(inputs.width);
      const tileLength = parseFloat(inputs.tileLength);
      const tileWidth = parseFloat(inputs.tileWidth);
      if ([length, width, tileLength, tileWidth].some(isNaN)) return setResult('Please enter all values.');
      const area = length * width;
      const tileArea = tileLength * tileWidth;
      const tilesNeeded = Math.ceil(area / tileArea * 1.05); // 5% extra for wastage
      res = `Floor area: ${area.toFixed(2)} m²\nTiles needed: ${tilesNeeded} (5% extra included)`;
    } else if (type === 'stones') {
      // Wall volume = length x height x thickness, Stones = volume / stone volume
      const length = parseFloat(inputs.length);
      const height = parseFloat(inputs.height);
      const thickness = parseFloat(inputs.thickness);
      const stoneLength = parseFloat(inputs.stoneLength);
      const stoneHeight = parseFloat(inputs.stoneHeight);
      const stoneWidth = parseFloat(inputs.stoneWidth);
      if ([length, height, thickness, stoneLength, stoneHeight, stoneWidth].some(isNaN)) return setResult('Please enter all values.');
      const wallVolume = length * height * thickness;
      const stoneVolume = stoneLength * stoneHeight * stoneWidth;
      const stonesNeeded = Math.ceil(wallVolume / stoneVolume * 1.05); // 5% extra
      res = `Wall volume: ${wallVolume.toFixed(2)} m³\nStones needed: ${stonesNeeded} (5% extra included)`;
    } else if (type === 'cement') {
      // Concrete: volume = l x w x h, Bags = volume x 7 (for 1:2:4 mix, 50kg bags)
      const length = parseFloat(inputs.length);
      const width = parseFloat(inputs.width);
      const height = parseFloat(inputs.height);
      if ([length, width, height].some(isNaN)) return setResult('Please enter all values.');
      const volume = length * width * height;
      const bags = Math.ceil(volume * 7); // 7 bags per m³ for 1:2:4 mix
      res = `Concrete volume: ${volume.toFixed(2)} m³\nCement bags (50kg, 1:2:4 mix): ${bags}`;
    } else if (type === 'steel') {
      // Slab: area x kg/m² (typical 80kg/m² for mesh)
      const slabLength = parseFloat(inputs.slabLength);
      const slabWidth = parseFloat(inputs.slabWidth);
      if ([slabLength, slabWidth].some(isNaN)) return setResult('Please enter all values.');
      const area = slabLength * slabWidth;
      const steelKg = area * 80; // 80kg/m²
      res = `Slab area: ${area.toFixed(2)} m²\nSteel required: ${steelKg.toLocaleString()} kg (mesh, typical)`;
    }
    setResult(res);
  }

  return (
    <div style={{ position: 'fixed', bottom: 100, right: 24, zIndex: 99 }}>
      {open ? (
        <div style={{ width: 380, background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.18)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'inherit' }}>
          <div style={{ background: '#0ea5e9', color: '#fff', padding: '0.9rem 1.2rem', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 18 }}>
            <span>Material Estimator</span>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 22, cursor: 'pointer' }}>×</button>
          </div>
          <form onSubmit={estimate} style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', gap: 14, position: 'relative' }}>
            <button type="button" onClick={() => setOpen(false)} style={{ position: 'absolute', top: 8, right: 8, background: '#e2e8f0', border: 'none', borderRadius: 6, color: '#0f172a', fontWeight: 700, fontSize: 18, width: 32, height: 32, cursor: 'pointer', zIndex: 2 }} title="Close">×</button>
            <label style={{ fontWeight: 600, marginBottom: 4 }}>Estimator Type:
              <select name="type" value={type} onChange={e => setType(e.target.value)} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 8, padding: '0.6rem', marginTop: 4 }}>
                <option value="flooring">Flooring (Tiles/Wood/Laminate)</option>
                <option value="stones">Stones for Building</option>
                <option value="cement">Cement/Concrete Calculator</option>
                <option value="steel">Steel Usage (Slab/Beams)</option>
              </select>
            </label>

            {type === 'flooring' && <>
              <label>Room Length (m):
                <input name="length" type="number" min="0" step="0.01" value={inputs.length||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Room Width (m):
                <input name="width" type="number" min="0" step="0.01" value={inputs.width||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Tile Length (m):
                <input name="tileLength" type="number" min="0" step="0.01" value={inputs.tileLength||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Tile Width (m):
                <input name="tileWidth" type="number" min="0" step="0.01" value={inputs.tileWidth||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
            </>}

            {type === 'stones' && <>
              <label>Wall Length (m):
                <input name="length" type="number" min="0" step="0.01" value={inputs.length||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Wall Height (m):
                <input name="height" type="number" min="0" step="0.01" value={inputs.height||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Wall Thickness (m):
                <input name="thickness" type="number" min="0" step="0.01" value={inputs.thickness||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Stone Length (m):
                <input name="stoneLength" type="number" min="0" step="0.01" value={inputs.stoneLength||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Stone Height (m):
                <input name="stoneHeight" type="number" min="0" step="0.01" value={inputs.stoneHeight||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Stone Width (m):
                <input name="stoneWidth" type="number" min="0" step="0.01" value={inputs.stoneWidth||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
            </>}

            {type === 'cement' && <>
              <label>Length (m):
                <input name="length" type="number" min="0" step="0.01" value={inputs.length||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Width (m):
                <input name="width" type="number" min="0" step="0.01" value={inputs.width||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Height/Thickness (m):
                <input name="height" type="number" min="0" step="0.01" value={inputs.height||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
            </>}

            {type === 'steel' && <>
              <label>Slab Length (m):
                <input name="slabLength" type="number" min="0" step="0.01" value={inputs.slabLength||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
              <label>Slab Width (m):
                <input name="slabWidth" type="number" min="0" step="0.01" value={inputs.slabWidth||''} onChange={handleInput} style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', marginTop: 4 }} required />
              </label>
            </>}

            <button type="submit" style={{ background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem 1.2rem', fontWeight: 700, cursor: 'pointer', marginTop: 10, fontSize: 16 }}>Estimate</button>
            {result && <pre style={{ marginTop: 14, color: '#0ea5e9', fontWeight: 600, background: '#f1f5f9', borderRadius: 8, padding: 10, whiteSpace: 'pre-line', fontSize: 15 }}>{result}</pre>}
          </form>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} style={{ background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '50%', width: 56, height: 56, fontSize: 28, boxShadow: '0 2px 8px rgba(0,0,0,0.12)', cursor: 'pointer' }} title="Material Estimator">
          📏
        </button>
      )}
    </div>
  );
}

// --- AI Chatbot Widget ---
import { useRef, useState as useStateChatbot } from 'react';
function ChatbotWidget() {
  const [open, setOpen] = useStateChatbot(false);
  const [messages, setMessages] = useStateChatbot([
    { from: 'bot', text: 'Hello! How can I help you today?' }
  ]);
  const [input, setInput] = useStateChatbot('');
  const chatEndRef = useRef(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(msgs => [...msgs, { from: 'user', text: input }]);
    // Simulate bot reply
    setTimeout(() => {
      setMessages(msgs => [...msgs, { from: 'bot', text: "Sorry, I'm just a demo. AI integration coming soon!" }]);
    }, 800);
    setInput('');
  };

  // Scroll to bottom on new message
  React.useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 100 }}>
      {open ? (
        <div style={{ width: 320, background: '#fff', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.18)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ background: '#10b981', color: '#fff', padding: '0.75rem 1rem', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>AI Chatbot</span>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 20, cursor: 'pointer' }}>×</button>
          </div>
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', maxHeight: 260 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: 10, textAlign: msg.from === 'user' ? 'right' : 'left' }}>
                <span style={{ display: 'inline-block', background: msg.from === 'user' ? '#10b981' : '#f1f5f9', color: msg.from === 'user' ? '#fff' : '#0f172a', borderRadius: 8, padding: '0.5rem 0.75rem', fontSize: 13, maxWidth: '80%', wordBreak: 'break-word' }}>{msg.text}</span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div style={{ borderTop: '1px solid #e2e8f0', padding: '0.5rem', background: '#f8fafc' }}>
            <form onSubmit={e => { e.preventDefault(); sendMessage(); }} style={{ display: 'flex', gap: 6 }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message..."
                style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: 6, padding: '0.5rem', fontSize: 13 }}
              />
              <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: 6, padding: '0.5rem 1rem', fontWeight: 600, cursor: 'pointer' }}>Send</button>
            </form>
          </div>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: '50%', width: 56, height: 56, fontSize: 28, boxShadow: '0 2px 8px rgba(0,0,0,0.12)', cursor: 'pointer' }}>
          💬
        </button>
      )}
    </div>
  );
}
