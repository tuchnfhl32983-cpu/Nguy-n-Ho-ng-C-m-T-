import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, Compass, Pause, Play, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import type { LandmarkId } from '../data/hanoiData';
import { LandmarkIllustration } from './CulturalArt';

interface Landmark3DViewerProps {
  landmarkId: LandmarkId;
  landmarkName: string;
  subtitle: string;
}

type CameraPresetId = 'overview' | 'front' | 'aerial' | 'angle';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'overview', label: 'Toàn cảnh', position: [10.5, 6.8, 11.2], target: [0, 1.3, 0] },
  { id: 'front', label: 'Chính diện', position: [0.2, 3.4, 12.5], target: [0, 1.5, 0] },
  { id: 'aerial', label: 'Trên cao', position: [0.5, 13.5, 5.2], target: [0, 0.5, 0] },
  { id: 'angle', label: 'Góc nghiêng 3D', position: [-9.5, 5.2, 8.8], target: [0, 1.4, 0] },
];

function createGroundAndSky(scene: THREE.Scene, isWater = false) {
  const skyColor = new THREE.Color(0xf6efe4);
  scene.background = skyColor;
  scene.fog = new THREE.FogExp2(0xf6efe4, 0.022);

  // Extended circular terrain/lake beyond centerpiece so scene never feels boxed in
  const baseGeo = new THREE.CircleGeometry(42, 64);
  const baseMat = new THREE.MeshStandardMaterial({
    color: isWater ? 0x115e59 : 0x5c7c4f,
    roughness: isWater ? 0.18 : 0.92,
    metalness: isWater ? 0.35 : 0.02,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.rotation.x = -Math.PI / 2;
  baseMesh.position.y = -0.02;
  baseMesh.receiveShadow = true;
  scene.add(baseMesh);

  // Subtle concentric ripple/stone ring around hero structure
  const ringGeo = new THREE.RingGeometry(4.2, 4.45, 48);
  const ringMat = new THREE.MeshStandardMaterial({
    color: isWater ? 0x2dd4bf : 0xd6cebe,
    roughness: 0.7,
    transparent: true,
    opacity: isWater ? 0.35 : 0.55,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.01;
  scene.add(ringMesh);
}

function createTreeGroup(scale = 1, leafColor = 0x2f6f3e): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.85 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.5, 8), trunkMat);
  trunk.position.y = 0.75;
  trunk.castShadow = true;
  tree.add(trunk);

  const canopy1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 1), leafMat);
  canopy1.position.set(0, 1.85, 0);
  canopy1.castShadow = true;
  tree.add(canopy1);

  const canopy2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 1), leafMat);
  canopy2.position.set(0.45, 1.55, 0.25);
  canopy2.castShadow = true;
  tree.add(canopy2);

  tree.scale.setScalar(scale);
  return tree;
}

function buildHoanKiemScene(scene: THREE.Scene, animatedObjects: THREE.Object3D[]) {
  createGroundAndSky(scene, true);

  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xbcb3a2, roughness: 0.85 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x6b5c4c, roughness: 0.75 });
  const grassMat = new THREE.MeshStandardMaterial({ color: 0x4d7c3f, roughness: 0.9 });
  const redLacquerMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.35, metalness: 0.1 });

  // Green islet
  const island = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 0.48, 24), grassMat);
  island.position.y = 0.22;
  island.receiveShadow = true;
  group.add(island);

  // Tháp Rùa 3 tiers
  const tier1 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 1.55), stoneMat);
  tier1.position.y = 1.12;
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  group.add(tier1);

  const tier2 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.05, 1.2), stoneMat);
  tier2.position.y = 2.32;
  tier2.castShadow = true;
  group.add(tier2);

  const tier3 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.8, 0.9), stoneMat);
  tier3.position.y = 3.24;
  tier3.castShadow = true;
  group.add(tier3);

  // Curved traditional roofs + spire
  const roof1 = new THREE.Mesh(new THREE.ConeGeometry(1.55, 0.45, 4), roofMat);
  roof1.rotation.y = Math.PI / 4;
  roof1.position.y = 1.9;
  group.add(roof1);

  const roof2 = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.4, 4), roofMat);
  roof2.rotation.y = Math.PI / 4;
  roof2.position.y = 2.95;
  group.add(roof2);

  const topRoof = new THREE.Mesh(new THREE.ConeGeometry(0.88, 0.55, 4), roofMat);
  topRoof.rotation.y = Math.PI / 4;
  topRoof.position.y = 3.92;
  topRoof.castShadow = true;
  group.add(topRoof);

  const spire = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7, roughness: 0.25 }));
  spire.position.y = 4.25;
  group.add(spire);

  // Curved Red Cầu Thê Húc Bridge in background/foreground arc
  const bridgeGroup = new THREE.Group();
  for (let i = -5; i <= 5; i++) {
    const t = i / 5;
    const x = t * 4.4;
    const y = 0.55 + (1 - t * t) * 0.42;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 0.95), redLacquerMat);
    deck.position.set(x, y, 4.1);
    deck.rotation.z = -t * 0.18;
    deck.castShadow = true;
    bridgeGroup.add(deck);

    if (i % 2 === 0) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, y + 0.1, 8), redLacquerMat);
      pillar.position.set(x, y / 2, 4.45);
      bridgeGroup.add(pillar);
      const pillar2 = pillar.clone();
      pillar2.position.z = 3.75;
      bridgeGroup.add(pillar2);
    }
  }
  group.add(bridgeGroup);

  // Weeping willow trees on the bank
  const treeLeft = createTreeGroup(1.1, 0x3f7d44);
  treeLeft.position.set(-5.2, 0, -2.5);
  group.add(treeLeft);
  const treeRight = createTreeGroup(0.95, 0x2f6f3e);
  treeRight.position.set(5.4, 0, -2.2);
  group.add(treeRight);

  // Subtle floating lotus / ripple ring animated
  const ripple = new THREE.Mesh(
    new THREE.RingGeometry(3.2, 3.32, 48),
    new THREE.MeshStandardMaterial({ color: 0x99f6e4, transparent: true, opacity: 0.4, roughness: 0.3 })
  );
  ripple.rotation.x = -Math.PI / 2;
  ripple.position.y = 0.03;
  group.add(ripple);
  animatedObjects.push(ripple);

  scene.add(group);
}

