import { useRef } from 'react';
import { useGLTF } from '@react-three/drei';

export function Whale({ ...props }) {
  const group = useRef();

  // Load the low-poly whale from public folder
  const { scene } = useGLTF('/blue_whale.glb');

  return <primitive ref={group} object={scene} {...props} />;
}

// Preload the model for faster access
useGLTF.preload('/blue_whale.glb');
