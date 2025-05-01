
import Layout from '@/components/Layout';
import Link from 'next/link';

export default function AboutContact() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h1 className="text-3xl font-bold mb-6">About Blood Link</h1>
          
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-red-600">Our Mission</h2>
            <p className="mb-4">
              Blood Link was established with a simple but powerful mission: to connect blood donors directly with those 
              in need, saving precious time during medical emergencies. Our platform facilitates rapid matching of donors 
              with recipients, helping to ensure that blood is available when and where it's needed most.
            </p>
            <p>
              We believe that every person should have access to safe blood when they need it. By creating an efficient, 
              user-friendly system for blood donation, we aim to increase the number of voluntary donors and improve 
              the overall blood supply across communities.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-red-600">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  1
                </div>
                <h3 className="font-bold mb-2">Register</h3>
                <p className="text-sm">
                  Create an account with your personal details and blood type. Your information is kept secure and 
                  only shared with verified recipients when needed.
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  2
                </div>
                <h3 className="font-bold mb-2">Connect</h3>
                <p className="text-sm">
                  When someone needs your blood type, you'll be notified. You can also browse current emergency 
                  requests in your area and volunteer to help.
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  3
                </div>
                <h3 className="font-bold mb-2">Donate</h3>
                <p className="text-sm">
                  Visit the specified hospital or blood bank to make your donation. Your contribution is tracked 
                  in your donor profile, allowing you to see your life-saving impact.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-red-600">Why Donate Blood?</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>A single donation can save up to three lives.</li>
              <li>Every two seconds, someone needs blood.</li>
              <li>Less than 10% of eligible people donate blood annually.</li>
              <li>There is no substitute for human blood – it cannot be manufactured.</li>
              <li>Regular blood donation helps maintain good health and reduces the risk of certain diseases.</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4 text-red-600">Get in Touch</h2>
              <p className="mb-4">
                Have questions, suggestions, or need assistance? We're here to help. Reach out to our team 
                through any of the following channels:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold">Email:</h3>
                  <p>support@bloodlink.org</p>
                </div>
                <div>
                  <h3 className="font-bold">Phone:</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div>
                  <h3 className="font-bold">Address:</h3>
                  <p>
                    Blood Link Foundation<br />
                    123 Health Avenue<br />
                    Medical District<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Send a Message</h2>
              <form>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="name"
                    type="text"
                    placeholder="Your Name"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                    Email
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="email"
                    type="email"
                    placeholder="Your Email"
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="subject">
                    Subject
                  </label>
                  <input
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="subject"
                    type="text"
                    placeholder="Subject"
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="message"
                    placeholder="Your message..."
                    rows="5"
                  ></textarea>
                </div>
                
                <div className="flex items-center justify-between">
                  <button
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    type="button"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4 text-red-600">Join Our Cause</h2>
          <p className="mb-4">
            Blood Link is always looking for volunteers, partners, and supporters to help us expand our reach and save more lives.
            If you're interested in getting involved beyond blood donation, please get in touch.
          </p>
          <div className="flex gap-4">
            <Link href="/Register">
              <div className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                Become a Donor
              </div>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