function buildVanMieuScene(scene: THREE.Scene) {
  createGroundAndSky(scene, false);

  const group = new THREE.Group();
  const courtyardMat = new THREE.MeshStandardMaterial({ color: 0xc2b8a3, roughness: 0.88 });
  const redWoodMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.42, metalness: 0.08 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.8 });
  const tileRoofMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.75 });

  // Courtyard stone terrace
  const terrace = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.28, 9.5), courtyardMat);
  terrace.position.y = 0.14;
  terrace.receiveShadow = true;
  group.add(terrace);

  // Thiên Quang Well in front
  const wellPool = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.1, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.15, metalness: 0.3 })
  );
  wellPool.position.set(0, 0.25, 2.8);
  group.add(wellPool);

  // Khuê Văn Các lower 4 stone pillars
  const pillarPositions: [number, number][] = [
    [-1.15, -1.15],
    [1.15, -1.15],
    [-1.15, 1.15],
    [1.15, 1.15],
  ];
  pillarPositions.forEach(([x, z]) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.9, 0.38), stoneMat);
    pillar.position.set(x, 1.22, z);
    pillar.castShadow = true;
    group.add(pillar);
  });

  // Floor balcony
  const balcony = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 3.2), redWoodMat);
  balcony.position.y = 2.25;
  balcony.castShadow = true;
  group.add(balcony);

  // Upper crimson pavilion
  const upperBox = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.45, 2.3), redWoodMat);
  upperBox.position.y = 3.05;
  upperBox.castShadow = true;
  group.add(upperBox);

  // Circular sun window on front & back
  const sunRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 10, 24), goldMat);
  sunRing.position.set(0, 3.05, 1.18);
  group.add(sunRing);
  const sunRingBack = sunRing.clone();
  sunRingBack.position.z = -1.18;
  group.add(sunRingBack);

  // Double tiered tiled roof
  const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 0.65, 4), tileRoofMat);
  lowerRoof.rotation.y = Math.PI / 4;
  lowerRoof.position.y = 3.92;
  lowerRoof.castShadow = true;
  group.add(lowerRoof);

  const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.85, 4), tileRoofMat);
  upperRoof.rotation.y = Math.PI / 4;
  upperRoof.position.y = 4.55;
  upperRoof.castShadow = true;
  group.add(upperRoof);

  // Stone stelae rows (Bia Tiến sĩ)
  for (let i = -1; i <= 1; i += 2) {
    for (let j = 0; j < 3; j++) {
      const stela = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.72, 0.12), stoneMat);
      stela.position.set(i * 3.1, 0.68, 1.8 + j * 0.9);
      stela.castShadow = true;
      group.add(stela);
    }
  }

  const t1 = createTreeGroup(1.05, 0x2f6f3e);
  t1.position.set(-3.8, 0.25, -2.5);
  group.add(t1);
  const t2 = createTreeGroup(1.15, 0x3b7a47);
  t2.position.set(3.8, 0.25, -2.5);
  group.add(t2);

  scene.add(group);
}

