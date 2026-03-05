import { Hotel, MapPin, Phone, Mail } from "lucide-react";
import { hotelInfo } from "../data/hotel";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-amber-500 font-bold text-lg mb-4">
              <Hotel className="w-6 h-6" />
              {hotelInfo.name}
            </div>
            <p className="text-sm text-gray-400">{hotelInfo.tagline}</p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contatti</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                {hotelInfo.address}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                {hotelInfo.phone}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                {hotelInfo.email}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Orari</h3>
            <div className="space-y-2 text-sm">
              <p>Check-in: dalle {hotelInfo.checkIn}</p>
              <p>Check-out: entro le {hotelInfo.checkOut}</p>
              <p>Reception: 24h / 7 giorni</p>
              <p>Ristorante: 12:00 - 15:00 / 19:00 - 23:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {hotelInfo.name}. Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  );
}
