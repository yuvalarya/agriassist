
import React from 'react';
import { ICONS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Marketplace: React.FC = () => {
  const { t } = useLanguage();

  const products = [
    {
      id: '1',
      name: 'Premium Basmati Rice',
      farmer: 'Rajesh Kumar',
      price: '₹120/kg',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600&h=400',
      location: 'Punjab'
    },
    {
      id: '2',
      name: 'Organic Sona Masuri',
      farmer: 'Anita Singh',
      price: '₹65/kg',
      image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=600&h=400',
      location: 'West Bengal'
    },
    {
      id: '3',
      name: 'Standard Ponni Rice',
      farmer: 'Vikram Sahay',
      price: '₹55/kg',
      image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&q=80&w=600&h=400',
      location: 'Tamil Nadu'
    },
    {
      id: '4',
      name: 'Traditional Red Rice',
      farmer: 'Maria Joseph',
      price: '₹95/kg',
      image: 'https://images.unsplash.com/photo-1511201121016-d44692740268?auto=format&fit=crop&q=80&w=600&h=400',
      location: 'Kerala'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold font-display text-stone-900 mb-4">{t.market.title}</h2>
          <p className="text-lg text-stone-600">{t.market.subtitle}</p>
        </div>
        <div className="flex space-x-4">
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
            {t.market.listCrop}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all">
            <div className="aspect-[4/3] relative overflow-hidden">
              <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-stone-800 shadow-sm">
                {product.location}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-stone-900 text-lg mb-1">{product.name}</h3>
              <p className="text-stone-500 text-sm mb-4">{t.market.grownBy} {product.farmer}</p>
              <div className="flex items-center justify-between">
                <span className="text-emerald-700 font-bold text-xl">{product.price}</span>
                <button className="bg-stone-100 p-2 rounded-lg text-stone-600 hover:bg-emerald-600 hover:text-white transition-colors">
                  <ICONS.Market className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-stone-50 border border-stone-200 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-shrink-0 w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center">
            <ICONS.Tractor className="w-12 h-12 text-amber-600" />
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-stone-900 mb-2">{t.market.conceptTitle}</h3>
          <p className="text-stone-600 leading-relaxed">{t.market.conceptDesc}</p>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