function buildChuaMotCotScene(scene: THREE.Scene, animatedObjects: THREE.Object3D[]) {
  createGroundAndSky(scene, true);

  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xa8a29e, roughness: 0.85 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c3317, roughness: 0.65 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.7 });
  const lotusMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.5 });
  const padMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 });

  // Square pond stone border
  const border1 = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.36, 0.35), stoneMat);
  border1.position.set(0, 0.16, 4.0);
  const border2 = border1.clone();
  border2.position.z = -4.0;
  const border3 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.36, 8.4), stoneMat);
  border3.position.set(4.0, 0.16, 0);
  const border4 = border3.clone();
  border4.position.x = -4.0;
  group.add(border1, border2, border3, border4);

  // Single iconic stone pillar
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 2.2, 20), stoneMat);
  pillar.position.y = 1.1;
  pillar.castShadow = true;
  group.add(pillar);

  // Angled wooden support struts (cánh sen)
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.14), darkWoodMat);
    strut.position.set(Math.cos(angle) * 0.62, 1.75, Math.sin(angle) * 0.62);
    strut.rotation.y = -angle;
    strut.rotation.z = 0.58;
    group.add(strut);
  }

  // Pagoda floor & shrine
  const floor = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.18, 2.55), darkWoodMat);
  floor.position.y = 2.28;
  floor.castShadow = true;
  group.add(floor);

  const shrineBody = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.2, 1.95), darkWoodMat);
  shrineBody.position.y = 2.95;
  shrineBody.castShadow = true;
  group.add(shrineBody);

  // Curved roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.25, 1.05, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.02;
  roof.castShadow = true;
  group.add(roof);

  // Stone staircase bridge behind
  const steps = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 2.4), stoneMat);
  steps.position.set(0, 0.55, -2.55);
  steps.castShadow = true;
  group.add(steps);

  // Lotus pads and pink blossoms around the pond
  const lotusGroup = new THREE.Group();
  const padCoords: [number, number][] = [
    [-2.2, 2.1],
    [2.1, 2.3],
    [-2.6, -1.2],
    [2.4, -1.8],
    [1.1, 2.9],
    [-1.4, 2.8],
  ];
  padCoords.forEach(([lx, lz], idx) => {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 16), padMat);
    pad.position.set(lx, 0.03, lz);
    lotusGroup.add(pad);

    if (idx % 2 === 0) {
      const flower = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.28, 6), lotusMat);
      flower.rotation.x = Math.PI;
      flower.position.set(lx, 0.18, lz);
      lotusGroup.add(flower);
    }
  });
  group.add(lotusGroup);
  animatedObjects.push(lotusGroup);

  scene.add(group);
}

function buildHoangThanhScene(scene: THREE.Scene) {
  createGroundAndSky(scene, false);

  const group = new THREE.Group();
  const ochreWallMat = new THREE.MeshStandardMaterial({ color: 0xca9a4a, roughness: 0.82 });
  const brickArchMat = new THREE.MeshStandardMaterial({ color: 0x8c3b2b, roughness: 0.86 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.72 });
  const lawnMat = new THREE.MeshStandardMaterial({ color: 0x3f7d3a, roughness: 0.9 });

  // Ceremonial green lawn in front
  const lawn = new THREE.Mesh(new THREE.BoxGeometry(12, 0.08, 7), lawnMat);
  lawn.position.set(0, 0.04, 3.8);
  lawn.receiveShadow = true;
  group.add(lawn);

  // Main Doan Mon Wall
  const mainWall = new THREE.Mesh(new THREE.BoxGeometry(10.6, 2.6, 1.8), ochreWallMat);
  mainWall.position.y = 1.3;
  mainWall.castShadow = true;
  mainWall.receiveShadow = true;
  group.add(mainWall);

  // 5 Arched Gates
  [-3.6, -1.8, 0, 1.8, 3.6].forEach((x, idx) => {
    const h = idx === 2 ? 1.85 : 1.45;
    const arch = new THREE.Mesh(new THREE.BoxGeometry(1.05, h, 1.9), brickArchMat);
    arch.position.set(x, h / 2, 0);
    group.add(arch);
  });

  // Upper watch pavilion (Vọng lâu)
  const upperHall = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.45, 1.4), ochreWallMat);
  upperHall.position.y = 3.3;
  upperHall.castShadow = true;
  group.add(upperHall);

  const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 0.95, 4), roofMat);
  upperRoof.rotation.y = Math.PI / 4;
  upperRoof.scale.set(1.2, 1, 0.7);
  upperRoof.position.y = 4.45;
  upperRoof.castShadow = true;
  group.add(upperRoof);

  // Flag tower silhouette behind
  const flagTower = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.8, 1.4), brickArchMat);
  flagTower.position.set(4.5, 1.9, -4.5);
  flagTower.castShadow = true;
  group.add(flagTower);

  const flagpole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.6 }));
  flagpole.position.set(4.5, 4.9, -4.5);
  group.add(flagpole);

  const flag = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 0.05), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
  flag.position.set(5.05, 5.65, -4.5);
  group.add(flag);

  scene.add(group);
}

