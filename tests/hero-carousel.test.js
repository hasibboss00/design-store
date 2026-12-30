// Pure pose-function tests for the v58 hero cylinder carousel.
const fs = require('fs');
const assert = require('assert');
const src = fs.readFileSync(__dirname + '/../public/app.js', 'utf8');
const body = src.split('/* reelPose:start */')[1].split('/* reelPose:end */')[0];
const reelPose = (0,eval)(body + '; reelPose');
const scene = { radius: 520, scale: 0.92 };
// far centre card: x 0, z -radius, fully visible
let p = reelPose(0, 1, { slotAngle: 0, ...scene });
assert(Math.abs(p.x) < 0.01 && Math.abs(p.z + 520) < 0.01 && p.appear > 0.99 && !p.behindCamera);
// nearest card is behind camera and hidden
p = reelPose(0, 1, { slotAngle: 180, ...scene });
assert(p.behindCamera && p.appear === 0);
// side cards mirror each other
const l = reelPose(0, 1, { slotAngle: 45, ...scene });
const r = reelPose(0, 1, { slotAngle: 315, ...scene });
assert(Math.abs(l.x + r.x) < 0.01 && Math.abs(l.z - r.z) < 0.01);
// formation 0: waiting stack invisible
p = reelPose(0, 0, { slotAngle: 90, ...scene });
assert(p.appear === 0);
// rotation moves the far card sideways
p = reelPose(30, 1, { slotAngle: 0, ...scene });
assert(p.x < -200 && p.appear > 0.5);
console.log('hero-carousel pose tests ok');
