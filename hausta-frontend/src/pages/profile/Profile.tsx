import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Users,
  MessageSquare,
  User,
  Edit2,
  Camera,
  MapPin,
  PoundSterling,
  Calendar,
  GraduationCap,
  LogOut,
  ChevronRight,
  Settings,
  Shield,
  Bell,
  Building2,
  Phone,
  FileText,
  Check,
  X,
  Briefcase
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import BottomNav from '@/components/BottomNav';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [activeSection, setActiveSection] = useState<'profile' | 'settings'>('profile');
  const [isUploading, setIsUploading] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    bio: (user as any)?.bio || '',
    phone: (user as any)?.phone || '',
    university: (user as any)?.university || '',
    preferredLocation: (user as any)?.preferredLocation || '',
    budgetMin: (user as any)?.budgetMin || 400,
    budgetMax: (user as any)?.budgetMax || 800,
    companyName: (user as any)?.companyName || '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isStudent = user?.role === 'student';

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      updateUser({ avatar: reader.result as string });
      setIsUploading(false);
    };
    reader.onerror = () => {
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    updateUser(editForm);
    setIsEditing(false);
  };

  // Guard: redirect if no user
  if (!user) {
    return (
      <div className="min-h-screen bg-hausta-light flex items-center justify-center">
        <p className="text-gray-500">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hausta-light pb-24">
      {/* Header */}
      <header className="bg-hausta-dark text-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <span className="font-heading font-bold">My Profile</span>
          <button onClick={handleLogout} className="flex items-center gap-1 text-sm">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Section Tabs */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 py-3">
            <button
              onClick={() => setActiveSection('profile')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                activeSection === 'profile'
                  ? 'bg-hausta-dark text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveSection('settings')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                activeSection === 'settings'
                  ? 'bg-hausta-dark text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Settings
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {activeSection === 'profile' ? (
          <>
            {/* Profile Card */}
            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-hausta-accent/30 flex items-center justify-center overflow-hidden">
                    {(user as any)?.avatar ? (
                      <img src={(user as any).avatar} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-12 h-12 text-hausta-dark" />
                    )}
                  </div>
                  <button
                    onClick={handleAvatarClick}
                    disabled={isUploading}
                    className="absolute bottom-0 right-0 w-8 h-8 bg-hausta-dark rounded-full flex items-center justify-center hover:bg-hausta-green transition-colors"
                  >
                    {isUploading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Camera className="w-4 h-4 text-white" />
                    )}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-heading font-bold text-hausta-dark">
                    {user.firstName} {user.lastName}
                  </h2>
                  <p className="text-gray-500 text-sm">{user.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-hausta-accent/30 rounded-full text-xs font-medium text-hausta-dark capitalize">
                    {isStudent ? 'Student Renter' : 'Property Lister'}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setEditForm({
                      firstName: user.firstName || '',
                      lastName: user.lastName || '',
                      bio: (user as any)?.bio || '',
                      phone: (user as any)?.phone || '',
                      university: (user as any)?.university || '',
                      preferredLocation: (user as any)?.preferredLocation || '',
                      budgetMin: (user as any)?.budgetMin || 400,
                      budgetMax: (user as any)?.budgetMax || 800,
                      companyName: (user as any)?.companyName || '',
                    });
                    setIsEditing(!isEditing);
                  }}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  {isEditing ? <X className="w-5 h-5 text-gray-600" /> : <Edit2 className="w-5 h-5 text-gray-600" />}
                </button>
              </div>
            </div>

            {/* Edit Form */}
            <AnimatePresence>
              {isEditing && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-soft space-y-4">
                    <h3 className="text-lg font-heading font-semibold text-hausta-dark">Edit Profile</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">First Name</label>
                        <input
                          type="text"
                          value={editForm.firstName}
                          onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Last Name</label>
                        <input
                          type="text"
                          value={editForm.lastName}
                          onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Phone</label>
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        placeholder="+44 123 456 7890"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                      />
                    </div>

                    {isStudent ? (
                      <>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">University</label>
                          <input
                            type="text"
                            value={editForm.university}
                            onChange={(e) => setEditForm({ ...editForm, university: e.target.value })}
                            placeholder="e.g. University of Manchester"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Budget Min (&pound;)</label>
                            <input
                              type="number"
                              value={editForm.budgetMin}
                              onChange={(e) => setEditForm({ ...editForm, budgetMin: Number(e.target.value) })}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Budget Max (&pound;)</label>
                            <input
                              type="number"
                              value={editForm.budgetMax}
                              onChange={(e) => setEditForm({ ...editForm, budgetMax: Number(e.target.value) })}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Company Name</label>
                        <input
                          type="text"
                          value={editForm.companyName}
                          onChange={(e) => setEditForm({ ...editForm, companyName: e.target.value })}
                          placeholder="Your company name"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Bio</label>
                      <textarea
                        value={editForm.bio}
                        onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                        placeholder="Tell others about yourself..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-hausta-green focus:outline-none resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        className="flex-1 py-3 bg-hausta-dark text-white rounded-xl hover:bg-hausta-green transition-colors flex items-center justify-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Student Details */}
            {isStudent && (
              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h3 className="text-lg font-heading font-semibold text-hausta-dark mb-4">Study Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">University</p>
                      <p className="font-medium text-hausta-dark">{(user as any)?.university || 'Not set'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Preferred Location</p>
                      <p className="font-medium text-hausta-dark">{(user as any)?.preferredLocation || 'Not set'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <PoundSterling className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Budget Range</p>
                      <p className="font-medium text-hausta-dark">
                        &pound;{(user as any)?.budgetMin || 400} - &pound;{(user as any)?.budgetMax || 800} / month
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Move-in Date</p>
                      <p className="font-medium text-hausta-dark">
                        {(user as any)?.moveInDate
                          ? new Date((user as any).moveInDate).toLocaleDateString()
                          : 'Not set'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Landlord Details */}
            {!isStudent && (
              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h3 className="text-lg font-heading font-semibold text-hausta-dark mb-4">Company Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Company Name</p>
                      <p className="font-medium text-hausta-dark">{(user as any)?.companyName || 'Not set'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium text-hausta-dark">{(user as any)?.phone || 'Not set'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hausta-accent/30 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-hausta-dark" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">Subscription</p>
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium capitalize">
                        {(user as any)?.subscriptionStatus || 'Active'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bio */}
            <div className="bg-white rounded-2xl p-5 shadow-soft">
              <h3 className="text-lg font-heading font-semibold text-hausta-dark mb-4">About Me</h3>
              <p className="text-gray-600">
                {(user as any)?.bio || 'No bio yet. Tell potential housemates about yourself!'}
              </p>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <button
                onClick={() => navigate(isStudent ? '/matches' : '/dashboard/landlord')}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {isStudent ? <Heart className="w-5 h-5 text-hausta-dark" /> : <Building2 className="w-5 h-5 text-hausta-dark" />}
                  <span className="text-hausta-dark">{isStudent ? 'My Matches' : 'My Properties'}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <div className="border-t border-gray-100" />
              <button
                onClick={() => navigate('/messages')}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-hausta-dark" />
                  <span className="text-hausta-dark">Messages</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              {isStudent && (
                <>
                  <div className="border-t border-gray-100" />
                  <button
                    onClick={() => navigate('/groups')}
                    className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-hausta-dark" />
                      <span className="text-hausta-dark">My Groups</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>
                </>
              )}
            </div>
          </>
        ) : (
          /* Settings Section */
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-heading font-semibold text-hausta-dark">Account Settings</h3>
              </div>
              <button
                onClick={() => setActiveSection('profile')}
                className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors"
              >
                <Settings className="w-5 h-5 text-gray-600" />
                <span className="text-hausta-dark">Edit Profile</span>
              </button>
              <div className="border-t border-gray-100" />
              <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors">
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="text-hausta-dark">Privacy &amp; Security</span>
              </button>
              <div className="border-t border-gray-100" />
              <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="text-hausta-dark">Notifications</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-heading font-semibold text-hausta-dark">Support</h3>
              </div>
              <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors">
                <Briefcase className="w-5 h-5 text-gray-600" />
                <span className="text-hausta-dark">Help Centre</span>
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-medium hover:bg-red-100 transition-colors"
            >
              Log Out
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
