import assert from 'node:assert/strict';
import test from 'node:test';
import { posts } from '../../content/blog/index.ts';
import { articleAppCtas, splitBeforeHeading } from '../../content/blog/appCtas.ts';

for (const [slug, cta] of Object.entries(articleAppCtas)) {
  test(`app card has a real spot in the article: ${slug}`, () => {
    const post = posts.find(p => p.slug === slug);
    assert.ok(post, 'unknown article');
    const [before, after] = splitBeforeHeading(post.content, cta.beforeHeading);
    assert.ok(after?.trimStart().startsWith(`## ${cta.beforeHeading}`));
    assert.equal(before + after, post.content);
  });
}

test('articles without a card stay whole', () => {
  assert.deepEqual(splitBeforeHeading('a\n\n## B\nc'), ['a\n\n## B\nc', null]);
  assert.deepEqual(splitBeforeHeading('a\n\n## B\nc', 'Missing'), ['a\n\n## B\nc', null]);
});
