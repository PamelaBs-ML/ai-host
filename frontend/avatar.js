import * as THREE from 'three';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(devicePixelRatio);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 1.6, 4.5);
camera.lookAt(0, 1.2, 0);

// Lighting
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const dir = new THREE.DirectionalLight(0x88ccff, 1.2);
dir.position.set(2, 4, 3);
scene.add(dir);
const fill = new THREE.DirectionalLight(0xff8844, 0.4);
fill.position.set(-3, 1, 2);
scene.add(fill);

// ── Materials ──────────────────────────────────────────────
const skinMat   = new THREE.MeshLambertMaterial({ color: 0xfad4b4 });
const dressMat  = new THREE.MeshLambertMaterial({ color: 0xcc3377 });
const skirtMat  = new THREE.MeshLambertMaterial({ color: 0xcc3377 });
const hairMat   = new THREE.MeshLambertMaterial({ color: 0x1a0a00 });
const eyeMat    = new THREE.MeshLambertMaterial({ color: 0x2244aa });
const lashMat   = new THREE.MeshLambertMaterial({ color: 0x000000 });
const mouthMat  = new THREE.MeshLambertMaterial({ color: 0xcc2244 });
const blushMat  = new THREE.MeshLambertMaterial({ color: 0xffaaaa, transparent: true, opacity: 0.45 });
const whiteMat  = new THREE.MeshLambertMaterial({ color: 0xffffff });
const heelMat   = new THREE.MeshLambertMaterial({ color: 0x880022 });

function box(w, h, d, mat, x=0, y=0, z=0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}
function sphere(r, mat, x=0, y=0, z=0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
  m.position.set(x, y, z);
  return m;
}

// ── Avatar root ────────────────────────────────────────────
const avatar = new THREE.Group();
scene.add(avatar);

// Torso — narrower waist, feminine silhouette
const torso = new THREE.Mesh(
  new THREE.CylinderGeometry(0.26, 0.22, 0.88, 12),
  dressMat
);
torso.position.set(0, 1.08, 0);
avatar.add(torso);

// Bust
const bustL = sphere(0.13, dressMat, -0.13, 1.32, 0.1);
const bustR = sphere(0.13, dressMat,  0.13, 1.32, 0.1);
avatar.add(bustL, bustR);

// Neck — slender
const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.2, 10), skinMat);
neck.position.set(0, 1.56, 0);
avatar.add(neck);

// Head — slightly rounder / softer
const head = new THREE.Group();
head.position.set(0, 1.82, 0);
avatar.add(head);

const skull = new THREE.Mesh(new THREE.SphereGeometry(0.27, 20, 16), skinMat);
skull.scale.set(1, 1.08, 0.95);
head.add(skull);

// ── Long hair ──────────────────────────────────────────────
// Scalp cap
const hairCap = sphere(0.285, hairMat, 0, 0.04, 0);
hairCap.scale.set(1, 0.72, 1);
head.add(hairCap);
// Side curtains
const hairSideL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.72, 8), hairMat);
hairSideL.position.set(-0.24, -0.3, 0.02);
head.add(hairSideL);
const hairSideR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.72, 8), hairMat);
hairSideR.position.set( 0.24, -0.3, 0.02);
head.add(hairSideR);
// Back flow
const hairBack = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.9, 10), hairMat);
hairBack.position.set(0, -0.38, -0.08);
head.add(hairBack);
// Fringe / bangs
const bangs = box(0.44, 0.07, 0.18, hairMat, 0, 0.2, 0.2);
head.add(bangs);

// ── Eyes — larger, with lashes ────────────────────────────
const eyeWhiteL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), whiteMat);
eyeWhiteL.position.set(-0.1, 0.04, 0.23);
const eyeWhiteR = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), whiteMat);
eyeWhiteR.position.set( 0.1, 0.04, 0.23);
head.add(eyeWhiteL, eyeWhiteR);

const eyeL = sphere(0.038, eyeMat, -0.1, 0.04, 0.265);
const eyeR = sphere(0.038, eyeMat,  0.1, 0.04, 0.265);
head.add(eyeL, eyeR);

// Pupils
head.add(sphere(0.018, new THREE.MeshLambertMaterial({color:0x000000}), -0.1, 0.04, 0.275));
head.add(sphere(0.018, new THREE.MeshLambertMaterial({color:0x000000}),  0.1, 0.04, 0.275));

