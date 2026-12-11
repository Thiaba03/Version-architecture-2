import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";

function Model({ url }) {
  const { scene } = useGLTF(url);
  return <Center><primitive object={scene} /></Center>;
}

function Loading() {
  return <Html center>Chargement du modèle 3D…</Html>;
}

export default function ModelViewer({ modelUrl }) {
  return (
    <div style={{ width: "100%", height: "min(70vh, 650px)", background: "var(--color-surface)", borderRadius: "var(--radius-panel)", overflow: "hidden" }}>
      <Canvas camera={{ position: [5, 4, 6], fov: 40 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 8, 5]} intensity={2} />
        <Suspense fallback={<Loading />}>
          <Model url={modelUrl} />
          <Environment preset="studio" />
        </Suspense>
        <OrbitControls makeDefault enableDamping />
      </Canvas>
    </div>
  );
}