function buildHoTayScene(scene: THREE.Scene) {
  createGroundAndSky(scene, true);

  const group = new THREE.Group();
  const isletMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.88 });
  const pagodaBodyMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.5 });
  const eavesMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.75, roughness: 0.25 });

  // Peninsula islet
  const islet = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.2, 0.4, 24), isletMat);
  islet.position.y = 0.18;
  islet.receiveShadow = true;
  group.add(islet);

  // Causeway bridge
  const causeway = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.28, 6.2), isletMat);
  causeway.position.set(0, 0.15, 4.8);
  group.add(causeway);

  // 11-tier hexagonal Bao Thap Luc Do Dai Sen
  for (let tier = 0; tier < 11; tier++) {
    const r = 1.05 - tier * 0.062;
    const y = 0.6 + tier * 0.42;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r, 0.34, 6), pagodaBodyMat);
    body.position.y = y;
    body.castShadow = true;
    group.add(body);

    const eave = new THREE.Mesh(new THREE.ConeGeometry(r * 1.18, 0.16, 6), eavesMat);
    eave.position.y = y + 0.22;
    group.add(eave);
  }

  // Golden lotus finial on top
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 8), goldMat);
  finial.position.y = 5.45;
  group.add(finial);

  const tree = createTreeGroup(1.0, 0x2f6f3e);
  tree.position.set(-1.9, 0.35, -1.2);
  group.add(tree);

  scene.add(group);
}

function buildBaDinhScene(scene: THREE.Scene) {
  createGroundAndSky(scene, false);

  const group = new THREE.Group();
  const darkGranite = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.45, metalness: 0.15 });
  const lightGranite = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.55 });
  const roofStone = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.6 });
  const lawnMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.92 });

  // Stepped podium
  const base1 = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.45, 6.4), lightGranite);
  base1.position.set(0, 0.22, -1.5);
  base1.receiveShadow = true;
  group.add(base1);

  const base2 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 5.4), darkGranite);
  base2.position.set(0, 0.67, -1.5);
  base2.castShadow = true;
  group.add(base2);

  // Main chamber + colonnade
  const core = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.2, 4.0), darkGranite);
  core.position.set(0, 2.0, -1.5);
  core.castShadow = true;
  group.add(core);

  for (let i = -3; i <= 3; i++) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.2, 0.32), lightGranite);
    col.position.set(i * 0.85, 2.0, 0.65);
    col.castShadow = true;
    group.add(col);
  }

  // Stepped lotus roof
  const roof1 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.42, 5.2), roofStone);
  roof1.position.set(0, 3.3, -1.5);
  roof1.castShadow = true;
  group.add(roof1);

  const roof2 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.45, 4.4), darkGranite);
  roof2.position.set(0, 3.74, -1.5);
  group.add(roof2);

  // Ba Dinh grass grid
  for (let row = 0; row < 2; row++) {
    for (let col = -1; col <= 1; col++) {
      if (col === 0) continue;
      const patch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 1.8), lawnMat);
      patch.position.set(col * 2.4, 0.03, 3.0 + row * 2.3);
      patch.receiveShadow = true;
      group.add(patch);
    }
  }

  // Flagpole
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 5.5, 8), lightGranite);
  pole.position.set(4.6, 2.75, 2.2);
  group.add(pole);

  const flag = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.8, 0.04), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
  flag.position.set(5.25, 5.05, 2.2);
  group.add(flag);

  scene.add(group);
}

