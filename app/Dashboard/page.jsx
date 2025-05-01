"use client"
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { usePathname } from 'next/navigation';
export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = usePathname();

  useEffect(() => {
    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    
    if (!loggedInUser) {
      window.location.href = '/Login';
      return;
    }
    
    setUser(loggedInUser);
    
    // Load user donations
    const allDonations = JSON.parse(localStorage.getItem('donations') || '[]');
    const userDonations = allDonations.filter(donation => donation.donorId === loggedInUser.id);
    setDonations(userDonations);
    setIsLoading(false);
  }, [router]);

  const addDonation = () => {
    const newDonation = {
      id: Date.now(),
      donorId: user.id,
      date: new Date().toLocaleDateString(),
      location: 'Local Blood Bank',
      amount: '450ml'
    };
    
    const updatedDonations = [...donations, newDonation];
    setDonations(updatedDonations);
    localStorage.setItem('donations', JSON.stringify(updatedDonations));
    
    // Update user's last donation date
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = allUsers.map(u => 
      u.id === user.id ? {...u, lastDonation: new Date().toLocaleDateString()} : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    // Update donor details
    const allDonors = JSON.parse(localStorage.getItem('donors') || '[]');
    const updatedDonors = allDonors.map(d => 
      d.id === user.id ? {...d, lastDonation: new Date().toLocaleDateString()} : d
    );
    localStorage.setItem('donors', JSON.stringify(updatedDonors));
    
    // Update current user
    const updatedUser = {...user, lastDonation: new Date().toLocaleDateString()};
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <p>Loading...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user?.name}</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">Your Profile</h2>
            <div className="mb-2">
              <span className="font-bold">Blood Type:</span> {user?.bloodType}
            </div>
            <div className="mb-2">
              <span className="font-bold">Email:</span> {user?.email}
            </div>
            <div className="mb-2">
              <span className="font-bold">Phone:</span> {user?.phone || 'Not provided'}
            </div>
            <div className="mb-2">
              <span className="font-bold">Last Donation:</span> {user?.lastDonation || 'Never'}
            </div>
            <button 
              className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
              onClick={() => router.push('/profile')}
            >
              Edit Profile
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">Donation Status</h2>
            <div className="text-center py-4">
              <div className="text-4xl font-bold text-red-600 mb-2">{donations.length}</div>
              <p>Total Donations</p>
            </div>
            <div className="mt-4">
              <button 
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded"
                onClick={addDonation}
              >
                Record New Donation
              </button>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">Need for Your Blood Type</h2>
            <div className="text-center py-4">
              {user?.bloodType && (
                <>
                  <div className="text-5xl font-bold mb-2 text-red-600">{user.bloodType}</div>
                  <p className="mb-4">Your blood type is currently:</p>
                  <div className="inline-block bg-yellow-100 px-4 py-2 rounded-full font-bold text-yellow-800">
                    Medium Demand
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">Your Donation History</h2>
          {donations.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="py-2 px-4 text-left">Date</th>
                    <th className="py-2 px-4 text-left">Location</th>
                    <th className="py-2 px-4 text-left">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-2 px-4">{donation.date}</td>
                      <td className="py-2 px-4">{donation.location}</td>
                      <td className="py-2 px-4">{donation.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>You haven't made any donations yet.</p>
          )}
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Nearby Emergency Cases</h2>
          <div className="grid gap-4">
            {[1, 2].map((_, index) => (
              <div key={index} className="border-l-4 border-red-500 p-4 bg-red-50">
                <div className="font-bold mb-1">Emergency Blood Required</div>
                <div className="mb-1">Blood Type: {['A+', 'O-', 'B+', 'AB-'][index % 4]}</div>
                <div className="mb-1">Hospital: City General Hospital</div>
                <div className="mb-1">Contact: 555-12{index}4</div>
                <div className="mt-2">
                  <button className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded text-sm">
                    I Can Help
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}