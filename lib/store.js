import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Mock database
const mockDatabase = {
  issues: [],
  users: [
    { id: 'admin1', email: 'admin@constructloop.ke', password: 'admin123', role: 'admin', name: 'Admin User' },
    { id: 'contractor1', email: 'contractor@example.com', password: 'pass123', role: 'contractor', name: 'John Contractor' },
    { id: 'contractor2', email: 'builder@example.com', password: 'pass123', role: 'contractor', name: 'Jane Builder' },
    { id: 'customer1', email: 'customer@example.com', password: 'pass123', role: 'customer', name: 'Mike Customer' },
  ],
  materials: [
    {
      id: 'mat1',
      contractorId: 'contractor1',
      name: 'Ceramic Tiles Grade A',
      quantity: 2400,
      unit: 'm²',
      uploadedPrice: 6500,
      images: ['tile1.jpg'],
      status: 'pending',
      adminRating: null,
      adminFinalPrice: null,
      description: 'High quality ceramic tiles from recent renovation',
      uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      category: 'tiles'
    },
    {
      id: 'mat2',
      contractorId: 'contractor1',
      name: 'Timber Offcuts Mixed',
      quantity: 18,
      unit: 'tonnes',
      uploadedPrice: 9500,
      images: ['timber1.jpg'],
      status: 'approved',
      adminRating: 'A',
      adminFinalPrice: 12000,
      description: 'Assorted timber from building demolition',
      uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      category: 'timber'
    },
    {
      id: 'mat3',
      contractorId: 'contractor2',
      name: 'Steel & Metal Scraps',
      quantity: 6.5,
      unit: 'tonnes',
      uploadedPrice: 22000,
      images: ['metal1.jpg'],
      status: 'approved',
      adminRating: 'B',
      adminFinalPrice: 25000,
      description: 'Steel bars and scrap metals from construction site',
      uploadedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      category: 'metal'
    },
    {
      id: 'mat4',
      contractorId: 'contractor2',
      name: 'Cement Bags 40kg',
      quantity: 450,
      unit: 'bags',
      uploadedPrice: 280,
      images: ['cement1.jpg'],
      status: 'pending',
      adminRating: null,
      adminFinalPrice: null,
      description: 'Unopened cement bags from cancelled project',
      uploadedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      category: 'cement'
    },
  ],
  orders: [],
};

export const useStore = create(
  persist(
    (set, get) => ({
      // Auth state
      currentUser: null,
      isAuthenticated: false,

      // Login function
      login: (email, password) => {
        const user = mockDatabase.users.find(
          u => u.email === email && u.password === password
        );
        if (user) {
          const { password, ...userWithoutPassword } = user;
          set({ currentUser: userWithoutPassword, isAuthenticated: true });
          return { success: true, user: userWithoutPassword };
        }
        return { success: false, error: 'Invalid credentials' };
      },

      // Logout function
      logout: () => {
        set({ currentUser: null, isAuthenticated: false, cartItems: [] });
      },

      // Get all materials
      getMaterials: () => mockDatabase.materials,

      // Get materials by status (for admin)
      getMaterialsByStatus: (status) => {
        return mockDatabase.materials.filter(m => m.status === status);
      },

      // Get contractor's materials
      getContractorMaterials: (contractorId) => {
        return mockDatabase.materials.filter(m => m.contractorId === contractorId);
      },

      // Contractor uploads material
      uploadMaterial: (material) => {
        const newMaterial = {
          id: 'mat' + Date.now(),
          contractorId: get().currentUser.id,
          status: 'pending',
          adminRating: null,
          adminFinalPrice: null,
          uploadedAt: new Date(),
          images: [`image_${Date.now()}.jpg`],
          ...material,
        };
        mockDatabase.materials.push(newMaterial);
        return newMaterial;
      },

      // Admin rates and approves material
      rateMaterial: (materialId, rating, finalPrice, approved = true) => {
        const material = mockDatabase.materials.find(m => m.id === materialId);
        if (material) {
          material.adminRating = rating;
          material.adminFinalPrice = finalPrice;
          material.status = approved ? 'approved' : 'rejected';
        }
        return material;
      },

      // Shopping cart
      cartItems: [],
      addToCart: (materialId) => {
        const material = mockDatabase.materials.find(m => m.id === materialId);
        if (material && material.status === 'approved') {
          const existing = get().cartItems.find(item => item.id === materialId);
          if (existing) {
            existing.quantity += 1;
          } else {
            set({
              cartItems: [
                ...get().cartItems,
                { ...material, quantity: 1, cartItemId: materialId }
              ]
            });
          }
        }
      },

      removeFromCart: (materialId) => {
        set({
          cartItems: get().cartItems.filter(item => item.id !== materialId)
        });
      },

      updateCartQuantity: (materialId, quantity) => {
        const item = get().cartItems.find(item => item.id === materialId);
        if (item && quantity > 0) {
          item.quantity = quantity;
        }
      },

      getCartTotal: () => {
        return get().cartItems.reduce((total, item) => {
          const price = item.adminFinalPrice || item.uploadedPrice;
          return total + (price * item.quantity);
        }, 0);
      },

      // Create order
      createOrder: (paymentMethod) => {
        const items = get().cartItems;
        if (items.length === 0) return null;

        const order = {
          id: 'order' + Date.now(),
          customerId: get().currentUser.id,
          items: items.map(item => ({
            materialId: item.id,
            quantity: item.quantity,
            price: item.adminFinalPrice || item.uploadedPrice,
            contractorId: item.contractorId,
          })),
          total: get().getCartTotal(),
          paymentMethod,
          status: 'completed',
          createdAt: new Date(),
        };

        mockDatabase.orders.push(order);
        set({ cartItems: [] });
        return order;
      },

      // Get customer orders
      getCustomerOrders: (customerId) => {
        return mockDatabase.orders.filter(o => o.customerId === customerId);
      },

      // Get contractor sales
      getContractorSales: (contractorId) => {
        return mockDatabase.orders.filter(order =>
          order.items.some(item => mockDatabase.materials.find(m => m.id === item.materialId && m.contractorId === contractorId))
        );
      },

      // Stats
      getStats: () => {
        return {
          totalMaterials: mockDatabase.materials.length,
          pendingMaterials: mockDatabase.materials.filter(m => m.status === 'pending').length,
          approvedMaterials: mockDatabase.materials.filter(m => m.status === 'approved').length,
          totalOrders: mockDatabase.orders.length,
          totalRevenue: mockDatabase.orders.reduce((sum, order) => sum + order.total, 0),
          activeMaterials: mockDatabase.materials.filter(m => m.status === 'approved').length,
        };
      },

      // Admin/management functions
      getUsersByRole: (role) => mockDatabase.users.filter(u => u.role === role),
      getIssues: () => mockDatabase.issues,
      setUserSuspended: (userId, suspended) => {
        const user = mockDatabase.users.find(u => u.id === userId);
        if (user) user.suspended = suspended;
      },
      reportIssue: (issue) => {
        const newIssue = {
          id: 'issue' + Date.now(),
          userId: get().currentUser?.id,
          userName: get().currentUser?.name,
          userRole: get().currentUser?.role,
          ...issue,
          createdAt: new Date(),
        };
        mockDatabase.issues.push(newIssue);
        return newIssue;
      },
    }),
    {
      name: 'constructloop-store',
      partialize: (state) => ({ currentUser: state.currentUser, isAuthenticated: state.isAuthenticated, cartItems: state.cartItems }),
    }
  )
);
