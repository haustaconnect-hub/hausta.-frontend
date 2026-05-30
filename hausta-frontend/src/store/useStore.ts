import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockProperties, mockStudents, mockGroups, mockConversations } from '@/data/mockData';

// Demo users for login
const demoUsers = [
  { email: 'student@test.ac.uk', password: 'test123', user: { id: 'demo-student-1', email: 'student@test.ac.uk', firstName: 'Demo', lastName: 'Student', role: 'student' as const, isVerified: true, university: 'University of Manchester', budgetMin: 400, budgetMax: 700, preferredLocation: 'Fallowfield', bio: 'Demo student user for testing' } },
  { email: 'landlord@test.com', password: 'test123', user: { id: 'demo-landlord-1', email: 'landlord@test.com', firstName: 'Demo', lastName: 'Landlord', role: 'landlord' as const, isVerified: true, companyName: 'Demo Properties', phone: '+44 123 456 7890', bio: 'Demo landlord user for testing' } },
];

// Simplified types for standalone mode
type User = any;
type Property = any;
type Housemate = any;
type Group = any;
type Application = any;
type Conversation = any;
type Message = any;

interface AppState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  properties: Property[];
  myProperties: Property[];
  housemates: Housemate[];
  savedProperties: string[];
  likedProperties: string[];
  mutualMatches: { properties: string[]; housemates: string[] };
  groups: Group[];
  applications: Application[];
  conversations: Conversation[];
  messages: Message[];
  activeConversation: string | null;
  unreadCount: number;
  activeTab: 'properties' | 'housemates';
  currentCardIndex: number;
  step: number;
  studentType: string;
  budgetMin: number;
  budgetMax: number;
  moveInDate: string;
  moveOutDate: string;
  quizAnswers: Record<string, string>;
  stats: { totalProperties: number; pendingApplications: number; monthlyRevenue: number; occupancyRate: number };

  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  updateProfile: (_data: any) => Promise<void>;
  updateUser: (data: any) => void;
  fetchProperties: (_params?: any) => Promise<void>;
  fetchMyProperties: () => Promise<void>;
  createProperty: (data: any) => Promise<any>;
  updateProperty: (id: string, data: any) => Promise<any>;
  deleteProperty: (id: string) => Promise<void>;
  fetchHousemates: (_params?: any) => Promise<void>;
  likeProperty: (propertyId: string) => Promise<void>;
  likeHousemate: (_userId: string) => Promise<void>;
  saveProperty: (propertyId: string) => void;
  skipProperty: (_propertyId: string) => Promise<void>;
  skipHousemate: (_userId: string) => Promise<void>;
  fetchSaved: () => Promise<void>;
  fetchMutualMatches: () => Promise<void>;
  fetchGroups: () => Promise<void>;
  createGroup: (name: string) => Promise<any>;
  leaveGroup: (groupId: string) => Promise<void>;
  voteOnProperty: (_groupId: string, _propertyId: string, _vote: string) => Promise<void>;
  shareProperty: (_groupId: string, _propertyId: string) => Promise<void>;
  addMember: (groupId: string, userId: string) => Promise<void>;
  fetchApplications: () => Promise<void>;
  fetchLandlordApplications: () => Promise<void>;
  submitApplication: (_data: any) => Promise<any>;
  fetchConversations: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  sendMessage: (conversationId: string, content: string) => Promise<void>;
  setActiveConversation: (id: string | null) => void;
  setActiveTab: (tab: 'properties' | 'housemates') => void;
  setCurrentCardIndex: (index: number) => void;
  clearError: () => void;
  setStep: (step: number) => void;
  setStudentType: (type: string) => void;
  setBudget: (min: number, max: number) => void;
  setMoveInDate: (date: string) => void;
  setMoveOutDate: (date: string) => void;
  setQuizAnswer: (key: string, value: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      properties: [],
      myProperties: [],
      housemates: [],
      savedProperties: [],
      likedProperties: [],
      mutualMatches: { properties: [], housemates: [] },
      groups: [],
      applications: [],
      conversations: [],
      messages: [],
      activeConversation: null,
      unreadCount: 0,
      activeTab: 'properties',
      currentCardIndex: 0,
      step: 1,
      studentType: 'full',
      budgetMin: 400,
      budgetMax: 800,
      moveInDate: '',
      moveOutDate: '',
      quizAnswers: {},
      stats: { totalProperties: 0, pendingApplications: 0, monthlyRevenue: 0, occupancyRate: 0 },

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        await new Promise(resolve => setTimeout(resolve, 800));
        const demoUser = demoUsers.find(u => u.email === email && u.password === password);
        if (!demoUser) {
          set({ error: 'Invalid email or password', isLoading: false });
          throw new Error('Invalid credentials');
        }
        const token = 'demo-token-' + Date.now();
        localStorage.setItem('hausta_token', token);
        set({ user: demoUser.user, token, isAuthenticated: true, isLoading: false });
      },

      register: async (data: any) => {
        set({ isLoading: true, error: null });
        await new Promise(resolve => setTimeout(resolve, 1000));
        const newUser = {
          id: 'user-' + Date.now(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role || 'student',
          isVerified: false,
          studentType: data.studentType,
          university: data.university,
          companyName: data.companyName,
        };
        const token = 'demo-token-' + Date.now();
        localStorage.setItem('hausta_token', token);
        set({ user: newUser, token, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        localStorage.removeItem('hausta_token');
        localStorage.removeItem('hausta_user');
        set({ user: null, token: null, isAuthenticated: false, properties: [], myProperties: [], housemates: [], savedProperties: [], likedProperties: [], mutualMatches: { properties: [], housemates: [] }, groups: [], applications: [], conversations: [], messages: [] });
      },

      fetchUser: async () => {
        const { user } = get();
        if (!user) get().logout();
      },

      updateProfile: async (_data: any) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        set({ isLoading: false });
      },

      updateUser: (data: any) => {
        set({ user: { ...get().user, ...data } });
      },

      fetchProperties: async (_params?: any) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 300));
        set({ properties: mockProperties, isLoading: false });
      },

      fetchMyProperties: async () => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 300));
        const myProps = mockProperties.slice(0, 3);
        set({ myProperties: myProps, stats: { ...get().stats, totalProperties: myProps.length }, isLoading: false });
      },

      createProperty: async (data: any) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 500));
        const newProperty = { id: 'prop-' + Date.now(), ...data, status: 'available', viewCount: 0, likeCount: 0, saveCount: 0, createdAt: new Date(), updatedAt: new Date() };
        set({ myProperties: [...get().myProperties, newProperty], isLoading: false });
        return newProperty;
      },

      updateProperty: async (id: string, data: any) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 300));
        const updated = get().myProperties.map((p: any) => p.id === id ? { ...p, ...data } : p);
        set({ myProperties: updated, isLoading: false });
        return updated.find((p: any) => p.id === id);
      },

      deleteProperty: async (id: string) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 300));
        set({ myProperties: get().myProperties.filter((p: any) => p.id !== id), isLoading: false });
      },

      fetchHousemates: async (_params?: any) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 300));
        set({ housemates: mockStudents, isLoading: false });
      },

      likeProperty: async (propertyId: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
        set({ likedProperties: [...get().likedProperties, propertyId] });
      },

      likeHousemate: async (_userId: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
      },

      saveProperty: (propertyId: string) => {
        set({ savedProperties: [...get().savedProperties, propertyId] });
      },

      skipProperty: async (_propertyId: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
      },

      skipHousemate: async (_userId: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
      },

      fetchSaved: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
      },

      fetchMutualMatches: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ mutualMatches: { properties: ['prop-1', 'prop-3'], housemates: ['student-2', 'student-4'] } });
      },

      fetchGroups: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ groups: mockGroups });
      },

      createGroup: async (name: string) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const newGroup = { id: 'group-' + Date.now(), name, members: [{ userId: get().user?.id || '', role: 'admin' }], sharedProperties: [], shortlistedProperties: [], votes: [], createdBy: get().user?.id, createdAt: new Date().toISOString() };
        set({ groups: [...get().groups, newGroup] });
        return newGroup;
      },

      leaveGroup: async (groupId: string) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ groups: get().groups.filter((g: any) => g.id !== groupId) });
      },

      voteOnProperty: async (_groupId: string, _propertyId: string, _vote: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
      },

      shareProperty: async (_groupId: string, _propertyId: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
      },

      addMember: async (groupId: string, userId: string) => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ groups: get().groups.map((g: any) => g.id === groupId ? { ...g, members: [...g.members, { userId, role: 'member' }] } : g) });
      },

      fetchApplications: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ applications: [] });
      },

      fetchLandlordApplications: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ applications: [] });
      },

      submitApplication: async (_data: any) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { id: 'app-' + Date.now() };
      },

      fetchConversations: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        set({ conversations: mockConversations as any });
      },

      fetchUnreadCount: async () => {
        await new Promise(resolve => setTimeout(resolve, 100));
        set({ unreadCount: 1 });
      },

      sendMessage: async (conversationId: string, content: string) => {
        await new Promise(resolve => setTimeout(resolve, 100));
        const newMessage = { id: 'msg-' + Date.now(), senderId: get().user?.id || '', conversationId, content, type: 'text', createdAt: new Date() };
        set({ messages: [...get().messages, newMessage] });
      },

      setActiveConversation: (id: string | null) => {
        set({ activeConversation: id });
      },

      setActiveTab: (tab: 'properties' | 'housemates') => {
        set({ activeTab: tab, currentCardIndex: 0 });
      },

      setCurrentCardIndex: (index: number) => {
        set({ currentCardIndex: index });
      },

      clearError: () => {
        set({ error: null });
      },

      setStep: (step: number) => {
        set({ step });
      },

      setStudentType: (type: string) => {
        set({ studentType: type });
      },

      setBudget: (min: number, max: number) => {
        set({ budgetMin: min, budgetMax: max });
      },

      setMoveInDate: (date: string) => {
        set({ moveInDate: date });
      },

      setMoveOutDate: (date: string) => {
        set({ moveOutDate: date });
      },

      setQuizAnswer: (key: string, value: string) => {
        set({ quizAnswers: { ...get().quizAnswers, [key]: value } });
      },
    }),
    {
      name: 'hausta-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        savedProperties: state.savedProperties,
        likedProperties: state.likedProperties,
        quizAnswers: state.quizAnswers,
        studentType: state.studentType,
        budgetMin: state.budgetMin,
        budgetMax: state.budgetMax,
        moveInDate: state.moveInDate,
        moveOutDate: state.moveOutDate,
      }),
    }
  )
);
