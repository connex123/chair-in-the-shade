import { mkdirSync, openSync, writeSync, fsyncSync, closeSync, renameSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = `The generator coughed and went still, and the street leaned in to hear what was left: a radio two compounds over, a pot lid set down, the lagoon at the end of the lane.

You were still here. Through every sentence, to the full stop, you waited, the way a neighbour waits at the gate until the visitor is safely in. Thank you.

The chair is out in the shade. The rain has finished on the zinc, and the ground smells of wet laterite. Sit. I kept a plate back under a cloth, for whoever is still on the road.
`;

mkdirSync(out, { recursive: true });
const tmp = join(out, '.entry.txt.tmp');
const fd = openSync(tmp, 'w');
writeSync(fd, text, null, 'utf8');
fsyncSync(fd);
closeSync(fd);
renameSync(tmp, join(out, 'entry.txt'));
