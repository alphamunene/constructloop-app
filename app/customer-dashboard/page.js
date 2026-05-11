'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { LogOut, ShoppingCart, Star, Plus, Minus, X, CreditCard } from 'lucide-react';

export default function CustomerDashboard() {
  const router = useRouter();
  const { currentUser, logout, getMaterials, addToCart, removeFromCart, updateCartQuantity, getCartTotal, cartItems, createOrder } = useStore();
  const [isDark, setIsDark] = useState(false);
  const [materials, setMaterials] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [orderPlaced, setOrderPlaced] = useState(null);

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
    return matchesSearch && matchesCategory;
  });

  const cartTotal = getCartTotal();

  if (!currentUser || currentUser.role !== 'customer') {
    return null;
  }

  return (
    <div style={{ background: isDark ? '#0f172a' : '#f8fafc', minHeight: '100vh', color: colors.text, fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}`, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '28px' }}>🛍️</div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '700', margin: '0' }}>Material Marketplace</h1>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0.25rem 0 0' }}>Buy Quality Construction Materials</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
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
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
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
            placeholder="Search materials..."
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
            <option value="all">All Categories</option>
            <option value="tiles">Tiles</option>
            <option value="timber">Timber</option>
            <option value="metal">Metal</option>
            <option value="cement">Cement</option>
            <option value="stone">Stone</option>
          </select>
        </div>

        {/* Materials Grid */}
        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1rem' }}>Available Materials</h2>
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
            <p style={{ fontSize: '16px', fontWeight: '500', marginBottom: '0.5rem' }}>No materials found</p>
            <p style={{ fontSize: '13px' }}>Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Shopping Cart Sidebar */}
      {showCart && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 50, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ background: colors.bg, width: '100%', maxWidth: '450px', height: '100vh', display: 'flex', flexDirection: 'column', boxShadow: '-4px 0 6px rgba(0,0,0,0.1)' }}>
            {/* Cart Header */}
            <div style={{ background: colors.bgSecondary, padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${colors.border}` }}>
              <h2 style={{ fontSize: '16px', fontWeight: '700', margin: '0' }}>Shopping Cart</h2>
              <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: colors.text, fontSize: '24px' }}>×</button>
            </div>

            {/* Cart Items */}
            <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', color: colors.textSecondary, padding: '2rem 0' }}>
                  <ShoppingCart size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                  <p style={{ fontSize: '14px' }}>Your cart is empty</p>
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
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '12px', marginBottom: '1.5rem', color: colors.textSecondary' }}>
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
    </div>
  );
}
