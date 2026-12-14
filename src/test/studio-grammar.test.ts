import { describe, expect, it } from 'vitest';
import { applyLanguageTool, localFix } from '../../public/studio-grammar.js';

describe('instant travel spelling corrections', () => {
  it('corrects Guarat to Gujarat in package titles', () => {
    expect(localFix('8 Days / 7 Nights Guarat Tour')).toBe('8 Days / 7 Nights Gujarat Tour');
  });
  it('corrects multiple Gujarat spelling variations', () => {
    expect(localFix('Gujrat, Gujarath, Gujurat, Guarat')).toBe('Gujarat, Gujarat, Gujarat, Gujarat');
  });
  it('corrects Stewell to Stepwell', () => {
    expect(localFix('Explore Adalaj Stewell.')).toBe('Explore Adalaj Stepwell.');
  });
  it('corrects Kakaria to Kankaria', () => {
    expect(localFix('Explore Kakaria Lake or the local market.')).toBe('Explore Kankaria Lake or the local market.');
  });
  it('preserves itinerary lines, dates, prices and valid place names', () => {
    expect(localFix('Visit Sabarmati Ashram.\nExplore Adalaj Stewell.\nExplore Kakaria Lake.\n13/11/2026: Rs. 2500'))
      .toBe('Visit Sabarmati Ashram.\nExplore Adalaj Stepwell.\nExplore Kankaria Lake.\n13/11/2026: Rs. 2500');
  });
  it('corrects Amedabad, Maharashrta, and fuzzy pilgrimage typos without touching valid English words', () => {
    expect(localFix('Dwarka Somnath Tour Package from Amedabad')).toBe('Dwarka Somnath Tour Package from Ahmedabad');
    expect(localFix('Maharashrta 3 Jyotirlinga: Trimbakeswar, Bhimashnkar, Grishneswar')).toBe('Maharashtra 3 Jyotirlinga: Trimbakeshwar, Bhimashankar, Grishneshwar');
    expect(localFix('Arrival, Morning Breakfast, Refreshment, Station, Package')).toBe('Arrival, Morning Breakfast, Refreshment, Station, Package');
  });
  it('corrects omission, transposition, doubling, phonetic, merged, and repeated-word typos', () => {
    expect(localFix('Gjuarat and Hamdeabad hotell packge')).toBe('Gujarat and Ahmedabad hotel package');
    expect(localFix('Sightseeng enroute with the the driver perperson')).toBe('Sightseeing en route with the driver per person');
    expect(localFix('Conferm quotaton for 4 passangers on 12/12/2026!')).toBe('Confirm quotation for 4 passengers on 12/12/2026!');
  });
  it('corrects short 3-5 letter itinerary typos (Hav, Dwark, Tmple, Sudma, hotl)', () => {
    const input = [
      'Hav an early breakfast and check-out of the hotel.',
      'Drive from Ahmedabad to Dwarka (approximately 8–9 hours).',
      'Take refreshment and lunch breaks en route.',
      'Arrive in Dwark and check-in at the hotel.',
      'In the evening, visit Dwarkadhish Tmple for darshan.',
      'Explore Gomti Ghat and Sudma Setu.',
      'Return to the hotl.',
    ].join('\n');
    const expected = [
      'Have an early breakfast and check-out of the hotel.',
      'Drive from Ahmedabad to Dwarka (approximately 8–9 hours).',
      'Take refreshment and lunch breaks en route.',
      'Arrive in Dwarka and check-in at the hotel.',
      'In the evening, visit Dwarkadhish Temple for darshan.',
      'Explore Gomti Ghat and Sudama Setu.',
      'Return to the hotel.',
    ].join('\n');
    expect(localFix(input)).toBe(expected);
  });
  it('fixes comma/full-stop spacing, sentence capitalization, and a/an without breaking URLs or dates', () => {
    expect(localFix('Arrive in Dwarka ,drive to hotel.visit temple..')).toBe('Arrive in Dwarka, drive to hotel. Visit temple..');
    expect(localFix('Enjoy a early breakfast at an hotel. Visit yatradham.org on 12.12.2026.')).toBe('Enjoy an early breakfast at a hotel. Visit yatradham.org on 12.12.2026.');
  });
  it('applies LanguageTool grammar/punctuation matches while protecting Indian proper nouns', () => {
    const text = 'Visit Dwarkadhish Temple,drive to hotel';
    const out = applyLanguageTool(text, [
      { offset: 6, length: 11, rule: { id: 'MORFOLOGIK_RULE_EN_GB' }, replacements: [{ value: 'Dwarfish' }] },
      { offset: 24, length: 6, rule: { id: 'COMMA_PARENTHESIS_WHITESPACE' }, replacements: [{ value: ', drive' }] },
    ]);
    expect(out).toBe('Visit Dwarkadhish Temple, drive to hotel');
  });
  it('corrects context-phrase typos like de date -> due date, form -> from, and you booking -> your booking', () => {
    const input = [
      'A 50% deposit of the total package cost is required at the time of booking to confirm your trip.',
      'The remaining 50% must be paid at least 1 day before the trip starts.',
      'We accept payments by bank transfer, credit or debit card, UPI or other secure payment methods.',
      'Failure to pay: if any instalment is not received by the de date, the booking may be cancelled and any amount paid may be forfeited.',
    ].join('\n');
    const expected = input.replace('by the de date', 'by the due date');
    expect(localFix(input)).toBe(expected);
    expect(localFix('Drive form Ahmedabad for you booking; payment must be pay on time.')).toBe('Drive from Ahmedabad for your booking; payment must be paid on time.');
  });
});