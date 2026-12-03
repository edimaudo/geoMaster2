import countryData from '../../assets/countries.json';

export interface CountryRecord {
  code: string;
  name: string;
  capital: string;
  gdp: string;
  pop: string;
  beer: string;
}

export type QuizModeId = 'country' | 'flag' | 'capital' | 'guesser';

export const COUNTRIES = countryData.countries as CountryRecord[];

export const QUIZ_MODES: Array<{
  id: QuizModeId;
  title: string;
}> = [
  { id: 'country', title: 'Country' },
  { id: 'flag', title: 'Flag' },
  { id: 'capital', title: 'Capital' },
  { id: 'guesser', title: 'Guesser' },
];

/** Return the country's platform-rendered flag emoji without a remote asset request. */
export function countryFlagEmoji(countryCode: string): string {
  const code = countryCode.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return '🏳️';
  const base = 0x1f1e6 - 65;
  return String.fromCodePoint(...Array.from(code, (character) => base + character.charCodeAt(0)));
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export function buildQuizQuestions(
  mode: QuizModeId,
  count = 7,
  random: () => number = Math.random,
): Array<{ correct: CountryRecord; options: CountryRecord[] }> {
  if (!Number.isInteger(count) || count < 1 || count > COUNTRIES.length) {
    throw new RangeError(`Question count must be between 1 and ${COUNTRIES.length}.`);
  }
  if (!QUIZ_MODES.some((item) => item.id === mode)) {
    throw new Error(`Unsupported quiz mode: ${mode}`);
  }

  const selected = shuffle(COUNTRIES, random).slice(0, count);
  return selected.map((correct) => {
    const distractors = shuffle(COUNTRIES.filter((item) => item.code !== correct.code), random).slice(0, 3);
    return { correct, options: shuffle([correct, ...distractors], random) };
  });
}
