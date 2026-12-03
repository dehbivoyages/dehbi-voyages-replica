import { describe, expect, it } from 'vitest';
import { spiritualSectionCopy, spiritualTrips } from './SpiritualTrips';
import componentSource from './SpiritualTrips.tsx?raw';

const arabicText = /[\u0600-\u06FF]/;

describe('SpiritualTrips Arabic presentation', () => {
  it('provides the complete Arabic section copy', () => {
    expect(spiritualSectionCopy).toMatchObject({
      title: 'الرحلات الروحانية والدينية',
      subtitle: 'تجارب إيمانية مع مرافقة احترافية',
      reserve: 'احجز الآن',
      closeVideo: 'إغلاق الفيديو',
    });
  });

  it('keeps all three spiritual offers and their content in Arabic', () => {
    expect(spiritualTrips).toHaveLength(3);
    expect(spiritualTrips.every((trip) => arabicText.test(trip.title))).toBe(true);
    expect(spiritualTrips.every((trip) => arabicText.test(trip.description))).toBe(true);
    expect(spiritualTrips.every((trip) => trip.features.length === 4)).toBe(true);
    expect(spiritualTrips.every((trip) => trip.features.every((feature) => arabicText.test(feature)))).toBe(true);
    expect(spiritualTrips.every((trip) => trip.videoUrl.endsWith('.mp4'))).toBe(true);
  });

  it('keeps the section background white and limits Palm Green to the cards', () => {
    expect(componentSource).toContain('spiritual-arabic-section bg-white');
    expect(componentSource).toContain('!border-[#2F6B4F] !bg-[#2F6B4F]');
    expect(componentSource).toContain('text-white mb-3');
  });
});
