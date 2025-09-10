import React, { useState } from 'react';
import { Users, Package, BarChart3, Settings, Bell, Camera, Mic, MapPin, Clock, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from './Header';

const AdminPanel: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = {
    totalReports: 1247,
    activeReports: 456,
    foundPersons: 892,
    foundItems: 355,
    activeVolunteers: 234,
    cctvCameras: 156,
    aiMatches: 1089,
    pendingMatches: 23
  };

  const recentActivities = [
    {
      id: 1,
      type: 'match',
      message: 'AI match found: Priya Sharma at Gate 3',
      time: '2 minutes ago',
      priority: 'high'
    },
    {
      id: 2,
      type: 'report',
      message: 'New lost person report submitted',
      time: '5 minutes ago',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'cctv',
      message: 'CCTV alert: Potential match at Camera 45',
      time: '8 minutes ago',
      priority: 'high'
    },
    {
      id: 4,
      type: 'volunteer',
      message: 'Volunteer assigned to case #1234',
      time: '12 minutes ago',
      priority: 'low'
    }
  ];

  const activeReports = [
    {
      id: 1,
      type: 'person',
      name: 'Mohan Das',
      age: 65,
      status: 'active',
      volunteer: 'Rahul Singh',
      lastSeen: 'Harsiddhi Temple',
      timeAgo: '3 hours ago'
    },
    {
      id: 2,
      type: 'item',
      name: 'Samsung Galaxy S23',
      category: 'Electronics',
      status: 'investigating',
      volunteer: 'Priya Sharma',
      lastSeen: 'Food Court',
      timeAgo: '5 hours ago'
    }
  ];

  const TabButton: React.FC<{ id: string; label: string; icon: React.ReactNode }> = ({ id, label, icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
        activeTab === id
          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('admin')} Dashboard</h1>
          <p className="text-gray-600">Monitor and manage all SahaYatri operations</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <TabButton id="overview" label="Overview" icon={<BarChart3 className="h-5 w-5" />} />
          <TabButton id="reports" label="Active Reports" icon={<Users className="h-5 w-5" />} />
          <TabButton id="monitoring" label="AI Monitoring" icon={<Camera className="h-5 w-5" />} />
          <TabButton id="volunteers" label="Volunteers" icon={<Activity className="h-5 w-5" />} />
          <TabButton id="settings" label="Settings" icon={<Settings className="h-5 w-5" />} />
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-8 w-8" />
                  <span className="text-2xl font-bold">{stats.totalReports}</span>
                </div>
                <h3 className="font-semibold">Total Reports</h3>
                <p className="text-blue-100 text-sm">All time submissions</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle className="h-8 w-8" />
                  <span className="text-2xl font-bold">{stats.foundPersons}</span>
                </div>
                <h3 className="font-semibold">Found Persons</h3>
                <p className="text-green-100 text-sm">Successfully reunited</p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Package className="h-8 w-8" />
                  <span className="text-2xl font-bold">{stats.foundItems}</span>
                </div>
                <h3 className="font-semibold">Found Items</h3>
                <p className="text-orange-100 text-sm">Successfully returned</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="h-8 w-8" />
                  <span className="text-2xl font-bold">{stats.activeVolunteers}</span>
                </div>
                <h3 className="font-semibold">Active Volunteers</h3>
                <p className="text-purple-100 text-sm">Currently helping</p>
              </div>
            </div>

            {/* AI & System Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">AI System Status</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-500 rounded-full w-3 h-3"></div>
                      <span className="font-medium">Face Recognition</span>
                    </div>
                    <span className="text-green-600 font-semibold">Online</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-500 rounded-full w-3 h-3"></div>
                      <span className="font-medium">Voice Matching</span>
                    </div>
                    <span className="text-green-600 font-semibold">Online</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-500 rounded-full w-3 h-3"></div>
                      <span className="font-medium">CCTV Integration</span>
                    </div>
                    <span className="text-green-600 font-semibold">{stats.cctvCameras} Cameras</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-yellow-500 rounded-full w-3 h-3"></div>
                      <span className="font-medium">Pending Matches</span>
                    </div>
                    <span className="text-yellow-600 font-semibold">{stats.pendingMatches} Review</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activities</h2>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`rounded-full w-3 h-3 mt-2 ${
                        activity.priority === 'high' ? 'bg-red-500' :
                        activity.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 font-medium">{activity.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Active Reports Tab */}
        {activeTab === 'reports' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Reports Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 font-semibold text-gray-900">Type</th>
                    <th className="text-left py-3 font-semibold text-gray-900">Name/Item</th>
                    <th className="text-left py-3 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-3 font-semibold text-gray-900">Assigned Volunteer</th>
                    <th className="text-left py-3 font-semibold text-gray-900">Last Seen</th>
                    <th className="text-left py-3 font-semibold text-gray-900">Time</th>
                    <th className="text-left py-3 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {activeReports.map((report) => (
                    <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          report.type === 'person' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {report.type}
                        </span>
                      </td>
                      <td className="py-4 font-medium text-gray-900">
                        {report.name}
                        {report.type === 'person' && report.age && (
                          <span className="text-sm text-gray-500 ml-2">({report.age}y)</span>
                        )}
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          report.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {report.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-900">{report.volunteer}</td>
                      <td className="py-4 text-gray-600">{report.lastSeen}</td>
                      <td className="py-4 text-gray-500 text-sm">{report.timeAgo}</td>
                      <td className="py-4">
                        <div className="flex space-x-2">
                          <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                            View
                          </button>
                          <button className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">
                            Update
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* AI Monitoring Tab */}
        {activeTab === 'monitoring' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Monitoring Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl p-6 text-white">
                  <Camera className="h-8 w-8 mb-4" />
                  <h3 className="text-xl font-bold">{stats.cctvCameras}</h3>
                  <p className="text-indigo-100">Active CCTV Cameras</p>
                </div>
                
                <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-xl p-6 text-white">
                  <CheckCircle className="h-8 w-8 mb-4" />
                  <h3 className="text-xl font-bold">{stats.aiMatches}</h3>
                  <p className="text-green-100">AI Matches Found</p>
                </div>
                
                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white">
                  <AlertTriangle className="h-8 w-8 mb-4" />
                  <h3 className="text-xl font-bold">{stats.pendingMatches}</h3>
                  <p className="text-orange-100">Pending Review</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Live Camera Feeds</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((camera) => (
                  <div key={camera} className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
                    <div className="text-center text-white">
                      <Camera className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Camera {camera}</p>
                      <p className="text-xs opacity-75">Gate {camera}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Volunteers Tab */}
        {activeTab === 'volunteers' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Volunteer Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-green-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="h-8 w-8 text-green-600" />
                  <span className="text-2xl font-bold text-green-600">{stats.activeVolunteers}</span>
                </div>
                <h3 className="font-semibold text-gray-900">Active Volunteers</h3>
                <p className="text-gray-600 text-sm">Currently on duty</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                  <span className="text-2xl font-bold text-blue-600">45</span>
                </div>
                <h3 className="font-semibold text-gray-900">Cases Assigned</h3>
                <p className="text-gray-600 text-sm">Currently investigating</p>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle className="h-8 w-8 text-purple-600" />
                  <span className="text-2xl font-bold text-purple-600">892</span>
                </div>
                <h3 className="font-semibold text-gray-900">Cases Resolved</h3>
                <p className="text-gray-600 text-sm">Successfully completed</p>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">System Settings</h2>
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Face Recognition Threshold
                    </label>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      defaultValue="85"
                      className="w-full"
                    />
                    <p className="text-sm text-gray-500 mt-1">Current: 85%</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Voice Match Sensitivity
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
                <div className="space-y-4">
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="mr-3" />
                    <span>Real-time match alerts</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="mr-3" />
                    <span>CCTV detection alerts</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span>Daily summary reports</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;