'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const SERVICES = [
  { value: 'unterhaltsreinigung', label: 'Unterhaltsreinigung', baseMin: 0.70, baseMax: 1.20 },
  { value: 'bueroeinigung',       label: 'Büroreinigung',       baseMin: 0.80, baseMax: 1.40 },
  { value: 'treppenhausreinigung',label: 'Treppenhausreinigung',baseMin: 0.60, baseMax: 1.00 },
  { value: 'gebaeudereinigung',   label: 'Gebäudereinigung',   baseMin: 0.90, baseMax: 1.60 },
  { value: 'glasreinigung',       label: 'Glasreinigung',      baseMin: 3.00, baseMax: 6.00 },
  { value: 'grundreinigung',      label: 'Grundreinigung',     baseMin: 1.50, baseMax: 2.80 },
];

const FREQUENCIES = [
  { value: 'taeglich',  label: 'Täglich',           discount: 0.75 },
  { value: 'zweimal',   label: '2× pro Woche',      discount: 0.80 },
  { value: 'woechentlich', label: 'Wöchentlich',    discount: 0.85 },
  { value: 'vierzehn',  label: 'Alle 2 Wochen',     discount: 0.92 },
  { value: 'einmalig',  label: 'Einmalig',           discount: 1.00 },
];

export default function PriceCalculator() {
  const [service, setService]     = useState('unterhaltsreinigung');
  const [area, setArea]           = useState(200);
  const [frequency, setFrequency] = useState('woechentlich');
  const [result, setResult]       = useState({ min: 0, max: 0 });

  useEffect(() => {
    const s = SERVICES.find(x => x.value === service)!;
    const f = FREQUENCIES.find(x => x.value === frequency)!;
    setResult({
      min: Math.round(s.baseMin * area * f.discount),
      max: Math.round(s.baseMax * area * f.discount),
    });
  }, [service, area, frequency]);

  const selectedService = SERVICES.find(x => x.value === service)!;
  const selectedFreq    = FREQUENCIES.find(x => x.value === frequency)!;

  return (
    <section className="py-24 md:py-32 bg-gray-50 relative overflow-hidden border-t border-gray-100" id="preisrechner">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)', backgroundSize: '28px 28px' }} aria-hidden="true" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">Preisrechner</span>
          <h2
            className="font-extrabold leading-tight mb-4 text-gray-900"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', textWrap: 'balance' }}
          >
            Was kostet Ihre Reinigung?
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-base" style={{ textWrap: 'pretty' }}>
            Erste Orientierung in Sekunden. Das genaue Festpreisangebot erstellen wir nach kostenloser Besichtigung.
          </p>
        </div>

        {/* Calculator card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-10 shadow-sm">

            {/* Service selector */}
            <div className="mb-8">
              <label className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 block mb-3">Leistung wählen</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SERVICES.map(s => (
                  <button
                    key={s.value}
                    onClick={() => setService(s.value)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold text-left transition-all duration-200 ${
                      service === s.value
                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700 border border-gray-200'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Fläche slider */}
            <div className="mb-8">
              <div className="flex justify-between items-baseline mb-3">
                <label className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400">Fläche</label>
                <span className="text-2xl font-extrabold text-gray-900 tabular-nums">{area.toLocaleString('de-DE')} m²</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min={50}
                  max={3000}
                  step={25}
                  value={area}
                  onChange={e => setArea(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #4BB8F5 0%, #4BB8F5 ${((area - 50) / 2950) * 100}%, #e5e7eb ${((area - 50) / 2950) * 100}%, #e5e7eb 100%)`,
                    accentColor: '#4BB8F5',
                  }}
                />
                <div className="flex justify-between text-xs text-gray-300 mt-2">
                  <span>50 m²</span>
                  <span>3.000 m²</span>
                </div>
              </div>
            </div>

            {/* Häufigkeit */}
            <div className="mb-10">
              <label className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 block mb-3">Häufigkeit</label>
              <div className="flex flex-wrap gap-2">
                {FREQUENCIES.map(f => (
                  <button
                    key={f.value}
                    onClick={() => setFrequency(f.value)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                      frequency === f.value
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 border border-gray-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.15em] text-gray-300 mb-2">
                  {selectedService.label} · {selectedFreq.label} · {area.toLocaleString('de-DE')} m²
                </div>
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-extrabold leading-none tabular-nums"
                    style={{
                      fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                      background: 'linear-gradient(135deg, #4BB8F5 0%, #2DC94E 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {result.min}€ – {result.max}€
                  </span>
                  <span className="text-gray-400 text-sm">netto / Reinigung</span>
                </div>
                <p className="text-gray-300 text-xs mt-2">Richtwert. Festpreis nach kostenloser Objektbesichtigung.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <Link
                  href={`/angebot?service=${selectedService.value}&area=${area}&frequency=${frequency}`}
                  className="btn-primary px-6 py-3 text-sm font-bold whitespace-nowrap"
                >
                  Verbindliches Angebot
                </Link>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-300 text-xs mt-4">
            Alle Preise netto zzgl. 19&nbsp;% MwSt. · Nur für gewerbliche Kunden.
          </p>
        </div>
      </div>
    </section>
  );
}
