import MapComponent from './MapComponent';

export default function Home() {
  const defaultPickup = [51.505, -0.09]; // Example: London
  const defaultDropoff = [51.51, -0.1]; // Example: Nearby London location

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: 'url(https://picsum.photos/seed/logistics/1920/1080?blur=4)' }} referrerPolicy="no-referrer"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-tight">
            HBA Logistics
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-80">
            "Everything, Everywhere, Digitally."
          </p>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out shadow-lg">
            Get a Quote
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12 text-emerald-400">The Digital Supply Chain Core</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">IoT Integration</h3>
              <p className="text-lg opacity-70">Every vehicle and container is equipped with sensors tracking location, temperature, and vibration (essential for sensitive gear).</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">AI Route Optimization</h3>
              <p className="text-lg opacity-70">Our system recalculates routes in real-time based on traffic, weather, and fuel efficiency.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">Blockchain Documentation</h3>
              <p className="text-lg opacity-70">All Bills of Lading and delivery receipts are stored on a digital ledger to prevent disputes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Service: "The Creator Fleet" */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12 text-emerald-400">Specialized Service: "The Creator Fleet"</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">White-Glove Tech Transport</h3>
              <p className="text-lg opacity-70">Specifically trained drivers for moving K50,000-per-day cameras. We ensure they are padded, climate-controlled, and insured.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">The Revenue-Share Express</h3>
              <p className="text-lg opacity-70">For creators on the 70/30 revenue-share model, HBA Logistics can be bundled as the "official mover," with transport costs deducted directly from the shared revenue pool rather than paid upfront.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How the "Transport Anything" Model Works */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12 text-emerald-400">How the "Transport Anything" Model Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">HBA Micro</h3>
              <p className="text-lg opacity-70">Electric bikes and drones for documents and small electronics.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">HBA Pro</h3>
              <p className="text-lg opacity-70">Specialized vans for creative equipment and medical supplies.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-emerald-500/30 transition-shadow duration-300">
              <h3 className="text-3xl font-semibold mb-4">HBA Heavy</h3>
              <p className="text-lg opacity-70">Flatbeds and cold-chain trucks for industrial and agricultural goods.</p>
            </div>
          </div>
          <p className="text-lg opacity-70 mt-10"><strong>Note on Security:</strong> Every shipment is assigned a unique QR code. The Leaflet map will only mark a "Drop-off Complete" once the recipient scans the code, ensuring the equipment actually reaches the studio and not just the front gate.</p>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12 text-emerald-400">Track Your Shipment</h2>
          <MapComponent pickupCoords={defaultPickup} dropoffCoords={defaultDropoff} />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 bg-gray-900 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} HBA Logistics. All rights reserved.</p>
      </footer>
    </div>
  );
}
