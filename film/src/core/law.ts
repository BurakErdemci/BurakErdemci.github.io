import * as THREE from 'three'

/**
 * Who rules the city. Every face and every edge is drawn in one of eight tones; a law is a palette for those
 * tones. A law starts at one point (the screen its clip escapes from) and grows as a shell with a hard, stepped
 * rim, so the same houses, road and crowd change hands without a single new set. With uLawOn at 0 nothing here runs.
 */
const LAWN = 6
export const LAW = {
  uLawOn: { value: 0 },
  /** Origin and radius of dusk, You're Absolutely Wrong, Merge Conflict, Her Sabah Baştan, Vorathul and the red day that returns. */
  uLawO: { value: Array.from({ length: LAWN }, () => new THREE.Vector4(0, 0, 0, -99)) },
  /** You're Absolutely Wrong is one city twice: 0 not there yet, 1 the sweet shell, 2 what stands under it. */
  uSkin: { value: 0 },
  /** Merge Conflict's border: where it stands (world x), how ragged it is, how much is merged, and a slow clock. */
  uStreet: { value: new THREE.Vector4(1, 1, .25, 0) },
  uSeam: { value: new THREE.Vector4(1156, 4, 0, 0) },
  /** Her Sabah Baştan: world z at which night ends. */
  uDawn: { value: 0 },
  /** The calm before the merge: how far the street has gone out, how many of its windows burn, the world z from which it counts, and how dark it is round everybody who stands in it. */
  uCalm: { value: new THREE.Vector4(0, 1, 940, 0) },
}
const hex = (h: string) => { const n = parseInt(h, 16); return `vec3(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(4)).join(',')})` }
/** ink g1 g2 g3 bone red way acc */
const FACE = [
  /* dusk    */ '0a0a0a 101013 1a1a1e 3b3b41 f4f1ea e8001c d9d5cb e8001c',
  /* sweet   */ '9fe6d2 d3c4fb e6dcff ffc4e2 fffaf0 ff8cc6 ffdcee ffe28c',
  /* wrong   */ '0a0a0a 0a0a0a 141416 1f1f22 f4f1ea e8001c f4f1ea e8001c',
  /* ours    */ '050a30 0a1668 1230c4 2f6bff dcf3ff 2f6bff 5f95ff 7fe3ff',
  /* theirs  */ '260700 641500 c43000 ff6414 ffecc0 ff3a00 ff9038 ffd23a',
  /* merged  */ '1c0640 4c0f92 8c22d0 ff45b8 ffe9f8 ff45b8 ff8fd6 ffd23a',
  /* night   */ '0e1533 151e47 1d2a5e 2f4685 f5ce4b f5ce4b 27366f f5ce4b',
  /* morning */ 'e6dec8 ece5d2 f2ecdd f9f5ea f5ce4b 22305e fdfbf5 f5ce4b',
  /* boss    */ '0a0806 1c1309 c4841a e8a92f fbe9c0 8b3cf0 fdf1d4 8b3cf0',
  /* ours, lights out   */ '010207 030616 050a24 0c1a52 02040f 0c1a52 070e30 0a1644',
  /* theirs, lights out */ '050100 100300 1a0600 3a1002 0a0200 3a1002 220801 300e02',
].map((r) => r.split(' '))
/** Pens per law: for ink edges, and for the grey edges drawn on dark houses. */
const PEN = ['2c2c32 4b4b50', '8a68d0 8a68d0', '0a0a0a e8001c', '030618 7fa8ff', '1a0500 ffa45c', '12032a ff9be0', '5470b4 5470b4', '22305e 22305e', '0a0806 e8a92f', '01020a 15307e', '060100 6a2606'].map((r) => r.split(' '))
export const LAW_GLSL = /* glsl */ `
  uniform float uLawOn, uDawn, uSkin; uniform vec4 uLawO[${LAWN}]; uniform vec4 uSeam, uStreet, uCalm;
  /** Set by a set whose windows go out one by one: its place in the row, 0 the far end. */
  float lawLamp = 0.;
  const vec3 LFACE[${FACE.length * 8}] = vec3[${FACE.length * 8}](${FACE.flat().map(hex).join(',')});
  const vec3 LPEN[${PEN.length * 2}] = vec3[${PEN.length * 2}](${PEN.flat().map(hex).join(',')});
  float lh(float n) { return fract(sin(n * 91.17) * 4371.3); }
  int toneOf(vec3 c) {
    if (c.r > 0.8 && c.g < 0.3) return c.b > 0.5 ? 7 : 5;
    return c.r < 0.08 ? 0 : c.r < 0.2 ? 1 : c.r < 0.45 ? 2 : c.r < 0.8 ? 3 : c.r < 0.935 ? 6 : 4;
  }
  /** Which side of the conflict a point is on: the border jumps from bar to bar, like the lines of a diff. */
  float seamAt(vec3 P) { float b = floor(P.y / 6.0) + floor(P.z / 14.0) * 5.0; return uSeam.x + (lh(b + 3.0) - 0.5) * uSeam.y; }
  // A screen-space print over the whole avenue, including the pens on the crowd.
  vec2 streetPoint(){return gl_FragCoord.xy/uStreet.xy;}
  float waveAt(vec2 st){
    vec2 q = st - vec2(.5,1.-uStreet.z);
    float d = length(q*vec2(1.32,1.0));
    return uSeam.z*1.15 - d + sin(floor(st.y*48.)*3.)*.012;
  }
  vec3 stripe(float x) {
    float q=floor(clamp(x,0.,1.)*32.+.5)/32.;
    vec3 a=vec3(.04,.39,1.), b=vec3(.10,.83,1.), c=vec3(.65,.34,1.);
    vec3 d=vec3(1.,.23,.56), f=vec3(1.,.37,.04), g=vec3(1.,.79,.07);
    return q<.25?mix(a,b,4.*q):q<.44?mix(b,c,(q-.25)/.19):q<.6?mix(c,d,(q-.44)/.16):q<.82?mix(d,f,(q-.6)/.22):mix(f,g,(q-.82)/.18);
  }
  vec3 streetTone(int t){
    vec2 st=streetPoint();
    float r=waveAt(st);
    vec3 dye=stripe(st.x), ink=vec3(.025,.012,.08);
    if(r<.018) return mix(dye,vec3(1.),.58);
    vec3 paper=mix(dye,vec3(1.),.72);
    if(t==6) dye=stripe(.5+(st.x-.5)*clamp(1./max(.21,.61-st.y),1.65,3.8));
    float shine=clamp(1.-abs(r-uStreet.w)*22.,0.,1.)*step(.01,uStreet.w);
    vec3 v=t==0?ink+dye*.14:t==1?ink+dye*.39:t==2?ink+dye*.7:t==4?paper:t==6?mix(dye,vec3(1.),.32):t==7?mix(dye,vec3(1.),.48):dye;
    return mix(v,paper,shine*.5);
  }
  bool mergedAt(){return uSeam.z>0. && waveAt(streetPoint())>=0.;}
  /** 0 the film's own colours, else 1 + row of the palette. edge: distance behind the rim of the newest law. */
  int lawAt(vec3 P, out float edge) {
    int r = 0; edge = 1e4;
    // A fully occupied block has no advancing rim to trace.
    if (uLawO[2].w<=0. && uLawO[1].w>9000.) return uSkin<1.5?2:3;
    if (uLawO[3].w<=0. && uLawO[2].w>9000.) return mergedAt()?6:P.x>seamAt(P)?4:5;
    float jag = (lh(floor(P.x / 11.0) + floor(P.y / 7.0) * 7.0 + floor(P.z / 11.0) * 13.0) - 0.5) * 16.0;
    for (int i = 0; i < ${LAWN}; i++) { float d = uLawO[i].w - distance(P, uLawO[i].xyz) + jag; if (uLawO[i].w > 0.0 && d > 0.0) { r = i + 1; edge = d; } }
    if (r == 0 || r == ${LAWN}) return 0;
    if (r == 1) return 1;
    if (r == 2) return uSkin < 1.5 ? 2 : 3;
    if (r == 3) return mergedAt() ? 6 : P.x > seamAt(P) ? 4 : 5;
    if (r == 4) return P.z < uDawn ? 7 : 8;
    return 9;
  }
  /** The fuse box: the street goes dark block after block, the nearest first. */
  bool outAt(vec3 P) {
    if (uCalm.x <= 0.) return false;
    float b = floor((P.z - uCalm.z) / 13.);
    return uCalm.x >= 1. || uCalm.x * 1.3 > clamp(b / 10., 0., 1.) + .3 * lh(b * 3. + (P.x > uSeam.x ? 7. : 0.));
  }
  vec3 lawFace(vec3 c, vec3 P) {
    float e; int r = lawAt(P, e), t = toneOf(c);
    // In the light of a window stand those next to it.
    if (t == 7 && uCalm.y > .1 && .8 - .8 * (P.z - 945.) / 118. + .16 * lh(floor(P.z / 5.)) < uCalm.y - .1) t = (r == 4 || r == 5) && outAt(P) ? 17 : 7;
    if (t == 17) return LFACE[(r - 1) * 8 + 7];
    if ((r == 4 || r == 5) && outAt(P)) return t == 4 && lawLamp < uCalm.y ? LFACE[(r - 1) * 8 + 4] : LFACE[(r + 5) * 8 + t];
    if (r == 0) return t == 6 ? vec3(0.957, 0.945, 0.918) : t == 7 ? vec3(0.91, 0.0, 0.11) : c;
    if (r==6) return streetTone(t);
    // The rim of a law arrives in its loudest colour.
    if (e < 5.0 && r > 1) return LFACE[(r - 1) * 8 + (e < 2.0 ? 4 : 7)];
    return LFACE[(r - 1) * 8 + t];
  }
  vec3 lawPen(vec3 c, vec3 P) {
    float e; int r = lawAt(P, e), t = toneOf(c);
    if (r == 0) return c;
    if (r==6) return streetTone(t==0?0:t<3?7:t);
    if ((r == 4 || r == 5) && outAt(P)) return t == 0 ? LPEN[(r + 5) * 2] : t < 3 ? LPEN[(r + 5) * 2 + 1] : LFACE[(r + 5) * 8 + t];
    return t == 0 ? LPEN[(r - 1) * 2] : t < 3 ? LPEN[(r - 1) * 2 + 1] : LFACE[(r - 1) * 8 + t];
  }`
