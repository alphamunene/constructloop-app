'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { LogOut, Upload, TrendingUp, Package } from 'lucide-react';

export default function ContractorDashboard() {
  const router = useRouter();
  const { currentUser, logout, uploadMaterial, getContractorMaterials, getContractorSales } = useStore();
  const [isDark, setIsDark] = useState(false);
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
    <div style={{ background: isDark ? '#0f172a' : '#f8fafc', minHeight: '100vh', color: colors.text, fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}`, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '28px' }}>🏗️</div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '700', margin: '0' }}>Contractor Dashboard</h1>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0.25rem 0 0' }}>Upload & Manage Materials</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', fontWeight: '500' }}>{currentUser.name}</span>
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
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>📦 Uploaded Materials</p>
            <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{materials.length}</p>
          </div>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>✅ Approved</p>
            <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{approvedCount}</p>
          </div>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>💰 Total Revenue</p>
            <p style={{ fontSize: '24px', fontWeight: '700', color: colors.accent, margin: '0' }}>KES {totalRevenue.toLocaleString()}</p>
          </div>
          <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>📊 Completed Sales</p>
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
          Upload New Material
        </button>

        {/* Materials Section */}
        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1rem' }}>My Materials</h2>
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
            <p style={{ fontSize: '16px', fontWeight: '500', marginBottom: '0.5rem' }}>No materials uploaded yet</p>
            <p style={{ fontSize: '13px' }}>Upload your first material to get started</p>
          </div>
        )}

        {/* Recent Sales */}
        {sales.length > 0 && (
          <>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1rem' }}>Recent Sales</h2>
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
    </div>
  );
}
