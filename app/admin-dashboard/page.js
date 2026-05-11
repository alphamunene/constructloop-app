'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { LogOut, CheckCircle, XCircle, Eye } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const { currentUser, logout, getMaterialsByStatus, rateMaterial, getStats } = useStore();
  const [isDark, setIsDark] = useState(false);
  const [pendingMaterials, setPendingMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [adminRating, setAdminRating] = useState('A');
  const [adminPrice, setAdminPrice] = useState('');
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');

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
    if (!currentUser || currentUser.role !== 'admin') {
      router.push('/');
    } else {
      setPendingMaterials(getMaterialsByStatus('pending'));
      setStats(getStats());
    }
  }, [currentUser, router]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleRateMaterial = (materialId, approve) => {
    if (!adminPrice || !adminRating) {
      alert('Please enter both rating and final price');
      return;
    }
    rateMaterial(materialId, adminRating, parseInt(adminPrice), approve);
    setSelectedMaterial(null);
    setAdminPrice('');
    setAdminRating('A');
    setPendingMaterials(getMaterialsByStatus('pending'));
    setStats(getStats());
  };

  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  const displayMaterials = activeTab === 'pending'
    ? getMaterialsByStatus('pending')
    : activeTab === 'approved'
    ? getMaterialsByStatus('approved')
    : getMaterialsByStatus('rejected');

  return (
    <div style={{ background: isDark ? '#0f172a' : '#f8fafc', minHeight: '100vh', color: colors.text, fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ background: colors.bg, borderBottom: `1px solid ${colors.border}`, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '28px' }}>🌿</div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '700', margin: '0' }}>Admin Dashboard</h1>
            <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0.25rem 0 0' }}>Review & Rate Materials</p>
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
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>⏳ Pending Review</p>
              <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{stats.pendingMaterials}</p>
            </div>
            <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>✅ Approved</p>
              <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{stats.approvedMaterials}</p>
            </div>
            <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>📦 Total Materials</p>
              <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{stats.totalMaterials}</p>
            </div>
            <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem' }}>
              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>📊 Orders Completed</p>
              <p style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>{stats.totalOrders}</p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: `1px solid ${colors.border}` }}>
          {['pending', 'approved', 'rejected'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '0.75rem 1.5rem',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab ? `2px solid ${colors.accent}` : '2px solid transparent',
                color: activeTab === tab ? colors.accent : colors.textSecondary,
                fontWeight: activeTab === tab ? '600' : '500',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} ({displayMaterials.length})
            </button>
          ))}
        </div>

        {/* Materials Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {displayMaterials.map(material => (
            <div key={material.id} style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '10px', padding: '1.5rem', position: 'relative' }}>
              {/* Status Badge */}
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '12px', fontWeight: '600', padding: '0.4rem 0.75rem', borderRadius: '6px', background: material.status === 'approved' ? '#dcfce7' : material.status === 'pending' ? '#fef3c7' : '#fee2e2', color: material.status === 'approved' ? '#166534' : material.status === 'pending' ? '#92400e' : '#991b1b' }}>
                {material.status.toUpperCase()}
              </div>

              {/* Material Info */}
              <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '0.5rem', paddingRight: '1rem' }}>{material.name}</h3>
              <p style={{ fontSize: '12px', color: colors.textSecondary, marginBottom: '1rem' }}>
                {material.quantity} {material.unit}
              </p>

              {/* Pricing */}
              <div style={{ background: colors.bgSecondary, padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '0.5rem' }}>
                  <span style={{ color: colors.textSecondary }}>Contractor Price:</span>
                  <span style={{ fontWeight: '600' }}>KES {material.uploadedPrice.toLocaleString()}</span>
                </div>
                {material.adminFinalPrice && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span style={{ color: colors.textSecondary }}>Final Price:</span>
                    <span style={{ fontWeight: '600', color: colors.accent }}>KES {material.adminFinalPrice.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Rating Display */}
              {material.adminRating && (
                <div style={{ fontSize: '13px', marginBottom: '1rem', padding: '0.75rem', background: colors.bgSecondary, borderRadius: '6px', textAlign: 'center' }}>
                  <span style={{ fontWeight: '600', color: colors.accent }}>Grade: {material.adminRating}</span>
                </div>
              )}

              {/* Actions */}
              <button
                onClick={() => setSelectedMaterial(material)}
                style={{
                  width: '100%',
                  padding: '0.6rem',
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
                <Eye size={16} />
                {material.status === 'pending' ? 'Review & Rate' : 'View Details'}
              </button>
            </div>
          ))}
        </div>

        {displayMaterials.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 2rem', color: colors.textSecondary }}>
            <p style={{ fontSize: '16px', fontWeight: '500', marginBottom: '0.5rem' }}>No materials in this category</p>
            <p style={{ fontSize: '13px' }}>Materials will appear here when contractors upload them</p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {selectedMaterial && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '1rem' }}>
          <div style={{ background: colors.bg, borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '1.5rem' }}>
              {selectedMaterial.status === 'pending' ? 'Review Material' : 'Material Details'}
            </h2>

            <div style={{ marginBottom: '1.5rem', padding: '1rem', background: colors.bgSecondary, borderRadius: '8px' }}>
              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>Material Name</p>
              <p style={{ fontSize: '15px', fontWeight: '600', margin: '0', marginBottom: '1rem' }}>{selectedMaterial.name}</p>

              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>Quantity</p>
              <p style={{ fontSize: '14px', fontWeight: '600', margin: '0', marginBottom: '1rem' }}>
                {selectedMaterial.quantity} {selectedMaterial.unit}
              </p>

              <p style={{ fontSize: '12px', color: colors.textSecondary, margin: '0 0 0.5rem' }}>Contractor Suggested Price</p>
              <p style={{ fontSize: '16px', fontWeight: '700', color: colors.accent, margin: '0' }}>
                KES {selectedMaterial.uploadedPrice.toLocaleString()}
              </p>
            </div>

            {selectedMaterial.status === 'pending' && (
              <>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.75rem' }}>Quality Rating</label>
                  <select
                    value={adminRating}
                    onChange={(e) => setAdminRating(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '6px',
                      border: `1px solid ${colors.border}`,
                      background: colors.bgSecondary,
                      color: colors.text,
                      fontSize: '14px',
                    }}
                  >
                    <option value="A">Grade A - Excellent</option>
                    <option value="B">Grade B - Good</option>
                    <option value="C">Grade C - Fair</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '0.75rem' }}>Final Price (KES)</label>
                  <input
                    type="number"
                    value={adminPrice}
                    onChange={(e) => setAdminPrice(e.target.value)}
                    placeholder="Enter final price per unit"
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <button
                    onClick={() => handleRateMaterial(selectedMaterial.id, true)}
                    style={{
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
                    <CheckCircle size={16} />
                    Approve
                  </button>
                  <button
                    onClick={() => handleRateMaterial(selectedMaterial.id, false)}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '6px',
                      background: '#ef4444',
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
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </>
            )}

            <button
              onClick={() => setSelectedMaterial(null)}
              style={{
                width: '100%',
                padding: '0.75rem',
                marginTop: '1rem',
                borderRadius: '6px',
                background: colors.bgSecondary,
                border: `1px solid ${colors.border}`,
                color: colors.text,
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
