import { Link } from "react-router-dom";
import { Star, Wifi, Car, UtensilsCrossed, Clock, MapPin } from "lucide-react";
import { hotelInfo } from "../data/hotel";

const featureIcons = [Star, Wifi, MapPin, UtensilsCrossed, Car, Clock];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative h-[70vh] min-h-[400px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&h=800&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{hotelInfo.name}</h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">{hotelInfo.tagline}</p>
          <Link
            to="/camere"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Prenota Ora
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Benvenuti</h2>
        <p className="text-gray-600 text-lg leading-relaxed">{hotelInfo.description}</p>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">I Nostri Servizi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotelInfo.features.map((feature, i) => {
              const Icon = featureIcons[i];
              return (
                <div key={i} className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow">
                  <Icon className="w-10 h-10 text-amber-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Pronto per il tuo soggiorno?</h2>
        <p className="text-gray-600 mb-8">Scopri le nostre camere e prenota la tua esperienza unica.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/camere"
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Vedi le Camere
          </Link>
          <Link
            to="/ristorante"
            className="border-2 border-amber-600 text-amber-600 hover:bg-amber-50 font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Scopri il Menu
          </Link>
        </div>
      </section>
    </div>
  );
}
