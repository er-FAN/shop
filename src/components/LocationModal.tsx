import { type FormEvent, useEffect, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { DeliveryLocation } from '../utils/storage';

interface LocationModalProps {
  isOpen: boolean;
  location: DeliveryLocation;
  onSave: (next: DeliveryLocation) => void;
  onClose: () => void;
}

const QUICK_CITIES: DeliveryLocation[] = [
  { city: 'Tehran', postalCode: '14155' },
  { city: 'New York', postalCode: '10012' },
  { city: 'London', postalCode: 'W1F 8HT' },
  { city: 'Tokyo', postalCode: '150-0001' },
];

export function LocationModal({ isOpen, location, onSave, onClose }: LocationModalProps) {
  const { t, num, cityLabel } = useLanguage();
  const [city, setCity] = useState(location.city);
  const [postalCode, setPostalCode] = useState(location.postalCode);

  useEffect(() => {
    setCity(location.city);
    setPostalCode(location.postalCode);
  }, [location, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanCity = city.trim() || 'New York';
    const cleanPostal = postalCode.trim() || '10012';
    onSave({ city: cleanCity, postalCode: cleanPostal });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.chooseLocation}
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#dfe3dd] bg-white text-[#18201e] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#eceee9] bg-[#f4f5f2] px-5 py-3.5">
          <h2 className="text-base font-bold text-[#0e2a24]">{t.chooseLocation}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLocation}
            className="rounded-lg p-1 text-[#52605b] hover:bg-[#e6e9e4] hover:text-[#18201e]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <p className="text-xs leading-relaxed text-[#52605b]">{t.locationDesc}</p>

          <div className="grid grid-cols-2 gap-2">
            {QUICK_CITIES.map((preset) => (
              <button
                key={preset.city}
                type="button"
                onClick={() => {
                  onSave(preset);
                  onClose();
                }}
                className="flex items-center gap-1.5 rounded-xl border border-[#dfe3dd] bg-[#f4f5f2] px-3 py-2 text-start text-xs font-medium text-[#18201e] transition-colors hover:border-[#0f6e5d] hover:bg-[#e6f3f0]"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0f6e5d]" aria-hidden="true" />
                <span className="truncate">
                  {cityLabel(preset.city)} {num(preset.postalCode)}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-2.5 border-t border-[#eceee9] pt-4">
            <div className="col-span-3">
              <label htmlFor="loc-city" className="block text-xs font-semibold text-[#18201e]">
                {t.cityLabel}
              </label>
              <input
                id="loc-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-2.5 text-sm focus:border-[#0f6e5d] focus:outline-none"
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="loc-zip" className="block text-xs font-semibold text-[#18201e]">
                {t.postalLabel}
              </label>
              <input
                id="loc-zip"
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[#c2cbc5] bg-white px-2.5 text-sm focus:border-[#0f6e5d] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="h-10 w-full rounded-xl bg-[#0f6e5d] text-sm font-bold text-white transition-colors hover:bg-[#0a5447]"
          >
            {t.applyLocation}
          </button>
        </form>
      </div>
    </div>
  );
}
