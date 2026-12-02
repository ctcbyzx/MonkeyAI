import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { communityCopy, demoServerURL, faqAnswerParts, landingLinks } from '../src/i18n/landing-content.ts';

test('English routes onboarding and demos without exposing generic Chinese docs', () => {
  const links = landingLinks('en-US');
  assert.equal(links.docs, null);
  assert.equal(links.github, 'https://github.com/ctcbyzx/MonkeyAI/blob/docs/monkeyai-english-readme/README.md');
  assert.equal(links.gettingStarted, links.github + '#self-host-monkeyai');
  assert.equal(links.consult, 'https://baizhi.cloud/consult?lang=en-US&product=monkeyai');
  assert.equal(links.demoAdmin, 'https://admin.demo.work.baizhi.cloud/?lang=en-US');
  assert.equal(demoServerURL, 'https://demo.work.baizhi.cloud/');
});

test('English FAQ link labels lead to the resources named in each answer', async () => {
  const catalog = JSON.parse(await readFile(new URL('../src/i18n/locales/en-US.json', import.meta.url), 'utf8'));
  const links = landingLinks('en-US');
  const answers = Object.values(catalog).flatMap(answer => faqAnswerParts(answer, 'en-US'));
  const destinations = answers.filter(part => typeof part !== 'string').map(({ label, href }) => [label, href]);
  assert.deepEqual(Object.fromEntries(destinations), {
    'Get started on GitHub': links.github + '#can-my-team-connect-its-own-ai-models-and-business-tools',
    'license on GitHub': 'https://github.com/chaitin/MonkeyCode/blob/main/LICENSE',
    'Contact sales': links.consult,
    'Self-host MonkeyAI': links.github + '#self-host-monkeyai',
    'Download the client': links.github + '#download-the-client',
  });
  assert.deepEqual(faqAnswerParts('Read the license.', 'zh-CN'), ['Read the license.']);
  assert.throws(() => faqAnswerParts('[Help][missing]', 'en-US'), /Unknown FAQ link/);
});

test('Simplified Chinese keeps docs and WeChat; English uses a labeled Discord preview', () => {
  const links = landingLinks('zh-CN');
  assert.equal(links.github, 'https://github.com/chaitin/monkeycode');
  assert.equal(links.docs, 'https://work.docs.baizhi.cloud');
  assert.equal(links.gettingStarted, links.docs);
  assert.equal(links.demoAdmin, 'https://admin.demo.work.baizhi.cloud/');
  assert.equal(links.consult, 'https://baizhi.cloud/consult');
  const chinese = communityCopy(source => source, false);
  assert.equal(chinese.buttonLabel, '微信交流群');
  assert.equal(chinese.title, '微信交流群');
  assert.equal(chinese.image, 'wecom-community-qr.png');
  const english = communityCopy(() => assert.fail('Unexpected WeChat translation'), true);
  assert.equal(english.buttonLabel, 'Join our Discord');
  assert.equal(english.title, 'Discord');
  assert.equal(english.inviteUrl, 'https://discord.gg/uxtzhxczH');
  assert.equal(chinese.inviteUrl, undefined);
  assert.match(english.alt, /non-scannable/i);
  assert.match(english.hint, /preview/i);
});
