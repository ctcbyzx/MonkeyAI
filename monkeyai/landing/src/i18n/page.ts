import { pageLanguage } from './languages';
import { landingLinks } from './landing-content';
import { translator, type Messages } from './translate';
import groups from './islands.json';

const catalogs = import.meta.glob<Record<string, string>>('./locales/*.json', { eager: true, import: 'default' });

export function pageCopy(slug?: string) {
  const { code } = pageLanguage(slug);
  const messages = catalogs['./locales/' + code + '.json'];
  if (code !== 'zh-CN' && !messages) throw new Error('Missing landing locale: ' + code);
  const isEnglish = code === 'en-US';
  const translate = translator(messages ?? null);
  const t = (source: string) => isEnglish && source === '百智办公' ? 'MonkeyAI' : translate(source);
  function copy(...names: (keyof typeof groups)[]): Messages {
    return messages ? Object.fromEntries(names.flatMap(name => groups[name].map(key => [key, t(key)]))) : null;
  }
  return { t, copy, isEnglish, links: landingLinks(code) };
}