// Eyelashes (top bar)
const lashL = box(0.12, 0.018, 0.01, lashMat, -0.1, 0.076, 0.268);
const lashR = box(0.12, 0.018, 0.01, lashMat,  0.1, 0.076, 0.268);
head.add(lashL, lashR);

// Eyelids (for blinking)
const lidL = box(0.12, 0.012, 0.06, skinMat, -0.1, 0.04, 0.268);
const lidR = box(0.12, 0.012, 0.06, skinMat,  0.1, 0.04, 0.268);
head.add(lidL, lidR);

// Eyebrows — arched
const browL = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 12, Math.PI), lashMat);
browL.position.set(-0.1, 0.115, 0.24);
browL.rotation.z = 0.15;
head.add(browL);
const browR = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 12, Math.PI), lashMat);
browR.position.set( 0.1, 0.115, 0.24);
browR.rotation.z = -0.15;
head.add(browR);

// Blush cheeks
const blushL = new THREE.Mesh(new THREE.CircleGeometry(0.07, 12), blushMat);
blushL.position.set(-0.17, -0.04, 0.255);
head.add(blushL);
const blushR = new THREE.Mesh(new THREE.CircleGeometry(0.07, 12), blushMat);
blushR.position.set( 0.17, -0.04, 0.255);
head.add(blushR);

// Nose — petite
const nose = sphere(0.028, skinMat, 0, -0.03, 0.265);
head.add(nose);

// Mouth group
const mouthGroup = new THREE.Group();
mouthGroup.position.set(0, -0.1, 0.24);
head.add(mouthGroup);

const upperLip = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.022, 12), mouthMat);
upperLip.rotation.x = Math.PI / 2;
upperLip.position.set(0, 0.016, 0);
const lowerJaw = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 12), mouthMat);
lowerJaw.rotation.x = Math.PI / 2;
lowerJaw.position.set(0, -0.014, 0);
mouthGroup.add(upperLip, lowerJaw);

// Earrings
head.add(sphere(0.025, heelMat, -0.285, -0.08, 0));
head.add(sphere(0.025, heelMat,  0.285, -0.08, 0));

// ── Arms — slender ────────────────────────────────────────
function makeArm(side) {
  const shoulder = new THREE.Group();
  shoulder.position.set(side * 0.36, 1.44, 0);
  avatar.add(shoulder);

  const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.065, 0.4, 8), dressMat);
  upper.position.set(0, -0.2, 0);
  shoulder.add(upper);

  const elbow = new THREE.Group();
  elbow.position.set(0, -0.4, 0);
  shoulder.add(elbow);

  const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.36, 8), skinMat);
  forearm.position.set(0, -0.18, 0);
  elbow.add(forearm);

  const wrist = new THREE.Group();
  wrist.position.set(0, -0.36, 0);
  elbow.add(wrist);

  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), skinMat);
  palm.scale.set(1, 0.7, 0.55);
  palm.position.set(0, -0.065, 0);
  wrist.add(palm);

  // Slender fingers
  for (let i = -1.5; i <= 1.5; i++) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.009, 0.09, 6), skinMat);
    f.position.set(i * 0.028, -0.14, 0);
    wrist.add(f);
  }

  return { shoulder, elbow, wrist };
}

const armL = makeArm(-1);
const armR = makeArm( 1);

// ── Hips + Skirt ──────────────────────────────────────────
const hipMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.22, 12), skirtMat);
hipMesh.position.set(0, 0.64, 0);
avatar.add(hipMesh);

// Flared skirt
const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.55, 14, 1, true), skirtMat);
skirt.position.set(0, 0.28, 0);
avatar.add(skirt);

function makeLeg(side) {
  const hip = new THREE.Group();
  hip.position.set(side * 0.14, 0.52, 0);
  avatar.add(hip);

  const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.44, 8), skinMat);
  thigh.position.set(0, -0.22, 0);
  hip.add(thigh);

  const knee = new THREE.Group();
  knee.position.set(0, -0.44, 0);
  hip.add(knee);

  const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.42, 8), skinMat);
  shin.position.set(0, -0.21, 0);
  knee.add(shin);

  const ankle = new THREE.Group();
  ankle.position.set(0, -0.42, 0);
  knee.add(ankle);

  // Heel shoe
  const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.2), heelMat);
  shoe.position.set(0, -0.06, 0.04);
  ankle.add(shoe);
  const heel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.1, 6), heelMat);
  heel.position.set(0, -0.08, -0.07);
  ankle.add(heel);

  return { hip, knee, ankle };
}

