import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FORECAST_TEXT } from './src/forecast.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), FORECAST_TEXT, 'utf8');
