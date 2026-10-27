/*!
  SPDX-FileCopyrightText: 2013 Lovell Fuller and others
  SPDX-License-Identifier: Apache-2.0
*/

const { suite, test } = require('node:test');

const fs = require('node:fs/promises');

const sharp = require('../../');
const fixtures = require('../fixtures');
const { buildPlatformArch } = require('../../dist/libvips.cjs');

suite('Trusted loaders', () => {
  test('Provides default list', (t) => {
    if (buildPlatformArch() === 'wasm32') {
      return t.skip();
    }
    t.plan(2);
    t.assert.equal(sharp.loaders.trusted.length, 5);
    t.assert.deepEqual(sharp.loaders.trusted, [
      'gif',
      'heif',
      'jpeg',
      'png',
      'webp'
    ]);
  });

  test('Can block WebP file input', async (t) => {
    t.plan(1);
    await t.assert.rejects(
      sharp(fixtures.inputWebP, { loaders: ['jpeg'] }).toBuffer(),
      /Input format webp is not in list of trusted loaders/
    );
  });

  test('Can block WebP Stream input', async (t) => {
    t.plan(1);
    const fd = await fs.open(fixtures.inputWebP);
    const readable = fd.createReadStream();
    const transform = sharp({ loaders: ['png'] });
    readable.pipe(transform);
    await t.assert.rejects(
      () => transform.toBuffer(),
      /Input format webp is not in list of trusted loaders/
    );
  });

  test('Can block WebP Buffer input', async (t) => {
    t.plan(1);
    const buffer = await fs.readFile(fixtures.inputWebP);
    await t.assert.rejects(
      () => sharp(buffer, { loaders: ['heif'] }).toBuffer(),
      /Input format webp is not in list of trusted loaders/
    );
  });

  test('Handles empty loaders', async (t) => {
    t.plan(1);
    await t.assert.rejects(
      sharp(fixtures.inputWebP, { loaders: [] }).toBuffer(),
      /Input format webp is not in list of trusted loaders/
    );
  });

  test('Handles invalid loaders', (t) => {
    t.plan(1);
    t.assert.throws(
      () => sharp({ loaders: 'fail' }),
      /Expected array containing one or more of: gif, heif, jpeg, jxl, png, svg, tiff, vips, webp, dcraw, fits, magick, openslide, pdf, ppm, qoi, rad/
    );
  });

  test('Handles invalid format within loaders', (t) => {
    t.plan(1);
    t.assert.throws(
      () => sharp({ loaders: ['fail'] }),
      /Expected array containing one or more of: gif, heif, jpeg, jxl, png, svg, tiff, vips, webp, dcraw, fits, magick, openslide, pdf, ppm, qoi, rad/
    );
  });
});
