import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { HeroSection } from './components/ui/HeroSection';
import { PrimaryBtn } from './components/buttons/PrimaryBtn';

// Whale component
function Whale({ ...props }) {
  const group = useRef();

  // Load the model
  const { scene } = useGLTF('/whale_low_poly.glb');

  // Rotate the whale slowly for visibility
  useFrame(() => {
    if (group.current) group.current.rotation.y += 0.005;
  });

  return <primitive ref={group} object={scene} {...props} />;
}

// Preload the model for faster access
useGLTF.preload('/whale_low_poly.glb');

function App() {
  return (
    <>
      <HeroSection />
      <PrimaryBtn>button</PrimaryBtn>
      {/* <Canvas
        camera={{ position: [0, 1, 5], fov: 50 }}
        style={{ width: '100%', height: '90vh' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        <OrbitControls />

        <Suspense fallback={null}>
          <Whale scale={0.2} position={[0, 0, 0]} />
        </Suspense>
      </Canvas> */}
    </>
  );
}

export default App;
