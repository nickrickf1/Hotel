import { UtensilsCrossed } from "lucide-react";
import { menuCategories } from "../data/hotel";

export default function Restaurant() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <UtensilsCrossed className="w-12 h-12 text-amber-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Il Nostro Ristorante</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Scopri i sapori della tradizione italiana rivisitati dal nostro chef. Ingredienti freschi e di stagione per un'esperienza
          culinaria unica.
        </p>
        <p className="text-sm text-gray-400 mt-2">Aperto: 12:00 - 15:00 / 19:00 - 23:00</p>
      </div>

      <div className="space-y-12">
        {menuCategories.map((cat) => (
          <div key={cat.category}>
            <h2 className="text-2xl font-bold text-amber-700 mb-6 border-b-2 border-amber-200 pb-2">
              {cat.category}
            </h2>
            <div className="space-y-4">
              {cat.items.map((item) => (
                <div key={item.name} className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-gray-500 text-sm">{item.description}</p>
                  </div>
                  <span className="text-amber-600 font-bold whitespace-nowrap">&euro; {item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-amber-50 rounded-xl p-6 text-center">
        <p className="text-gray-700">
          <strong>Allergeni e intolleranze:</strong> informate il personale di sala per qualsiasi esigenza alimentare.
        </p>
        <p className="text-gray-500 text-sm mt-2">Coperto: &euro; 2,50 a persona. Servizio incluso.</p>
      </div>
    </div>
  );
}
