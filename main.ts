import { mkdirSync, openSync, writeSync, fsyncSync, closeSync, renameSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = `The generator coughed and went still, and the street found its own quiet: a radio two compounds over, a pot lid set down, the lagoon at the end of the lane.

You were still here. Through every sentence, to the full stop, you waited, the way a neighbour waits at the gate until the visitor is safely in. Thank you.

I left the chair in the shade. It is still cool.
`;

mkdirSync(out, { recursive: true });
const tmp = join(out, '.entry.txt.tmp');
const fd = openSync(tmp, 'w');
writeSync(fd, text, null, 'utf8');
fsyncSync(fd);
closeSync(fd);
renameSync(tmp, join(out, 'entry.txt'));