const legL = makeLeg(-1);
const legR = makeLeg( 1);

// ── Floor glow ────────────────────────────────────────────
const glow = new THREE.Mesh(
  new THREE.CircleGeometry(1.2, 32),
  new THREE.MeshBasicMaterial({ color: 0xff44aa, transparent: true, opacity: 0.13 })
);
glow.rotation.x = -Math.PI / 2;
glow.position.y = -0.55;
scene.add(glow);

// ── Animation state ───────────────────────────────────────
export const avatarState = {
  speaking: false,
  idle: true,
};

let t = 0;
let blinkTimer = 0;
let blinkOpen = true;

function resize() {
  const container = canvas.parentElement;
  const w = container.clientWidth;
  const h = container.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

function animate() {
  requestAnimationFrame(animate);
  t += 0.016;

  // Idle body sway
  avatar.position.y = Math.sin(t * 0.8) * 0.015;
  avatar.rotation.y = Math.sin(t * 0.4) * 0.04;

  // Head subtle look-around
  head.rotation.y = Math.sin(t * 0.5) * 0.08;
  head.rotation.x = Math.sin(t * 0.3) * 0.04;

  // Idle arm — graceful rest pose
  armL.shoulder.rotation.x = Math.sin(t * 0.6) * 0.08 - 0.05;
  armR.shoulder.rotation.x = Math.sin(t * 0.6 + Math.PI) * 0.08 - 0.05;
  armL.shoulder.rotation.z =  0.12 + Math.sin(t * 0.5) * 0.04;
  armR.shoulder.rotation.z = -0.12 - Math.sin(t * 0.5) * 0.04;
  armL.elbow.rotation.x = 0.1 + Math.sin(t * 0.6) * 0.06;
  armR.elbow.rotation.x = 0.1 + Math.sin(t * 0.6 + Math.PI) * 0.06;

  // Idle leg shift
  legL.hip.rotation.x = Math.sin(t * 0.4) * 0.04;
  legR.hip.rotation.x = Math.sin(t * 0.4 + Math.PI) * 0.04;

  // Speaking: animated mouth + expressive arms
  if (avatarState.speaking) {
    const jaw = Math.abs(Math.sin(t * 12)) * 0.06;
    lowerJaw.position.y = -0.015 - jaw;
    upperLip.position.y =  0.015 + jaw * 0.3;

    // Graceful speaking gestures
    armL.shoulder.rotation.x = -0.35 + Math.sin(t * 2.5) * 0.2;
    armR.shoulder.rotation.x = -0.35 + Math.sin(t * 2.5 + 1) * 0.2;
    armL.shoulder.rotation.z =  0.28 + Math.sin(t * 1.8) * 0.12;
    armR.shoulder.rotation.z = -0.28 - Math.sin(t * 1.8 + 1) * 0.12;
    armL.elbow.rotation.x = 0.45 + Math.sin(t * 3.5) * 0.18;
    armR.elbow.rotation.x = 0.45 + Math.sin(t * 3.5 + 1) * 0.18;
    armL.wrist.rotation.z = Math.sin(t * 4.5) * 0.22;
    armR.wrist.rotation.z = Math.sin(t * 4.5 + 1) * 0.22;

    // Head nod while speaking
    head.rotation.x = Math.sin(t * 2) * 0.08;
  } else {
    // Close mouth
    lowerJaw.position.y = -0.015;
    upperLip.position.y =  0.015;
    armL.shoulder.rotation.z = 0;
    armR.shoulder.rotation.z = 0;
    armL.wrist.rotation.z = 0;
    armR.wrist.rotation.z = 0;
  }

  // Blink
  blinkTimer += 0.016;
  if (blinkTimer > 3.5 + Math.random() * 2) {
    blinkOpen = false;
    blinkTimer = 0;
  }
  if (!blinkOpen) {
    lidL.scale.y = 8;
    lidR.scale.y = 8;
    setTimeout(() => { blinkOpen = true; }, 120);
  } else {
    lidL.scale.y = 1;
    lidR.scale.y = 1;
  }

  renderer.render(scene, camera);
}
animate();
