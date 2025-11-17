import React, { useState } from 'react';

export default function PrimeReviewAIWebsite() {
  const [demoOpen, setDemoOpen] = useState(false);

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const onboardingTemplate = `Business Name:\nOwner Name:\nPhone:\nEmail:\nGoogle Review Link:\nLogo (file):\nRecent Customers (10-20):\nPreferred Greeting/Hours:\nNotes / Locations:`;

  return (
    <div className='min-h-screen bg-gray-50 text-gray-900'>
      <header className='flex justify-between items-center p-6 bg-white shadow-md'>
        <div className='flex items-center gap-3'>
          <div className='bg-blue-600 text-white rounded p-2'>PR</div>
          <div>
            <h1 className='text-lg font-bold'>PrimeReview AI</h1>
            <p className='text-sm text-gray-500'>Automated 5-Star Review Engine</p>
          </div>
        </div>
        <nav className='flex gap-4'>
          <a href='#features' className='text-sm'>Features</a>
          <a href='#pricing' className='text-sm'>Pricing</a>
          <button onClick={() => setDemoOpen(true)} className='bg-blue-600 text-white px-4 py-2 rounded'>Request Demo</button>
        </nav>
      </header>

      <main className='max-w-6xl mx-auto px-6 py-12'>
        <section className='grid md:grid-cols-2 gap-8 items-center'>
          <div>
            <h2 className='text-4xl font-bold'>Get more 5-star Google reviews automatically</h2>
            <p className='mt-4 text-gray-700'>PrimeReview AI sends review requests, follows up, responds with AI, and shares your best reviews on social media.</p>
            <div className='mt-6 flex gap-3'>
              <a href='#pricing' className='bg-indigo-600 text-white px-4 py-2 rounded'>See Pricing</a>
              <button onClick={() => setDemoOpen(true)} className='border border-indigo-600 px-4 py-2 rounded text-indigo-600'>Request 5-min Demo</button>
            </div>
          </div>
          <div className='bg-white p-6 rounded shadow'>
            <h3 className='font-semibold'>Sample Dashboard</h3>
            <div className='mt-4 grid grid-cols-2 gap-4'>
              <div className='p-4 bg-gray-50 rounded'>
                <div className='text-sm text-gray-500'>New Reviews (30d)</div>
                <div className='text-2xl font-bold'>24</div>
              </div>
              <div className='p-4 bg-gray-50 rounded'>
                <div className='text-sm text-gray-500'>Avg Rating</div>
                <div className='text-2xl font-bold'>4.6</div>
              </div>
            </div>
          </div>
        </section>

        <section id='features' className='mt-12'>
          <h3 className='text-2xl font-bold'>Features</h3>
          <div className='mt-6 grid md:grid-cols-3 gap-6'>
            <div className='bg-white p-5 rounded shadow'>
              <h4 className='font-semibold'>Automated Requests</h4>
              <p className='text-sm text-gray-600 mt-2'>Send SMS/email after a service automatically.</p>
            </div>
            <div className='bg-white p-5 rounded shadow'>
              <h4 className='font-semibold'>AI Responses</h4>
              <p className='text-sm text-gray-600 mt-2'>Respond to reviews with personalized AI messages.</p>
            </div>
            <div className='bg-white p-5 rounded shadow'>
              <h4 className='font-semibold'>Social Sharing</h4>
              <p className='text-sm text-gray-600 mt-2'>Post positive reviews to social media automatically.</p>
            </div>
          </div>
        </section>

        <section id='pricing' className='mt-12'>
          <h3 className='text-2xl font-bold'>Pricing</h3>
          <div className='mt-6 grid md:grid-cols-3 gap-6'>
            <div className='bg-white p-6 rounded shadow'>
              <div className='text-sm text-gray-500'>Starter</div>
              <div className='text-3xl font-bold mt-2'>$59<span className='text-sm font-medium'>/mo</span></div>
              <ul className='mt-4 text-sm list-disc list-inside text-gray-700'>
                <li>Automated review requests</li>
                <li>2 follow-ups</li>
                <li>Monthly report</li>
              </ul>
            </div>
            <div className='bg-white p-6 rounded shadow border-2 border-indigo-50'>
              <div className='text-sm text-gray-500'>Pro</div>
              <div className='text-3xl font-bold mt-2'>$99<span className='text-sm font-medium'>/mo</span></div>
              <ul className='mt-4 text-sm list-disc list-inside text-gray-700'>
                <li>Everything in Starter</li>
                <li>AI review responses</li>
                <li>Negative review protection</li>
              </ul>
            </div>
            <div className='bg-white p-6 rounded shadow'>
              <div className='text-sm text-gray-500'>Elite</div>
              <div className='text-3xl font-bold mt-2'>$199<span className='text-sm font-medium'>/mo</span></div>
              <ul className='mt-4 text-sm list-disc list-inside text-gray-700'>
                <li>Custom branding</li>
                <li>Multi-location support</li>
                <li>Weekly breakdowns</li>
              </ul>
            </div>
          </div>
        </section>

        <section id='onboarding' className='mt-12 bg-white p-6 rounded shadow'>
          <h3 className='text-2xl font-bold'>Onboarding Template</h3>
          <pre className='mt-2 bg-gray-100 p-3 rounded overflow-auto text-sm'>{onboardingTemplate}</pre>
          <button className='mt-2 px-3 py-2 bg-indigo-600 text-white rounded' onClick={() => copyText(onboardingTemplate)}>Copy Template</button>
        </section>
      </main>

      <footer className='border-t bg-white p-6 text-center text-sm text-gray-600'>
        © {new Date().getFullYear()} PrimeReview AI — All rights reserved
      </footer>

      {demoOpen && (
        <div className='fixed inset-0 bg-black/40 flex items-center justify-center z-50'>
          <div className='bg-white p-6 rounded shadow max-w-md w-full'>
            <h3 className='font-bold text-lg'>Request a 5-min Demo</h3>
            <p className='text-sm mt-2'>We’ll walk you through how PrimeReview AI works in just 5 minutes.</p>
            <button className='mt-4 px-4 py-2 bg-indigo-600 text-white rounded' onClick={() => setDemoOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
