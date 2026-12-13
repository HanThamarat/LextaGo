"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const MODEL = "/models/gogo.glb";

/** Window pointer normalised to -1…1 (the canvas sits under page content, so R3F's own pointer never fires). */
function useWindowPointer() {
  const p = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      p.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      p.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return p;
}

/** Local studio reflections for the clearcoat (no HDR fetched from a CDN). */
function Studio() {
  const gl = useThree((s) => s.gl);
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const tex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return tex;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  return <primitive object={env} attach="environment" />;
}

function Gogo({ animated, onReady }: { animated: boolean; onReady: () => void }) {
  const { scene } = useLoader(GLTFLoader, MODEL);
  const pointer = useWindowPointer();
  const root = useRef<THREE.Group>(null);
  const parts = useRef<{ wave?: THREE.Object3D; waveBase?: THREE.Quaternion; eyes?: THREE.Object3D; eyesBase?: THREE.Vector3 }>({});

  useEffect(() => {
    const wave = scene.getObjectByName("Gogo_Arm_Wave_L");
    const eyes = scene.getObjectByName("Gogo_Eyes");
    parts.current = { wave, waveBase: wave?.quaternion.clone(), eyes, eyesBase: eyes?.position.clone() };
    onReady();
  }, [scene, onReady]);

  const axisZ = useRef(new THREE.Vector3(0, 0, 1));
  const tmp = useRef(new THREE.Quaternion());

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const t = animated ? state.clock.elapsedTime : 0;
    const px = animated ? pointer.current.x : 0.25;
    const py = animated ? pointer.current.y : 0;
    const k = 1 - Math.pow(0.0015, dt); // frame-rate independent smoothing
    g.rotation.y += ((px * 0.65 + 0.3) - g.rotation.y) * k;
    g.rotation.x += ((py * 0.18) - g.rotation.x) * k;
    g.position.y = Math.sin(t * 1.05) * 0.06;

    const { wave, waveBase, eyes, eyesBase } = parts.current;
    if (wave && waveBase) {
      // swing about the shoulder, in parent space, on top of the authored pose
      const swing = animated ? Math.sin(t * 5.2) * 0.32 + 0.12 : 0;
      tmp.current.setFromAxisAngle(axisZ.current, swing);
      wave.quaternion.copy(tmp.current).multiply(waveBase);
    }
    if (eyes && eyesBase) {
      eyes.position.x += (eyesBase.x + px * 0.07 - eyes.position.x) * k;
      eyes.position.y += (eyesBase.y - py * 0.05 - eyes.position.y) * k;
    }
  });

  return (
    <group ref={root} position={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

export default function GogoCanvas({ animated, onReady }: { animated: boolean; onReady: () => void }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={animated ? "always" : "demand"}
      camera={{ position: [0, 1.7, 8.6], fov: 30 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ camera }) => camera.lookAt(0, 1.35, 0)}
      aria-hidden
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <directionalLight position={[-4, 2, -2]} intensity={0.8} color="#8f86ff" />
      <Studio />
      <Gogo animated={animated} onReady={onReady} />
    </Canvas>
  );
}
