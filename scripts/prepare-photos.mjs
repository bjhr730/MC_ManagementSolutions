/**
 * Downloads the site's photography from Unsplash and converts it to WebP.
 *
 *   node scripts/prepare-photos.mjs
 *
 * The files are committed, not fetched at build time, for three reasons: the
 * build must not depend on a third party being up, the content security
 * policy has no img-src for unsplash.com and should not need one, and
 * astro:assets can only generate responsive variants and intrinsic
 * dimensions for an image it has on disk — which is what keeps these from
 * causing layout shift.
 *
 * Unsplash License: free to use, commercial use included, no permission
 * needed. Attribution is not required but is recorded in CREDITS.md anyway.
 *
 * Re-run only when swapping a photo. The ids below are Unsplash photo ids.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const OUT_DIR = 'src/assets/photos';

/**
 * [slug, unsplash photo id, description, aspect, master width?]
 *
 * The aspect is cropped here rather than left to object-fit in the browser.
 * Several of these arrive 1800x2700, and shipping a 2700px-tall file to be
 * displayed as a 16:7 banner means the visitor downloads roughly three times
 * the pixels they are shown.
 *
 * The master width defaults to WIDTH. The svc-* set overrides it: those are
 * painted in a 680px frame and never wider, so a 2400px master would put
 * seven files in the repository at three times the size anything asks for.
 */
const PHOTOS = [
  ['hero', 'photo-1781264896328-c7ce738762fc', 'Three residential houses with driveways and green trees', 16 / 9],
  ['homes-street', 'photo-1782116987589-046f4908e130', 'Row of traditional brick houses along a sidewalk', 16 / 7],
  ['living-room', 'photo-1649083048770-82e8ffd80431', 'A living room with a couch, a chair and a fireplace', 16 / 7],
  ['conversation', 'photo-1573496546038-82f9c39f6365', 'Two people talking and laughing beside a window', 16 / 7],
  ['desk', 'photo-1715670108090-1f7d371f31d6', 'A desk with a laptop, keyboard, glasses and a potted plant', 16 / 7],
  ['keys', 'photo-1741156386380-0236c72eb6f9', 'Holding house keys in front of an entrance', 16 / 7],
  ['numbers', 'photo-1742318592061-15c5f19e1e47', 'A hand holding keys with a house-shaped keychain over coins', 16 / 7],
  ['houses-trees', 'photo-1576375801517-45814f908aa4', 'Brown houses behind trees', 16 / 7],
  ['front-door', 'photo-1601041597271-71988152f98b', 'A brick house with a white wooden front door', 16 / 7],

  /*
    One per service, for the picker on the home page. The slugs match the
    slugs in content/services.ts so the two cannot drift apart silently.
    All seven are new: every photo above is already a page banner, the hero
    or the closing CTA, and reusing one here would show a visitor the same
    picture twice on the same visit.
  */
  ['svc-property-oversight', 'photo-1772313952254-dae19b91854b', 'A large two-storey house with a covered porch', 4 / 3, 1400],
  ['svc-rent-collection', 'photo-1707902665498-a202981fb5ac', 'A person at a desk with a calculator and a notebook', 4 / 3, 1400],
  ['svc-maintenance', 'photo-1676210134188-4c05dd172f89', 'A man working on a pipe inside a wall', 4 / 3, 1400],
  ['svc-tenant-relations', 'photo-1758523416144-d100288c5451', 'Two people talking in a kitchen over breakfast', 4 / 3, 1400],
  ['svc-inspections', 'photo-1793586938427-e8e37441c962', 'A man holding a tablet in a residential street', 4 / 3, 1400],
  ['svc-renewals', 'photo-1664463760781-f159dfe3af30', 'Two people signing a document at a desk', 4 / 3, 1400],
  ['svc-leasing-coordination', 'photo-1758523670991-ee93bc48d81d', 'Two people carrying moving boxes into a home', 4 / 3, 1400],
];

/** Master width. astro:assets derives everything smaller from this. */
const WIDTH = 2400;

await mkdir(OUT_DIR, { recursive: true });

const credits = [
  '# Photography credits',
  '',
  'All photographs are from Unsplash and used under the Unsplash License,',
  'which permits commercial use without permission or attribution. They are',
  'credited here regardless.',
  '',
  'Regenerate with `node scripts/prepare-photos.mjs`.',
  '',
  '| File | Unsplash photo | Description |',
  '| --- | --- | --- |',
];

for (const [slug, id, description, aspect, master = WIDTH] of PHOTOS) {
  /*
    Always fetch at WIDTH, even when the master is smaller. Unsplash returns
    the source at its own aspect, so asking for w=1400 on a 3:2 photo yields
    1400x933 - shorter than the 1050 a 4:3 crop needs - and withoutEnlargement
    then silently capped the crop. Fetching large and resizing down gives the
    crop the pixels it needs.
  */
  const url = `https://images.unsplash.com/${id}?w=${WIDTH}&q=80&fm=jpg&fit=max`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${slug}: ${res.status} ${res.statusText}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());

  // `cover` with a north-ish gravity: these are buildings and hands, and the
  // subject sits above centre far more often than below it.
  const out = await sharp(buf)
    .resize({
      width: master,
      height: Math.round(master / aspect),
      fit: 'cover',
      position: 'centre',
      withoutEnlargement: true,
    })
    .webp({ quality: 78 })
    .toBuffer();

  const meta = await sharp(out).metadata();
  await writeFile(join(OUT_DIR, `${slug}.webp`), out);

  credits.push(`| \`${slug}.webp\` | https://unsplash.com/photos/${id.replace('photo-', '')} | ${description} |`);
  console.log(
    `${slug.padEnd(26)} ${meta.width}x${meta.height}  ${(out.length / 1024).toFixed(0)} KB`
  );
}

await writeFile(join(OUT_DIR, 'CREDITS.md'), credits.join('\n') + '\n');
console.log(`\nWrote ${PHOTOS.length} photos and CREDITS.md to ${OUT_DIR}`);
