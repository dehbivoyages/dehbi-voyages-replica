import { describe, expect, it } from 'vitest';
import { sceneForTangierHour } from './Hero';
import { ADDITIONAL_WORLD_CLOCKS, EGYPT_CLOCK, formatClock, formatClockForTimeZone, formatDate, formatHijriDate, formatWorldClock, getDisplayInstant, PARIS_CLOCK, WORLD_CLOCKS } from './TravelClock';
import travelClockSource from './TravelClock.tsx?raw';
import headerSource from './Header.tsx?raw';
import chatBotSource from './ChatBot.tsx?raw';

describe('TravelClock', () => {
  const instant = new Date('2026-09-01T09:23:25.000Z');

  it('displays the real Morocco time without an artificial offset', () => {
    const displayInstant = getDisplayInstant(instant);

    expect(displayInstant.getTime()).toBe(instant.getTime());
    expect(formatClock(displayInstant)).toMatch(/10:23:25/);
    expect(formatDate(displayInstant)).toMatch(/^01-09-2026$/);
    expect(formatHijriDate(displayInstant)).toMatch(/^19-03-1448$/);
    expect(formatClock(displayInstant)).not.toContain('−1 h');
  });

  it('formats the world clocks with a 24-hour display', () => {
    expect(formatWorldClock(instant, 'Europe/Paris')).toMatch(/^11:23:25$/);
    expect(formatWorldClock(instant, 'America/New_York')).toMatch(/^05:23:25$/);
  });

  it('provides the additional synchronized clocks for the second header board', () => {
    expect(WORLD_CLOCKS).toHaveLength(4);
    expect(ADDITIONAL_WORLD_CLOCKS.map((clock) => clock.city)).toEqual(['Bangkok', 'Japon', 'Chili', 'Brésil']);
    expect(ADDITIONAL_WORLD_CLOCKS.map((clock) => clock.code)).toEqual(['BKK', 'TYO', 'SCL', 'BSB']);
    expect(formatWorldClock(instant, 'Asia/Tokyo')).toMatch(/^18:23:25$/);
    expect(formatWorldClock(instant, 'America/Sao_Paulo')).toMatch(/^06:23:25$/);
  });

  it('supports one unified sky-blue theme for the joined clock board', () => {
    expect(travelClockSource).toContain('palm?: boolean');
    expect(travelClockSource).toContain('joined?: boolean');
    expect(travelClockSource).toContain('bg-[#9BDCF8]');
    expect(travelClockSource).not.toContain('bg-[#F6C453]');
  });

  it('uses rounded typography for the board and Courier New for time data', () => {
    expect(travelClockSource).toContain('font-rounded-interface');
    expect(travelClockSource).toContain('font-data-courier');
  });

  it('supports Cairo as the second analog clock timezone without duplicating Paris', () => {
    expect(PARIS_CLOCK).toMatchObject({ label: 'Paris · France', timeZone: 'Europe/Paris' });
    expect(formatClockForTimeZone(instant, PARIS_CLOCK.timeZone)).toMatch(/^11:23:25$/);
    expect(EGYPT_CLOCK).toMatchObject({ label: 'Le Caire · Égypte', timeZone: 'Africa/Cairo' });
    expect(formatClockForTimeZone(instant, EGYPT_CLOCK.timeZone)).toMatch(/^12:23:25$/);
    expect(travelClockSource).toContain('primaryClock?:');
    expect(headerSource).toContain('primaryClock={EGYPT_CLOCK}');
    expect(headerSource).not.toContain('primaryClock={PARIS_CLOCK}');
  });

  it('adds a dark-blue DEHBI VOYAGES logo canopy above the joined clock board', () => {
    expect(headerSource).toContain('Habillage supérieur Dehbi Voyages');
    expect(headerSource).toContain('/manus-storage/dehbi-voyages-logo_d65e39fd.png');
    expect(headerSource).toContain('DEHBI VOYAGES');
    expect(headerSource).toContain('text-[#073B5C]');
    expect(headerSource).not.toContain('Horloges internationales');
  });
});

describe('Tangier hero rotation', () => {
  it.each([
    [0, 'mohammedV'],
    [2, 'mohammedV'],
    [3, 'port'],
    [5, 'port'],
    [6, 'rmilat'],
    [8, 'rmilat'],
    [9, 'saoudienne'],
    [11, 'saoudienne'],
    [12, 'tangierMohammedV'],
    [23, 'rmilat'],
  ] as const)('selects %s for Tangier hour %s', (hour, expectedScene) => {
    expect(sceneForTangierHour(hour)).toBe(expectedScene);
  });
});

describe('Dehbi Assistant', () => {
  it('uses the secure server AI endpoint instead of keyword-only replies', () => {
    expect(chatBotSource).toContain("fetch('/api/assistant/chat'");
    expect(chatBotSource).toContain('Agent IA');
    expect(chatBotSource).not.toContain('Simuler un délai de réponse');
  });
});