export const Landmark3DViewer: React.FC<Landmark3DViewerProps> = ({ landmarkId, landmarkName, subtitle }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('overview');
  const [autoRotate, setAutoRotate] = useState(true);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const targetPosRef = useRef(new THREE.Vector3(10.5, 6.8, 11.2));
  const targetLookRef = useRef(new THREE.Vector3(0, 1.3, 0));
  const isTransitioningRef = useRef(false);
  const autoRotateRef = useRef(true);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (requestRenderRef.current) requestRenderRef.current();
  }, [autoRotate]);

  const applyPreset = (preset: CameraPreset) => {
    setActivePreset(preset.id);
    targetPosRef.current.set(...preset.position);
    targetLookRef.current.set(...preset.target);
    isTransitioningRef.current = true;
    if (requestRenderRef.current) requestRenderRef.current();
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Software WebGL guard per Three.js skill
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setWebglFailed(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebglFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();

    // Studio environment reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x78716c, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.9);
    keyLight.position.set(10, 14, 9);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5e1, 0.65);
    rimLight.position.set(-8, 6, -10);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    camera.position.set(10.5, 6.8, 11.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.5;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 1.3, 0);

    // Cancel scripted camera transition when user interacts
    const onControlStart = () => {
      isTransitioningRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    const animatedObjects: THREE.Object3D[] = [];
    if (landmarkId === 'hoan-kiem') buildHoanKiemScene(scene, animatedObjects);
    else if (landmarkId === 'van-mieu') buildVanMieuScene(scene);
    else if (landmarkId === 'chua-mot-cot') buildChuaMotCotScene(scene, animatedObjects);
    else if (landmarkId === 'hoang-thanh') buildHoangThanhScene(scene);
    else if (landmarkId === 'ho-tay') buildHoTayScene(scene);
    else buildBaDinhScene(scene);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (isTransitioningRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPosRef.current.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPosRef.current.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPosRef.current.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, targetLookRef.current.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, targetLookRef.current.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, targetLookRef.current.z, 5.5, delta);

        if (camera.position.distanceTo(targetPosRef.current) < 0.06) {
          isTransitioningRef.current = false;
        }
      }

      controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !isTransitioningRef.current;
      controls.autoRotateSpeed = 0.85;

      // Subtle living motion (water ripple / lotus sway)
      animatedObjects.forEach((obj) => {
        obj.rotation.y = Math.sin(elapsed * 0.5) * 0.04;
      });

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    requestRenderRef.current = () => {
      if (!isDisposed && isSoftwareGl) {
        // Software loop already ticks via afterDraw
      }
    };

    tick();

    const handleResize = () => {
      if (!container || isDisposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      envTex.dispose();
      renderer.dispose();
    };
  }, [landmarkId]);

  if (webglFailed) {
    return (
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border border-[#E4DDD1] bg-[#F3EDE2]">
        <LandmarkIllustration variant={landmarkId} />
        <div className="absolute bottom-3 left-3 right-3 bg-[#1F1A17]/85 text-white px-4 py-2.5 rounded-lg text-sm">
          Trình duyệt đang dùng chế độ đồ họa 2D thay thế cho mô hình 3D {landmarkName}.
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] rounded-xl overflow-hidden border border-[#E4DDD1] bg-[#F6EFE4]">
      {/* Isolated WebGL mount container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal Top-Left Scene Label (solid high-contrast backing, no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 max-w-[85%] bg-[#1F1A17]/85 text-white px-3.5 py-2 rounded-lg">
        <div className="flex items-center gap-2 text-xs font-medium text-amber-200">
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Góc nhìn 3D tương tác · Kéo để xoay, cuộn để thu phóng</span>
        </div>
        <p className="text-xs text-stone-200 mt-0.5 line-clamp-1">{subtitle}</p>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-[660px] flex flex-col items-center z-10">
        <button
          type="button"
          onClick={() => setDockExpanded((prev) => !prev)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#1F1A17]/85 text-white text-xs font-medium hover:bg-[#1F1A17] transition-colors cursor-pointer"
        >
          {dockExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          <span>{dockExpanded ? 'Thu gọn điều khiển 3D' : 'Mở điều khiển góc nhìn 3D'}</span>
        </button>

        {dockExpanded && (
          <div className="w-full bg-[#1F1A17]/92 text-white rounded-xl px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 border border-white/15">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs text-stone-300 mr-1">
                <Eye className="w-3.5 h-3.5" />
                Góc nhìn:
              </span>
              {CAMERA_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePreset === preset.id
                      ? 'bg-[#B91C1C] text-white'
                      : 'bg-white/10 text-stone-200 hover:bg-white/20'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/10 text-stone-100 hover:bg-white/20 transition-colors whitespace-nowrap cursor-pointer"
              >
                {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{autoRotate ? 'Tạm dừng xoay' : 'Tự xoay 360°'}</span>
              </button>
              <button
                type="button"
                onClick={() => applyPreset(CAMERA_PRESETS[0])}
                aria-label="Đặt lại góc nhìn"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/10 text-stone-100 hover:bg-white/20 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
