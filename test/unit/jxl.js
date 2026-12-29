/*!
  SPDX-FileCopyrightText: 2013 Lovell Fuller and others
  SPDX-License-Identifier: Apache-2.0
*/

import { suite, test } from 'node:test';

import sharp from '../../lib/index.js';
import fixtures from '../fixtures/index.js';

const effort = 1;
const loaders = ['jxl'];

suite('JXL', () => {
  test('encode RGB to memory', async (t) => {
    t.plan(19);
    const { data, info } = await sharp(fixtures.inputJpg)
      .jxl({ effort })
      .toBuffer({ resolveWithObject: true });

    t.assert.ok(Buffer.isBuffer(data));
    t.assert.strictEqual(info.format, 'jxl');
    t.assert.strictEqual(info.width, 2725);
    t.assert.strictEqual(info.height, 2225);
    t.assert.strictEqual(info.channels, 3);
    t.assert.strictEqual(info.premultiplied, false);
    t.assert.strictEqual(info.hasAlpha, false);

    const metadata = await sharp(data, { loaders }).metadata();
    t.assert.strictEqual(metadata.format, 'jxl');
    t.assert.strictEqual(metadata.width, 2725);
    t.assert.strictEqual(metadata.height, 2225);
    t.assert.strictEqual(metadata.space, 'srgb');
    t.assert.strictEqual(metadata.channels, 3);
    t.assert.strictEqual(metadata.depth, 'uchar');
    t.assert.strictEqual(metadata.isProgressive, false);
    t.assert.strictEqual(metadata.isPalette, false);
    t.assert.strictEqual(metadata.bitsPerSample, 8);
    t.assert.strictEqual(metadata.hasProfile, true);
    t.assert.strictEqual(metadata.hasAlpha, false);
    t.assert.strictEqual(metadata.orientation, 1);
  });

    test('encode RGB to file', async (t) => {
    t.plan(18);
    const outputFile = fixtures.path('output.rgb.jxl');
    const info = await sharp(fixtures.inputJpg)
      .jxl({ effort })
      .toFile(outputFile);

    t.assert.strictEqual(info.format, 'jxl');
    t.assert.strictEqual(info.width, 2725);
    t.assert.strictEqual(info.height, 2225);
    t.assert.strictEqual(info.channels, 3);
    t.assert.strictEqual(info.premultiplied, false);
    t.assert.strictEqual(info.hasAlpha, false);

    const metadata = await sharp(outputFile, { loaders }).metadata();
    t.assert.strictEqual(metadata.format, 'jxl');
    t.assert.strictEqual(metadata.width, 2725);
    t.assert.strictEqual(metadata.height, 2225);
    t.assert.strictEqual(metadata.space, 'srgb');
    t.assert.strictEqual(metadata.channels, 3);
    t.assert.strictEqual(metadata.depth, 'uchar');
    t.assert.strictEqual(metadata.isProgressive, false);
    t.assert.strictEqual(metadata.isPalette, false);
    t.assert.strictEqual(metadata.bitsPerSample, 8);
    t.assert.strictEqual(metadata.hasProfile, true);
    t.assert.strictEqual(metadata.hasAlpha, false);
    t.assert.strictEqual(metadata.orientation, 1);
  });

  test('high bitdepth encoding', async (t) => {
    t.plan(3);
    const data = await sharp(fixtures.inputJpg)
      .resize(16)
      .toColorspace('rgb16')
      .jxl({ effort, bitdepth: 10 })
      .toBuffer();

    const metadata = await sharp(data, { loaders }).metadata();
    t.assert.strictEqual(metadata.format, 'jxl');
    t.assert.strictEqual(metadata.depth, 'ushort');
    t.assert.strictEqual(metadata.bitsPerSample, 10);
  });

  test('progressive encoding', async (t) => {
    t.plan(1);
    const sequential = await sharp(fixtures.inputJpg)
      .resize(16)
      .jxl({ effort })
      .toBuffer();
    const progressive = await sharp(fixtures.inputJpg)
      .resize(16)
      .jxl({ effort, progressive: true })
      .toBuffer();
    t.assert.ok(progressive.length > sequential.length);
  });

  test('encode RGBA to memory', async (t) => {
    t.plan(19);
    const { data, info } = await sharp(fixtures.inputPngRGBWithAlpha)
      .jxl({ effort })
      .toBuffer({ resolveWithObject: true });

    t.assert.ok(Buffer.isBuffer(data));
    t.assert.strictEqual(info.format, 'jxl');
    t.assert.strictEqual(info.width, 2725);
    t.assert.strictEqual(info.height, 2225);
    t.assert.strictEqual(info.channels, 4);
    t.assert.strictEqual(info.premultiplied, false);
    t.assert.strictEqual(info.hasAlpha, true);

    const metadata = await sharp(data, { loaders }).metadata();
    t.assert.strictEqual(metadata.format, 'jxl');
    t.assert.strictEqual(metadata.width, 2725);
    t.assert.strictEqual(metadata.height, 2225);
    t.assert.strictEqual(metadata.space, 'srgb');
    t.assert.strictEqual(metadata.channels, 4);
    t.assert.strictEqual(metadata.depth, 'uchar');
    t.assert.strictEqual(metadata.isProgressive, false);
    t.assert.strictEqual(metadata.isPalette, false);
    t.assert.strictEqual(metadata.bitsPerSample, 8);
    t.assert.strictEqual(metadata.hasProfile, true);
    t.assert.strictEqual(metadata.hasAlpha, true);
    t.assert.strictEqual(metadata.orientation, 1);
  });

  test('encode RGBA to file', async (t) => {
    t.plan(18);
    const outputFile = fixtures.path('output.rgba.jxl');
    const info = await sharp(fixtures.inputPngRGBWithAlpha)
      .jxl({ effort })
      .toFile(outputFile);

    t.assert.strictEqual(info.format, 'jxl');
    t.assert.strictEqual(info.width, 2725);
    t.assert.strictEqual(info.height, 2225);
    t.assert.strictEqual(info.channels, 4);
    t.assert.strictEqual(info.premultiplied, false);
    t.assert.strictEqual(info.hasAlpha, true);

    const metadata = await sharp(outputFile, { loaders }).metadata();
    t.assert.strictEqual(metadata.format, 'jxl');
    t.assert.strictEqual(metadata.width, 2725);
    t.assert.strictEqual(metadata.height, 2225);
    t.assert.strictEqual(metadata.space, 'srgb');
    t.assert.strictEqual(metadata.channels, 4);
    t.assert.strictEqual(metadata.depth, 'uchar');
    t.assert.strictEqual(metadata.isProgressive, false);
    t.assert.strictEqual(metadata.isPalette, false);
    t.assert.strictEqual(metadata.bitsPerSample, 8);
    t.assert.strictEqual(metadata.hasProfile, true);
    t.assert.strictEqual(metadata.hasAlpha, true);
    t.assert.strictEqual(metadata.orientation, 1);
  });

  test('encode RGB lossless', async (t) => {
    t.plan(1);
    const lossless = await sharp(fixtures.inputPng)
      .jxl({ effort, lossless: true })
      .toBuffer();
    const lossy = await sharp(fixtures.inputPng)
      .jxl({ effort })
      .toBuffer();
    t.assert.notStrictEqual(lossless.length, lossy.length);
  });

  test('encode RGBA lossless', async (t) => {
    t.plan(1);
    const lossless = await sharp(fixtures.inputPngRGBWithAlpha)
      .jxl({ effort, lossless: true })
      .toBuffer();
    const lossy = await sharp(fixtures.inputPngRGBWithAlpha)
      .jxl({ effort })
      .toBuffer();
    t.assert.notStrictEqual(lossless.length, lossy.length);
  });

  test('called without options does not throw an error', (t) => {
    t.plan(1);
    t.assert.doesNotThrow(() => {
      sharp().jxl();
    });
  });
  test('valid distance does not throw an error', (t) => {
    t.plan(1);
    t.assert.doesNotThrow(() => {
      sharp().jxl({ distance: 2.3 });
    });
  });
  test('invalid distance should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ distance: 15.1 });
    });
  });
  test('non-numeric distance should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ distance: 'fail' });
    });
  });
  test('valid quality > 30 does not throw an error', (t) => {
    t.plan(2);
    const s = sharp();
    t.assert.doesNotThrow(() => {
      s.jxl({ quality: 80 });
    });
    t.assert.strictEqual(s.options.jxlDistance, 1.9);
  });
  test('valid quality < 30 does not throw an error', (t) => {
    t.plan(2);
    const s = sharp();
    t.assert.doesNotThrow(() => {
      s.jxl({ quality: 20 });
    });
    t.assert.strictEqual(s.options.jxlDistance, 9.066666666666666);
  });
  test('valid quality does not throw an error', (t) => {
    t.plan(1);
    t.assert.doesNotThrow(() => {
      sharp().jxl({ quality: 80 });
    });
  });
  test('invalid quality should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ quality: 101 });
    });
  });
  test('non-numeric quality should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ quality: 'fail' });
    });
  });
  test('valid decodingTier does not throw an error', (t) => {
    t.plan(1);
    t.assert.doesNotThrow(() => {
      sharp().jxl({ decodingTier: 2 });
    });
  });
  test('invalid decodingTier should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ decodingTier: 5 });
    });
  });
  test('non-numeric decodingTier should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ decodingTier: 'fail' });
    });
  });
  test('invalid bitdepth should throw an error', (t) => {
    t.plan(2);
    t.assert.throws(
      () => sharp().jxl({ bitdepth: 9 }),
      /Expected one of: 8, 10, 12, 16 for bitdepth but received 9 of type number/
    );
    t.assert.throws(
      () => sharp().jxl({ bitdepth: 'fail' }),
      /Expected one of: 8, 10, 12, 16 for bitdepth but received fail of type string/
    );
  });
  test('valid lossless does not throw an error', (t) => {
    t.plan(1);
    t.assert.doesNotThrow(() => {
      sharp().jxl({ lossless: true });
    });
  });
  test('non-boolean lossless should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(
      () => sharp().jxl({ lossless: 'fail' }),
      /Expected boolean for jxlLossless but received fail of type string/
    );
  });
  test('non-boolean progressive should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(
      () => sharp().jxl({ progressive: 'fail' }),
      /Expected boolean for jxlProgressive but received fail of type string/
    );
  });
  test('valid effort does not throw an error', (t) => {
    t.plan(1);
    t.assert.doesNotThrow(() => {
      sharp().jxl({ effort: 6 });
    });
  });
  test('out of range effort should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ effort: 10 });
    });
  });
  test('invalid effort should throw an error', (t) => {
    t.plan(1);
    t.assert.throws(() => {
      sharp().jxl({ effort: 'fail' });
    });
  });
  test('invalid loop throws', (t) => {
    t.plan(2);
    t.assert.throws(() => {
      sharp().jxl({ loop: -1 });
    });
    t.assert.throws(() => {
      sharp().jxl({ loop: 65536 });
    });
  });
  test('invalid delay throws', (t) => {
    t.plan(2);
    t.assert.throws(() => {
      sharp().jxl({ delay: -1 });
    });
    t.assert.throws(() => {
      sharp().jxl({ delay: [65536] });
    });
  });

  suite('animated', () => {
    test('should read animated image', async (t) => {
      t.plan(5);
      const { format, pages, pageHeight, loop, delay } = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders }).metadata();
      t.assert.strictEqual(format, 'jxl');
      t.assert.strictEqual(pages, 30);
      t.assert.strictEqual(pageHeight, 80);
      t.assert.strictEqual(loop, 0);
      t.assert.deepStrictEqual(delay, Array(30).fill(30));
    });
    test('should repeat a single delay for all frames', async (t) => {
      t.plan(1);
      const data = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders })
        .jxl({ delay: 100 })
        .toBuffer();
      const updated = await sharp(data, { animated: true, loaders }).metadata();

      t.assert.deepStrictEqual(updated.delay, Array(updated.pages).fill(100));
    });
    test('should limit animation loop', async (t) => {
      t.plan(1);
      const data = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders })
        .jxl({ loop: 3 })
        .toBuffer();
      const updated = await sharp(data, { animated: true, loaders }).metadata();

      t.assert.strictEqual(updated.loop, 3);
    });
    test('should change delay between frames', async (t) => {
      t.plan(1);
      const original = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders }).metadata();

      const expectedDelay = [...Array(original.pages).fill(40)];
      const data = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders })
        .jxl({ delay: expectedDelay })
        .toBuffer();
      const updated = await sharp(data, { animated: true, loaders }).metadata();

      t.assert.deepStrictEqual(updated.delay, expectedDelay);
    });
    test('should preserve delay between frames', async (t) => {
      t.plan(1);
      const data = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders })
        .jxl()
        .toBuffer();
      const updated = await sharp(data, { animated: true, loaders }).metadata();

      t.assert.deepStrictEqual(updated.delay, Array(30).fill(30));
    });
    test('should round trip to file', async (t) => {
      t.plan(3);
      const output = fixtures.path('output.animated.jxl');
      await sharp(fixtures.inputJxlAnimated, { animated: true, loaders }).jxl({ loop: 3 }).toFile(output);
      const { pages, loop, delay } = await sharp(output, { animated: true, loaders }).metadata();
      t.assert.strictEqual(pages, 30);
      t.assert.strictEqual(loop, 3);
      t.assert.deepStrictEqual(delay, Array(30).fill(30));
    });
    test('should resize animated image to page height', async (t) => {
      t.plan(2);
      const data = await sharp(fixtures.inputJxlAnimated, { animated: true, loaders })
        .resize({ height: 40 })
        .jxl({ effort: 1 })
        .toBuffer();
      const updated = await sharp(data, { animated: true, loaders }).metadata();

      t.assert.strictEqual(updated.height, 40 * 30);
      t.assert.strictEqual(updated.pageHeight, 40);
    });
  });
});
