export default function EbookLibraryWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <section className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            Unlimited eBooks, One Simple Subscription
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Access my complete library of eBooks for one affordable monthly fee.
            New titles are added regularly.
          </p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-8">Monthly Membership</h2>
        <div className="bg-white rounded-3xl shadow-xl border p-10 text-center max-w-2xl mx-auto">
          <div className="text-6xl font-bold mb-2">$9.99</div>
          <p className="text-gray-600 mb-8">per month</p>
          <ul className="space-y-3 text-left max-w-md mx-auto mb-10 text-gray-700">
            <li>✔ Unlimited access to all eBooks</li>
            <li>✔ New books added every month</li>
            <li>✔ Instant download access</li>
            <li>✔ Cancel anytime</li>
          </ul>
          <button className="px-10 py-4 bg-black text-white rounded-2xl shadow-lg">
            Subscribe Now
          </button>
        </div>
      </section>
    </div>
  );
}