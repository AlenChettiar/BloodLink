"use client"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { usePathname } from 'next/navigation';

export default function EmergencyCases() {
  const [emergencyCases, setEmergencyCases] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    bloodType: '',
    hospital: '',
    contact: '',
    details: ''
  });
  const [formError, setFormError] = useState('');
  const router = usePathname();

  useEffect(() => {
    // Check if user is logged in
    const currentUser = localStorage.getItem('currentUser');
    setIsLoggedIn(!!currentUser);
    
    // Load emergency cases from localStorage
    const loadedCases = JSON.parse(localStorage.getItem('emergencyCases') || '[]');
    setEmergencyCases(loadedCases);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    // Validation
    if (!formData.patientName || !formData.bloodType || !formData.hospital || !formData.contact) {
      setFormError('Please fill in all required fields');
      return;
    }

    // Create new emergency case
    const newCase = {
      id: Date.now(),
      patientName: formData.patientName,
      bloodType: formData.bloodType,
      hospital: formData.hospital,
      contact: formData.contact,
      details: formData.details,
      date: new Date().toLocaleDateString(),
      status: 'Active'
    };

    // Update localStorage
    const updatedCases = [newCase, ...emergencyCases];
    localStorage.setItem('emergencyCases', JSON.stringify(updatedCases));
    setEmergencyCases(updatedCases);

    // Reset form
    setFormData({
      patientName: '',
      bloodType: '',
      hospital: '',
      contact: '',
      details: ''
    });

    alert('Emergency case added successfully');
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Emergency Blood Requests</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Current Emergency Cases</h2>
              
              {emergencyCases.length > 0 ? (
                <div className="space-y-4">
                  {emergencyCases.map((emergency) => (
                    <div key={emergency.id} className="border-l-4 border-red-500 p-4 bg-red-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold">{emergency.patientName}</h3>
                          <p className="mb-1">Blood Type: <span className="font-bold text-red-600">{emergency.bloodType}</span></p>
                          <p className="mb-1">Hospital: {emergency.hospital}</p>
                          <p className="mb-1">Contact: {emergency.contact}</p>
                          {emergency.details && <p className="mb-1">Details: {emergency.details}</p>}
                          <p className="text-sm text-gray-500">Posted: {emergency.date}</p>
                        </div>
                        <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs">
                          {emergency.status}
                        </span>
                      </div>
                      <div className="mt-2">
                        <button 
                          className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded text-sm"
                          onClick={() => isLoggedIn ? alert('You\'ve been registered as a potential donor. Hospital staff will contact you shortly.') : router.push('/login')}
                        >
                          {isLoggedIn ? 'I Can Help' : 'Login to Help'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center py-4">There are no active emergency cases at the moment.</p>
              )}
            </div>
          </div>
          
          <div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Request Blood</h2>
              <p className="mb-4">
                If you or someone you know needs blood urgently, you can post an emergency request here.
                Registered donors with matching blood types will be notified.
              </p>
              
              {formError && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
                  <p>{formError}</p>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="patientName">
                    Patient Name *
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="patientName"
                    name="patientName"
                    type="text"
                    placeholder="Patient Name"
                    value={formData.patientName}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="bloodType">
                    Blood Type Needed *
                  </label>
                  <select
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="bloodType"
                    name="bloodType"
                    value={formData.bloodType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Blood Type</option>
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
                
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="hospital">
                    Hospital Name *
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="hospital"
                    name="hospital"
                    type="text"
                    placeholder="Hospital Name"
                    value={formData.hospital}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="contact">
                    Contact Number *
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="contact"
                    name="contact"
                    type="tel"
                    placeholder="Contact Number"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="details">
                    Additional Details
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="details"
                    name="details"
                    placeholder="Any additional details..."
                    value={formData.details}
                    onChange={handleChange}
                    rows="3"
                  ></textarea>
                </div>
                
                <div className="flex items-center justify-between">
                  <button
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    type="submit"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}