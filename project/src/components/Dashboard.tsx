import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Package,
  Search,
  Bell,
  MapPin,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle,
  Heart,
  Camera,
  Mic,
  MessageCircle,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import Header from "./Header";

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [notifications] = useState([
    {
      id: 1,
      type: "match",
      message: "Potential match found for Rajesh Kumar",
      time: "2 minutes ago",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      id: 2,
      type: "alert",
      message: "CCTV alert: Person detected at Gate 3",
      time: "5 minutes ago",
      icon: AlertCircle,
      color: "text-orange-600",
    },
    {
      id: 3,
      type: "report",
      message: "New lost item report: Blue handbag",
      time: "10 minutes ago",
      icon: Package,
      color: "text-blue-600",
    },
  ]);

  const [recentReports] = useState([
    {
      id: 1,
      type: "person",
      name: "Priya Sharma",
      age: 8,
      lastSeen: "Mahakal Temple",
      status: "active",
      time: "30 minutes ago",
    },
    {
      id: 2,
      type: "item",
      name: "Samsung Galaxy S23",
      category: "Electronics",
      lastSeen: "Ram Ghat",
      status: "found",
      time: "1 hour ago",
    },
    {
      id: 3,
      type: "person",
      name: "Mohan Das",
      age: 65,
      lastSeen: "Harsiddhi Temple",
      status: "active",
      time: "2 hours ago",
    },
  ]);

  const stats = {
    totalReports: 1247,
    foundPersons: 892,
    foundItems: 456,
    activeVolunteers: 234,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, {user?.name}
          </h1>
          <p className="text-gray-600">
            {user?.role === "admin"
              ? "Monitor and manage all activities"
              : user?.role === "volunteer"
              ? "Help reunite families and find belongings"
              : "Report lost persons or items to get help"}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link
            to="/report-person"
            className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-6 text-white hover:from-orange-600 hover:to-amber-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <Users className="h-8 w-8 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {t("reportLostPerson")}
            </h3>
            <p className="text-sm opacity-90">Upload photo & voice</p>
          </Link>
          <Link
            to="/report-found-person"
            className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl p-6 text-white hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <CheckCircle className="h-8 w-8 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {t("reportFoundPerson") || "Report Found Person"}
            </h3>
            <p className="text-sm opacity-90">Help reunite families</p>
          </Link>
          <Link
            to="/report-item"
            className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl p-6 text-white hover:from-blue-600 hover:to-indigo-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <Package className="h-8 w-8 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {t("reportLostItem")}
            </h3>
            <p className="text-sm opacity-90">Track belongings</p>
          </Link>
          <Link
            to="/report-found-item"
            className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl p-6 text-white hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <CheckCircle className="h-8 w-8 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {t("reportFoundItem")}
            </h3>
            <p className="text-sm opacity-90">Help reunite families</p>
          </Link>
          <Link
            to="/search"
            className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl p-6 text-white hover:from-green-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <Search className="h-8 w-8 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t("search")}</h3>
            <p className="text-sm opacity-90">Find matches</p>
          </Link>

          <Link
            to="/map"
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
          >
            <MapPin className="h-8 w-8 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t("map")}</h3>
            <p className="text-sm opacity-90">Navigation help</p>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Statistics */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t("statistics")}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <BarChart3 className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {stats.totalReports}
                  </div>
                  <div className="text-sm text-gray-600">
                    {t("totalReports")}
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {stats.foundPersons}
                  </div>
                  <div className="text-sm text-gray-600">
                    {t("foundPersons")}
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Package className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {stats.foundItems}
                  </div>
                  <div className="text-sm text-gray-600">{t("foundItems")}</div>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {stats.activeVolunteers}
                  </div>
                  <div className="text-sm text-gray-600">
                    {t("activeVolunteers")}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Reports */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t("recentReports")}
              </h2>
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`rounded-full w-12 h-12 flex items-center justify-center ${
                          report.type === "person"
                            ? "bg-orange-100"
                            : "bg-blue-100"
                        }`}
                      >
                        {report.type === "person" ? (
                          <Users
                            className={`h-6 w-6 ${
                              report.type === "person"
                                ? "text-orange-600"
                                : "text-blue-600"
                            }`}
                          />
                        ) : (
                          <Package className="h-6 w-6 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {report.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {report.type === "person"
                            ? `Age: ${report.age} • `
                            : `${report.category} • `}
                          Last seen: {report.lastSeen}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          report.status === "found"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {report.status === "found" ? "Found" : "Active"}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        {report.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t("notifications")}
              </h2>
              <div className="space-y-4">
                {notifications.map((notification) => {
                  const IconComponent = notification.icon;
                  return (
                    <div
                      key={notification.id}
                      className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <IconComponent
                        className={`h-5 w-5 mt-1 ${notification.color}`}
                      />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Features */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">AI-Powered Features</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Camera className="h-5 w-5" />
                  <span className="text-sm">Face Recognition Active</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mic className="h-5 w-5" />
                  <span className="text-sm">Voice Matching Enabled</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Bell className="h-5 w-5" />
                  <span className="text-sm">Real-time CCTV Alerts</span>
                </div>
              </div>
            </div>

            {/* Quick Help */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Need Help?
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 p-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors">
                  <MessageCircle className="h-5 w-5" />
                  <span>Chat Support</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                  <MapPin className="h-5 w-5" />
                  <span>Find Help Center</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
