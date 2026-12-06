// One date, one doom, one RSVP.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "The world ends on Friday 13 August 2027, when every calendar app sends a reminder for an event nobody created and humanity RSVPs 'maybe'.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
