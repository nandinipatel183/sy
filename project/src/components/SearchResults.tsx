import React, { useState } from 'react';
import { Search, Filter, Eye, Phone, MapPin, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from './Header';

const SearchResults: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const mockResults = [
    {
      id: 1,
      type: 'person',
      name: 'Priya Sharma',
      age: 8,
      status: 'active',
      matchScore: 95,
      lastSeen: 'Mahakal Temple, Gate 2',
      timeAgo: '2 hours ago',
      contact: '+91 9876543210',
      description: 'Wearing red dress with white flowers',
      image: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    },
    {
      id: 2,
      type: 'item',
      name: 'Blue Leather Handbag',
      category: 'Bags',
      status: 'found',
      matchScore: 88,
      lastSeen: 'Ram Ghat, Food Court',
      timeAgo: '4 hours ago',
      contact: '+91 9123456789',
      description: 'Blue leather handbag with golden chain',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    },
    {
      id: 3,
      type: 'person',
      name: 'Rajesh Kumar',
      age: 65,
      status: 'found',
      matchScore: 92,
      lastSeen: 'Harsiddhi Temple',
      timeAgo: '6 hours ago',
      contact: '+91 9234567890',
      description: 'Elderly man with white beard, wearing dhoti',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    },
    {
      id: 4,
      type: 'item',
      name: 'iPhone 13 Pro',
      category: 'Electronics',
      status: 'active',
      matchScore: 76,
      lastSeen: 'Parking Area B',
      timeAgo: '8 hours ago',
      contact: '+91 9345678901',
      description: 'Space Gray iPhone with cracked screen protector',
      image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    }
  ];

  const filteredResults = mockResults.filter(result => {
    const matchesSearch = result.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || result.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const sortedResults = [...filteredResults].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.timeAgo).getTime() - new Date(a.timeAgo).getTime();
    } else if (sortBy === 'match') {
      return b.matchScore - a.matchScore;
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('search')} & {t('matches')}</h1>
          <p className="text-gray-600">Find lost persons and items with AI-powered matching</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Search by name, description, or features..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="person">Persons</option>
                <option value="item">Items</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="recent">Most Recent</option>
                <option value="match">Best Match</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found <span className="font-semibold text-gray-900">{sortedResults.length}</span> results
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedResults.map((result) => (
            <div key={result.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105">
              {/* Image */}
              <div className="relative h-48 bg-gray-200">
                <img
                  src={result.image}
                  alt={result.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    result.status === 'found' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {result.status === 'found' ? 'Found' : 'Active'}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    result.type === 'person' 
                      ? 'bg-orange-100 text-orange-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {result.type === 'person' ? 'Person' : 'Item'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{result.name}</h3>
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${
                      result.matchScore >= 90 ? 'bg-green-500' :
                      result.matchScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <span className="text-sm font-medium text-gray-600">
                      {result.matchScore}% match
                    </span>
                  </div>
                </div>

                {result.type === 'person' && (
                  <p className="text-gray-600 mb-2">Age: {result.age} years</p>
                )}
                
                {result.type === 'item' && (
                  <p className="text-gray-600 mb-2">Category: {result.category}</p>
                )}

                <p className="text-gray-700 mb-4 line-clamp-2">{result.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{result.lastSeen}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{result.timeAgo}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 text-white py-2 px-4 rounded-lg hover:from-green-600 hover:to-teal-600 transition-all flex items-center justify-center space-x-2">
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  <a
                    href={`tel:${result.contact}`}
                    className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-all flex items-center justify-center"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedResults.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-teal-600 transition-all">
              Clear Filters
            </button>
          </div>
        )}

        {/* AI Matching Info */}
        <div className="mt-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">AI-Powered Matching</h3>
            <p className="text-indigo-100 mb-6 max-w-3xl mx-auto">
              Our advanced AI system continuously analyzes face patterns, voice recordings, and item characteristics 
              to find potential matches. Higher match scores indicate stronger likelihood of successful identification.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Face Recognition</h4>
                <p className="text-sm text-indigo-100">Advanced facial feature analysis</p>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <AlertTriangle className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Voice Matching</h4>
                <p className="text-sm text-indigo-100">Voice pattern identification</p>
              </div>
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                  <Eye className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">CCTV Integration</h4>
                <p className="text-sm text-indigo-100">Real-time camera monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;