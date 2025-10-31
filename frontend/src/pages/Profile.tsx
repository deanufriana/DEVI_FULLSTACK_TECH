import { useState, useEffect } from 'react';
import { getProfile, updateProfile, changePassword } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import Input from '../components/Input';
import Button from '../components/Button';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import Textarea from '../components/Textarea';

const Profile = () => {
  const { user: contextUser, updateUser } = useAuth();
  const [user, setUser] = useState(contextUser);
  const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');
  const [loading, setLoading] = useState(!contextUser);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [profileData, setProfileData] = useState({
    full_name: contextUser?.full_name || '',
    phone: contextUser?.phone || '',
    address: contextUser?.address || '',
  });

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  useEffect(() => {
    if (contextUser) {
      setUser(contextUser);
      setProfileData({
        full_name: contextUser.full_name || '',
        phone: contextUser.phone || '',
        address: contextUser.address || '',
      });
    } else {
      fetchProfile();
    }
  }, [contextUser]);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      setUser(response.user);
      updateUser(response.user);
      setProfileData({
        full_name: response.user.full_name || '',
        phone: response.user.phone || '',
        address: response.user.address || '',
      });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const response = await updateProfile(profileData);
      setUser(response.user);
      updateUser(response.user);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (passwordData.new_password !== passwordData.confirm_password) {
      setError('New passwords do not match');
      return;
    }

    if (passwordData.new_password.length < 6) {
      setError('New password must be at least 6 characters long');
      return;
    }

    setSaving(true);

    try {
      await changePassword(passwordData.current_password, passwordData.new_password);
      setSuccess('Password changed successfully!');
      setPasswordData({
        current_password: '',
        new_password: '',
        confirm_password: '',
      });
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to change password');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('info')}
                className={`${
                  activeTab === 'info'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-6 border-b-2 font-medium text-sm`}
              >
                Profile Information
              </button>
              <button
                onClick={() => setActiveTab('password')}
                className={`${
                  activeTab === 'password'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-6 border-b-2 font-medium text-sm`}
              >
                Change Password
              </button>
            </nav>
          </div>

          <div className="p-6">
            {error && <Alert type="error" message={error} className="mb-4" />}
            {success && <Alert type="success" message={success} className="mb-4" />}

            {activeTab === 'info' && (
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <Input
                  id="username"
                  name="username"
                  type="text"
                  label="Username"
                  placeholder="Username"
                  value={user?.username || ''}
                  onChange={() => {}}
                  disabled
                  showLabel
                />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="Email"
                  value={user?.email || ''}
                  onChange={() => {}}
                  disabled
                  showLabel
                />

                <Input
                  id="full_name"
                  name="full_name"
                  type="text"
                  label="Full Name"
                  placeholder="Full Name"
                  value={profileData.full_name}
                  onChange={(e) => setProfileData({ ...profileData, full_name: e.target.value })}
                  showLabel
                />

                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  label="Phone"
                  placeholder="Phone"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  showLabel
                />

                <Textarea
                  id="address"
                  name="address"
                  label="Address"
                  value={profileData.address}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  showLabel
                />

                <div className="flex justify-end">
                  <Button type="submit" loading={saving}>
                    Save Changes
                  </Button>
                </div>
              </form>
            )}

            {activeTab === 'password' && (
              <form onSubmit={handleChangePassword} className="space-y-6">
                <Input
                  id="current_password"
                  name="current_password"
                  type="password"
                  label="Current Password"
                  placeholder="Current Password"
                  value={passwordData.current_password}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, current_password: e.target.value })
                  }
                  required
                  showLabel
                />

                <Input
                  id="new_password"
                  name="new_password"
                  type="password"
                  label="New Password"
                  placeholder="New Password"
                  value={passwordData.new_password}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, new_password: e.target.value })
                  }
                  required
                  showLabel
                />

                <Input
                  id="confirm_password"
                  name="confirm_password"
                  type="password"
                  label="Confirm New Password"
                  placeholder="Confirm New Password"
                  value={passwordData.confirm_password}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, confirm_password: e.target.value })
                  }
                  required
                  showLabel
                />

                <div className="flex justify-end">
                  <Button type="submit" loading={saving}>
                    Change Password
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

