import type { Locale } from './languages';

const chineseDocs = 'https://work.docs.baizhi.cloud';
const github = 'https://github.com/chaitin/MonkeyCode';
const englishReadme = import.meta.env?.PUBLIC_REVIEW_README_URL || 'https://github.com/ctcbyzx/MonkeyAI-EN/blob/docs/monkeyai-english-readme/README.md';
const demoAdmin = 'https://admin.demo.work.baizhi.cloud/';
const consult = 'https://baizhi.cloud/consult';

export const demoServerURL = 'https://demo.work.baizhi.cloud/';

export function isGlobalLocale(locale: Locale) {
  return locale !== 'zh-CN' && locale !== 'zh-TW';
}

export function landingLinks(locale: Locale) {
  if (isGlobalLocale(locale)) {
    const adminUrl = new URL(import.meta.env?.PUBLIC_REVIEW_ADMIN_URL || demoAdmin);
    adminUrl.searchParams.set('lang', locale);
    const consultUrl = new URL(import.meta.env?.PUBLIC_REVIEW_CONSULT_URL || consult);
    consultUrl.searchParams.set('lang', 'en-US');
    consultUrl.searchParams.set('product', 'monkeyai');
    return {
      docs: null,
      github: englishReadme,
      gettingStarted: englishReadme + '#self-host-monkeyai',
      demoAdmin: adminUrl.href,
      webPortal: demoServerURL + '?lang=' + locale,
      consult: consultUrl.href,
    };
  }
  return { docs: chineseDocs, github: github.toLowerCase(), gettingStarted: chineseDocs, demoAdmin, webPortal: demoServerURL, consult };
}

const englishFaqLinks = new Map([
  ['team', englishReadme + '#can-my-team-connect-its-own-ai-models-and-business-tools'],
  ['license', github + '/blob/main/LICENSE'],
  ['sales', landingLinks('en-US').consult],
  ['deployment', englishReadme + '#self-host-monkeyai'],
  ['downloads', englishReadme + '#download-the-client'],
]);

export type FaqAnswerPart = string | { href: string; label: string };

export function faqAnswerParts(answer: string, locale: Locale): FaqAnswerPart[] {
  if (!isGlobalLocale(locale)) return [answer];

  const parts: FaqAnswerPart[] = [];
  let start = 0;
  for (const match of answer.matchAll(/\[([^\]\n]+)\]\[([a-z-]+)\]/g)) {
    const [reference, label, name] = match;
    const href = englishFaqLinks.get(name);
    if (!href) throw new Error('Unknown FAQ link: ' + name);
    parts.push(answer.slice(start, match.index), { href, label });
    start = match.index + reference.length;
  }
  parts.push(answer.slice(start));
  return parts;
}

export function communityCopy(t: (source: string) => string, isGlobal: boolean) {
  if (isGlobal) {
    return {
      buttonLabel: t('加入我们的 Discord'),
      title: 'Discord',
      inviteUrl: 'https://discord.gg/NXdmKKAhSa',
      image: 'discord-invite.png',
      alt: t('Discord 服务器邀请二维码'),
      hint: t('扫码加入 Discord。'),
    };
  }
  const title = t('微信交流群');
  return {
    buttonLabel: title,
    title,
    image: 'wecom-community-qr.png',
    alt: t('微信交流群二维码'),
    hint: t('微信扫码，加入交流群'),
  };
}
