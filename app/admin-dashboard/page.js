'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../../lib/store';
import { LogOut, CheckCircle, XCircle, Eye, Ban, Undo2 } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const currentUser = useStore(state => state.currentUser);
  const logout = useStore(state => state.logout);
  const getMaterialsByStatus = useStore(state => state.getMaterialsByStatus);
  const rateMaterial = useStore(state => state.rateMaterial);
  const getStats = useStore(state => state.getStats);
  const getUsersByRole = useStore(state => state.getUsersByRole);
  const setUserSuspended = useStore(state => state.setUserSuspended);
  const getIssues = useStore(state => state.getIssues);
  const [isDark, setIsDark] = useState(false);
  const [pendingMaterials, setPendingMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [adminRating, setAdminRating] = useState('A');
  const [adminPrice, setAdminPrice] = useState('');
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');
  const [userTab, setUserTab] = useState('customers');
  const [refresh, setRefresh] = useState(false);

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
  }, [currentUser, router, refresh]);

  // User management state
  const [customers, setCustomers] = useState([]);
  const [contractors, setContractors] = useState([]);
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const getUsersByRole = useStore.getState().getUsersByRole;
    const getIssues = useStore.getState().getIssues;
    setCustomers(getUsersByRole('customer'));
    setContractors(getUsersByRole('contractor'));
    setIssues(getIssues());
  }, [refresh]);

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
    <div style={{ background: isDark ? '#0f172a' : '#f8fafc', color: colors.text, fontFamily: 'system-ui, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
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
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', width: '100%' }}>
        {/* Stats */}
                {/* User Management & Issues */}
                <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: 320, boxShadow: '0 2px 16px 0 rgba(16,24,40,0.06)', borderRadius: 12, background: colors.bgSecondary, animation: 'slideInLeft 0.7s cubic-bezier(.4,0,.2,1)' }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Users</h2>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                      <button onClick={() => setUserTab('customers')} style={{ padding: '0.5rem 1rem', borderRadius: 6, border: 'none', background: userTab === 'customers' ? colors.accent : colors.bgSecondary, color: userTab === 'customers' ? 'white' : colors.text, fontWeight: 600, cursor: 'pointer' }}>Customers</button>
                      <button onClick={() => setUserTab('contractors')} style={{ padding: '0.5rem 1rem', borderRadius: 6, border: 'none', background: userTab === 'contractors' ? colors.accent : colors.bgSecondary, color: userTab === 'contractors' ? 'white' : colors.text, fontWeight: 600, cursor: 'pointer' }}>Contractors</button>
                    </div>
                    <div style={{ maxHeight: 220, overflowY: 'auto', border: `1px solid ${colors.border}`, borderRadius: 8, background: 'transparent' }}>
                      {(userTab === 'customers' ? customers : contractors).map(user => (
                        <div key={user.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', borderBottom: `1px solid ${colors.border}` }}>
                          <div>
                            <div style={{ fontWeight: 600 }}>{user.name}</div>
                            <div style={{ fontSize: 13, color: colors.textSecondary }}>{user.email}</div>
                          </div>
                          <div>
                            {user.suspended ? (
                              <button onClick={() => { setUserSuspended(user.id, false); setRefresh(r => !r); }} style={{ background: colors.accent, color: 'white', border: 'none', borderRadius: 6, padding: '0.4rem 0.8rem', fontWeight: 600, cursor: 'pointer', marginRight: 6, boxShadow: '0 2px 8px rgba(16,185,129,0.12)', transition: 'background 0.2s, transform 0.2s', outline: 'none' }} onMouseOver={e => e.currentTarget.style.background='#059669'} onMouseOut={e => e.currentTarget.style.background=colors.accent} title="Unsuspend"><Undo2 size={16} /> Unsuspend</button>
                            ) : (
                              <button onClick={() => { setUserSuspended(user.id, true); setRefresh(r => !r); }} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: 6, padding: '0.4rem 0.8rem', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(239,68,68,0.12)', transition: 'background 0.2s, transform 0.2s', outline: 'none' }} onMouseOver={e => e.currentTarget.style.background='#dc2626'} onMouseOut={e => e.currentTarget.style.background='#ef4444'} title="Suspend"><Ban size={16} /> Suspend</button>
                            )}
                          </div>
                        </div>
                      ))}
                      {(userTab === 'customers' ? customers : contractors).length === 0 && <div style={{ padding: '1rem', color: colors.textSecondary }}>No users found.</div>}
                    </div>
                  </div>
                  <div style={{ flex: 1, minWidth: 320, boxShadow: '0 2px 16px 0 rgba(16,24,40,0.06)', borderRadius: 12, background: colors.bgSecondary, animation: 'slideInRight 0.7s cubic-bezier(.4,0,.2,1)' }}>
                    <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Reported Issues</h2>
                    <div style={{ maxHeight: 220, overflowY: 'auto', border: `1px solid ${colors.border}`, borderRadius: 8, background: 'transparent' }}>
                            {/* Animations */}
                            <style>{`
                              @keyframes slideInLeft {
                                from { transform: translateX(-60px); opacity: 0; }
                                to { transform: translateX(0); opacity: 1; }
                              }
                              @keyframes slideInRight {
                                from { transform: translateX(60px); opacity: 0; }
                                to { transform: translateX(0); opacity: 1; }
                              }
                            `}</style>
                      {issues.length === 0 && <div style={{ padding: '1rem', color: colors.textSecondary }}>No issues reported.</div>}
                      {issues.map(issue => (
                        <div key={issue.id} style={{ borderBottom: `1px solid ${colors.border}`, padding: '0.75rem 1rem' }}>
                          <div style={{ fontWeight: 600, marginBottom: 4 }}>{issue.userName} ({issue.userRole})</div>
                          <div style={{ fontSize: 13, color: colors.textSecondary, marginBottom: 4 }}>{new Date(issue.createdAt).toLocaleString()}</div>
                          <div style={{ fontSize: 14 }}>{issue.text}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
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
      </main>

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
      {/* Footer */}
      <footer style={{ background: colors.bgSecondary, borderTop: `1px solid ${colors.border}`, color: colors.textSecondary, textAlign: 'center', padding: '1.2rem 0', fontSize: 15, fontWeight: 500, marginTop: 'auto' }}>
        ReJenga Africa &middot; <span style={{ color: colors.accent }}>Lets reduce reuse and recycle</span>
      </footer>
    </div>
  );
}
