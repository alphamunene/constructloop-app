
'use client';
import React from 'react';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../../lib/store';
import { LogOut, Upload, TrendingUp, Package } from 'lucide-react';

const translations = {
  en: {
    dashboard: 'Contractor Dashboard',
    manage: 'Upload & Manage Materials',
    logout: 'Logout',
    upload: 'Upload New Material',
    myMaterials: 'My Materials',
    uploadedMaterials: 'Uploaded Materials',
    approved: 'Approved',
    totalRevenue: 'Total Revenue',
    completedSales: 'Completed Sales',
    noMaterials: 'No materials uploaded yet',
    uploadFirst: 'Upload your first material to get started',
    recentSales: 'Recent Sales',
    english: 'English',
    kiswahili: 'Kiswahili',
  },
  sw: {
    dashboard: 'Dashibodi ya Mkandarasi',
    manage: 'Pakia na Dhibiti Vifaa',
    logout: 'Ondoka',
    upload: 'Pakia Kifaa Kipya',
    myMaterials: 'Vifaa Vyangu',
    uploadedMaterials: 'Vifaa Vilivyopakiwa',
    approved: 'Vilivyoidhinishwa',
    totalRevenue: 'Mapato Jumla',
    completedSales: 'Mauzo Yaliyokamilika',
    noMaterials: 'Bado hujapakia vifaa',
    uploadFirst: 'Pakia kifaa chako cha kwanza kuanza',
    recentSales: 'Mauzo ya Hivi Karibuni',
    english: 'English',
    kiswahili: 'Kiswahili',
  }
};

