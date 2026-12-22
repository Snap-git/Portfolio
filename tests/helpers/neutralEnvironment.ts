export function createNeutralEnvironment() {
  const width = 16;
  const height = 8;
  const header = Buffer.from('#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 8 +X 16\n');
  const scanlines: Buffer[] = [];

  for (let row = 0; row < height; row += 1) {
    scanlines.push(Buffer.from([2, 2, 0, width]));
    for (const channel of [128, 128, 128, 129]) {
      scanlines.push(Buffer.from([128 + width, channel]));
    }
  }

  return Buffer.concat([header, ...scanlines]);
}
