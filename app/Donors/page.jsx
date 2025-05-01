"use client"
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';

export default function DonorDetails() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBloodType, setSelectedBloodType] = useState('');

  useEffect(() => {
    // Load donors from localStorage
    const loadedDonors = JSON.parse(localStorage.getItem('donors') || '[]');
    setDonors(loadedDonors);
    setFilteredDonors(loadedDonors);
  }, []);

  useEffect(() => {
    // Filter donors based on search term and blood type
    let filtered = donors;
    
    if (searchTerm) {
      filtered = filtered.filter(donor => 
        donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donor.address?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedBloodType) {
      filtered = filtered.filter(donor => donor.bloodType === selectedBloodType);
    }
    
    setFilteredDonors(filtered);
  }, [searchTerm, selectedBloodType, donors]);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Donor Directory</h1>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="search">
                Search Donors
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="search"
                type="text"
                placeholder="Search by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="md:w-1/4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="bloodType">
                Filter by Blood Type
              </label>
              <select
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="bloodType"
                value={selectedBloodType}
                onChange={(e) => setSelectedBloodType(e.target.value)}
              >
                <option value="">All Blood Types</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>
          
          <div className="bg-red-50 rounded-lg p-4 mb-6">
            <h2 className="text-lg font-bold text-red-600 mb-2">Blood Type Compatibility</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white">
                <thead>
                  <tr>
                    <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left">If you are</th>
                    <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left">You can receive from</th>
                    <th className="py-2 px-4 border-b border-gray-200 bg-gray-50 text-left">You can donate to</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">A+</td>
                    <td className="py-2 px-4 border-b border-gray-200">A+, A-, O+, O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">A+, AB+</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">A-</td>
                    <td className="py-2 px-4 border-b border-gray-200">A-, O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">A+, A-, AB+, AB-</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">B+</td>
                    <td className="py-2 px-4 border-b border-gray-200">B+, B-, O+, O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">B+, AB+</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">B-</td>
                    <td className="py-2 px-4 border-b border-gray-200">B-, O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">B+, B-, AB+, AB-</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">AB+</td>
                    <td className="py-2 px-4 border-b border-gray-200">All Types</td>
                    <td className="py-2 px-4 border-b border-gray-200">AB+ only</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">AB-</td>
                    <td className="py-2 px-4 border-b border-gray-200">A-, B-, AB-, O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">AB+, AB-</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">O+</td>
                    <td className="py-2 px-4 border-b border-gray-200">O+, O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">A+, B+, AB+, O+</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">O-</td>
                    <td className="py-2 px-4 border-b border-gray-200">O- only</td>
                    <td className="py-2 px-4 border-b border-gray-200">All Types</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Display the filtered donors list */}
          <div>
            <h2 className="text-xl font-bold mb-4">Donors ({filteredDonors.length})</h2>
            {filteredDonors.length === 0 ? (
              <p className="text-gray-500">No donors match your search criteria.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDonors.map((donor, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-lg">{donor.name}</h3>
                    <div className="mt-2 flex items-center">
                      <span className="inline-block bg-red-100 text-red-800 font-bold rounded-full px-3 py-1 text-sm">
                        {donor.bloodType}
                      </span>
                      <span className="ml-2 text-sm text-gray-600">
                        Last donation: {donor.lastDonation || 'Never'}
                      </span>
                    </div>
                    {donor.address && (
                      <p className="mt-2 text-gray-600 text-sm">
                        <span className="font-medium">Location:</span> {donor.address}
                      </p>
                    )}
                    <p className="mt-2 text-gray-600 text-sm">
                      <span className="font-medium">Contact:</span> {donor.phone || 'Not provided'}
                    </p>
                    {donor.notes && (
                      <p className="mt-2 text-gray-600 text-sm">
                        <span className="font-medium">Notes:</span> {donor.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}