export default function ContractorDashboard() {
  const router = useRouter();
  const currentUser = useStore(state => state.currentUser);
  const logout = useStore(state => state.logout);
  const uploadMaterial = useStore(state => state.uploadMaterial);
  const getContractorMaterials = useStore(state => state.getContractorMaterials);
  const getContractorSales = useStore(state => state.getContractorSales);
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  const [materials, setMaterials] = useState([]);
  const [sales, setSales] = useState([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: 'tonnes',
    uploadedPrice: '',
    category: 'tiles',
    description: '',
  });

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
    if (!currentUser || currentUser.role !== 'contractor') {
      router.push('/');
    } else {
      setMaterials(getContractorMaterials(currentUser.id));
      setSales(getContractorSales(currentUser.id));
    }
  }, [currentUser, router]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity || !formData.uploadedPrice) {
      alert('Please fill all required fields');
      return;
    }
    const newMaterial = uploadMaterial({
      name: formData.name,
      quantity: parseInt(formData.quantity),
      unit: formData.unit,
      uploadedPrice: parseInt(formData.uploadedPrice),
      category: formData.category,
      description: formData.description,
    });
    setMaterials([...materials, newMaterial]);
    setFormData({
      name: '',
      quantity: '',
      unit: 'tonnes',
      uploadedPrice: '',
      category: 'tiles',
      description: '',
    });
    setShowUploadForm(false);
    alert('Material uploaded successfully! Awaiting admin review.');
  };

  if (!currentUser || currentUser.role !== 'contractor') {
    return null;
  }

  const totalRevenue = sales.reduce((sum, order) => sum + order.total, 0);
  const approvedCount = materials.filter(m => m.status === 'approved').length;

  return (
    <div style={{ background: isDark ? '#0f172a' : '#f8fafc', color: colors.text, fontFamily: 'system-ui, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}`, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '28px' }}>🏗️</div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '700', margin: '0' }}>{t.dashboard}</h1>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0.25rem 0 0' }}>{t.manage}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* Language Switcher */}
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ border: `1px solid ${colors.border}`, borderRadius: 6, padding: '0.3rem 0.7rem', background: colors.bgSecondary, color: colors.text, fontWeight: 600, fontSize: 13, marginRight: 8 }}>
            <option value="en">{t.english}</option>
            <option value="sw">{t.kiswahili}</option>
          </select>
          <span style={{ fontSize: '13px', fontWeight: '500' }}>{currentUser.name}</span>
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
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', width: '100%' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>📦 {t.uploadedMaterials}</p>
            <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{materials.length}</p>
          </div>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>✅ {t.approved}</p>
            <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{approvedCount}</p>
          </div>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>💰 {t.totalRevenue}</p>
            <p style={{ fontSize: '24px', fontWeight: '700', color: colors.accent, margin: '0' }}>KES {totalRevenue.toLocaleString()}</p>
          </div>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>📊 {t.completedSales}</p>
            <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{sales.length}</p>
          </div>
        </div>

        {/* Upload Button */}
        <button
          onClick={() => setShowUploadForm(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: colors.accent,
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            marginBottom: '2rem',
          }}
        >
          <Upload size={18} />
          {t.upload}
        </button>

        {/* Materials Section */}
        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1rem' }}>{t.myMaterials}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {materials.map(material => (
            <div key={material.id} style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem', position: 'relative' }}>
              {/* Status Badge */}
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '11px', fontWeight: '600', padding: '0.35rem 0.65rem', borderRadius: '6px', background: material.status === 'approved' ? '#dcfce7' : material.status === 'pending' ? '#fef3c7' : '#fee2e2', color: material.status === 'approved' ? '#166534' : material.status === 'pending' ? '#92400e' : '#991b1b' }}>
                {material.status.toUpperCase()}
              </div>

              <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '0.5rem', paddingRight: '1rem' }}>{material.name}</h3>
              <p style={{ fontSize: '12px', color: colors.textSecondary, marginBottom: '1rem' }}>
                {material.quantity} {material.unit}
              </p>

              {/* Prices */}
              <div style={{ background: colors.bgSecondary, padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '0.5rem' }}>
                  <span style={{ color: colors.textSecondary }}>Your Price:</span>
                  <span style={{ fontWeight: '600' }}>KES {material.uploadedPrice.toLocaleString()}</span>
                </div>
                {material.adminFinalPrice && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span style={{ color: colors.textSecondary }}>Admin Price:</span>
                    <span style={{ fontWeight: '600', color: material.adminFinalPrice > material.uploadedPrice ? '#22c55e' : '#ef4444' }}>
                      KES {material.adminFinalPrice.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              {/* Grade Display */}
              {material.adminRating && (
                <div style={{ fontSize: '13px', marginBottom: '1rem', padding: '0.75rem', background: colors.bgSecondary, borderRadius: '6px', textAlign: 'center' }}>
                  <span style={{ fontWeight: '600', color: colors.accent }}>Grade: {material.adminRating}</span>
                </div>
              )}

              {/* Status Message */}
              {material.status === 'pending' && (
                <p style={{ fontSize: '12px', color: colors.textSecondary, marginTop: '1rem', padding: '0.75rem', background: '#fef3c7', color: '#92400e', borderRadius: '6px', margin: '0' }}>
                  ⏳ Waiting for admin review
                </p>
              )}
              {material.status === 'approved' && (
                <p style={{ fontSize: '12px', color: '#166534', marginTop: '1rem', padding: '0.75rem', background: '#dcfce7', borderRadius: '6px', margin: '0' }}>
                  ✅ Listed for sale - Customers can buy
                </p>
              )}
            </div>
          ))}
        </div>

        {materials.length === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: colors.textSecondary }}>
            <Package size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p style={{ fontSize: '16px', fontWeight: '500', marginBottom: '0.5rem' }}>{t.noMaterials}</p>
            <p style={{ fontSize: '13px' }}>{t.uploadFirst}</p>
          </div>
        )}

        {/* Recent Sales */}
        {sales.length > 0 && (
          <>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1rem' }}>{t.recentSales}</h2>
            <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: colors.bgSecondary, borderBottom: `1px solid ${colors.border}` }}>
                    <th style={{ padding: '1rem', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: colors.textSecondary }}>Order ID</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: colors.textSecondary }}>Amount</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: colors.textSecondary }}>Items Sold</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: colors.textSecondary }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map(order => (
                    <tr key={order.id} style={{ borderBottom: `1px solid ${colors.border}` }}>
                      <td style={{ padding: '1rem', fontSize: '13px', color: colors.accent, fontWeight: '600' }}>{order.id}</td>
                      <td style={{ padding: '1rem', fontSize: '13px', fontWeight: '600' }}>KES {order.total.toLocaleString()}</td>
                      <td style={{ padding: '1rem', fontSize: '13px' }}>{order.items.length}</td>
                      <td style={{ padding: '1rem', fontSize: '13px', color: colors.textSecondary }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        </div>
      </main>

      {/* Upload Modal */}
      {showUploadForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '1rem' }}>
          <div style={{ background: colors.bg, borderRadius: '12px', padding: '2rem', maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1.5rem' }}>Upload Material for Sale</h2>

            <form onSubmit={handleUpload}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.5rem' }}>Material Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Ceramic Tiles Grade A"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: `1px solid ${colors.border}`,
                    background: colors.bgSecondary,
                    color: colors.text,
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.5rem' }}>Quantity *</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="100"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '6px',
                      border: `1px solid ${colors.border}`,
                      background: colors.bgSecondary,
                      color: colors.text,
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.5rem' }}>Unit</label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '6px',
                      border: `1px solid ${colors.border}`,
                      background: colors.bgSecondary,
                      color: colors.text,
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <option>tonnes</option>
                    <option>m²</option>
                    <option>bags</option>
                    <option>pieces</option>
                    <option>meters</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.5rem' }}>Your Suggested Price (KES per unit) *</label>
                <input
                  type="number"
                  value={formData.uploadedPrice}
                  onChange={(e) => setFormData({ ...formData, uploadedPrice: e.target.value })}
                  placeholder="5000"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: `1px solid ${colors.border}`,
                    background: colors.bgSecondary,
                    color: colors.text,
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                />
                <p style={{ fontSize: '11px', color: colors.textSecondary, margin: '0.5rem 0 0' }}>Admin will review and may adjust this price</p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.5rem' }}>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: `1px solid ${colors.border}`,
                    background: colors.bgSecondary,
                    color: colors.text,
                    fontSize: '14px',
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="tiles">Tiles</option>
                  <option value="timber">Timber</option>
                  <option value="metal">Metal</option>
                  <option value="cement">Cement</option>
                  <option value="stone">Stone</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.5rem' }}>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the condition and details of the material..."
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: `1px solid ${colors.border}`,
                    background: colors.bgSecondary,
                    color: colors.text,
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    minHeight: '100px',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem',
                    borderRadius: '6px',
                    background: colors.accent,
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  Upload Material
                </button>
                <button
                  type="button"
                  onClick={() => setShowUploadForm(false)}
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
                  Cancel
                </button>
              </div>
            </form>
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

// --- AI Chatbot Widget ---
function ChatbotWidget() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState([
    { from: 'bot', text: 'Hello! How can I help you today?' }
  ]);
  const [input, setInput] = React.useState('');
  const chatEndRef = React.useRef(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(msgs => [...msgs, { from: 'user', text: input }]);
    setTimeout(() => {
      setMessages(msgs => [...msgs, { from: 'bot', text: "Sorry, I'm just a demo. AI integration coming soon!" }]);
    }, 800);
    setInput('');
  };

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
}
