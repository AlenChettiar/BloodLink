"use client";
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home() {
  const [emergencyCases, setEmergencyCases] = useState([]);
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    // Load data from localStorage
    const loadedCases = JSON.parse(localStorage.getItem('emergencyCases') || '[]');
    const loadedDonors = JSON.parse(localStorage.getItem('donors') || '[]');
    setEmergencyCases(loadedCases);
    setDonors(loadedDonors);
  }, []);

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <div className="hero bg-red-100 w-full p-12 rounded-lg text-center mb-8">
          <h1 className="text-5xl font-bold text-red-600 mb-4">Blood Link</h1>
          <p className="text-xl mb-6">Connecting blood donors with those in need</p>
          <div className="flex gap-4 justify-center">
            <Link href="/Register">
              <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                Register as Donor
              </button>
            </Link>
            <Link href="/Emergency">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Request Blood
              </button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 w-full max-w-6xl">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-red-600">Latest Emergency Cases</h2>
            {emergencyCases.length > 0 ? (
              <ul>
                {emergencyCases.slice(0, 3).map((emergency, index) => (
                  <li key={index} className="mb-4 p-4 border-l-4 border-red-500 bg-red-50">
                    <p className="font-bold">{emergency.patientName} needs {emergency.bloodType}</p>
                    <p>{emergency.hospital}</p>
                    <p className="text-sm text-gray-600">Posted: {emergency.date}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No emergency cases at the moment.</p>
            )}
            <Link href="/Emergency">
              <button className="mt-4 text-blue-600 hover:underline">View all cases →</button>
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-red-600">Blood Donation Stats</h2>
            <div className="mb-4">
              <h3 className="font-bold">Total Registered Donors:</h3>
              <p className="text-3xl font-bold text-red-600">{donors.length}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold">Most Common Blood Type:</h3>
                <p className="text-xl">
                  {donors.length > 0 
                    ? Object.entries(
                        donors.reduce((acc, donor) => {
                          acc[donor.bloodType] = (acc[donor.bloodType] || 0) + 1;
                          return acc;
                        }, {})
                      ).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None'
                    : 'No data'}
                </p>
              </div>
              <div>
                <h3 className="font-bold">Recent Donations:</h3>
                <p className="text-xl">
                  {donors.filter(donor => donor.lastDonation).length}
                </p>
              </div>
            </div>
            <Link href="/Donors">
              <button className="mt-4 text-blue-600 hover:underline">View all donors →</button>
            </Link>
          </div>
        </div>

        <div className="mt-12 text-center max-w-2xl">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h3 className="font-bold mb-2">Register</h3>
              <p className="text-sm">Sign up as a blood donor with your details and blood type</p>
            </div>
            <div className="p-4">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">2</span>
              </div>
              <h3 className="font-bold mb-2">Connect</h3>
              <p className="text-sm">Get notified when your blood type is needed</p>
            </div>
            <div className="p-4">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">3</span>
              </div>
              <h3 className="font-bold mb-2">Donate</h3>
              <p className="text-sm">Save lives by donating blood when and where it's needed</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
