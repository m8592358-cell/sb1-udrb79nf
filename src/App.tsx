import { Twitter, Linkedin, Instagram, Facebook, MessageCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [showChat, setShowChat] = useState(false);

  const handleTryItOut = () => {
    setShowChat(true);
  };

  useEffect(() => {
    if (showChat) {
      window.VG_CONFIG = {
        ID: "UMFmuPylmivY0oh89OZI",
        region: 'na',
        render: 'full-width',
        stylesheets: [
          "https://vg-bunny-cdn.b-cdn.net/vg_live_build/styles.css",
        ],
      };

      const script = document.createElement("script");
      script.src = "https://vg-bunny-cdn.b-cdn.net/vg_live_build/vg_bundle.js";
      script.defer = true;
      document.body.appendChild(script);

      return () => {
        const container = document.getElementById('VG_OVERLAY_CONTAINER');
        if (container) {
          container.innerHTML = '';
        }
        script.remove();
      };
    }
  }, [showChat]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-12">
        <div className="max-w-5xl w-full">
          <div className="text-center space-y-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="text-gray-900">Hey </span>
              <span className="text-yellow-500">Ayush Garg</span>
              <span className="text-gray-900">,</span>
            </h1>

            <div className="w-24 h-1 bg-yellow-500 mx-auto"></div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              I built a tool that <span className="text-yellow-500">captures leads while you sleep</span>
            </h2>

            <div className="bg-white rounded-3xl shadow-xl p-12 md:p-16 max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl lg:text-3xl text-gray-800 leading-relaxed mb-10">
                It's a robot that talks to your customers on your site, answers questions, and helps them get exactly what they want - <span className="font-bold">and it never sleeps</span>
              </p>

              <button
                onClick={handleTryItOut}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold text-xl px-10 py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3 mx-auto"
              >
                Try it out
                <MessageCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8">
              <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {showChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl relative w-full max-w-lg" style={{ height: '600px' }}>
            <button
              onClick={() => setShowChat(false)}
              className="absolute -top-3 -right-3 bg-gray-900 text-white rounded-full p-2 hover:bg-gray-800 transition-colors z-10 shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <div id="VG_OVERLAY_CONTAINER" className="w-full h-full rounded-2xl overflow-hidden"></div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
