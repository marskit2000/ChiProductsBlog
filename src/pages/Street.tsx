import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

type Shop = {
  id: string;
  name: string;
  category: string;
  description: string;
  color: string;
  accent: string;
  x: number;
  z: number;
};

type Direction = 'up' | 'down' | 'left' | 'right';

const SHOPS: Shop[] = [
  { id: 'gadgets', name: 'Gadget Garage', category: 'Gadgets', description: 'Clever electronics, playful inventions, and useful tech discoveries.', color: '#f97316', accent: '#fed7aa', x: -25, z: -8 },
  { id: 'smart', name: 'Smart Corner', category: 'Smart Living', description: 'Connected ideas and practical upgrades for a smarter everyday life.', color: '#0891b2', accent: '#a5f3fc', x: -15, z: -8 },
  { id: 'kitchen', name: 'Happy Kitchen', category: 'Kitchen', description: 'Unexpected tools and cheerful helpers for cooks and food lovers.', color: '#e11d48', accent: '#fecdd3', x: -5, z: -8 },
  { id: 'lifestyle', name: 'Daily Joy', category: 'Lifestyle', description: 'Colorful products designed to make daily routines more enjoyable.', color: '#7c3aed', accent: '#ddd6fe', x: 5, z: -8 },
  { id: 'office', name: 'Bright Desk', category: 'Office', description: 'Desk accessories, productivity tools, and playful workday upgrades.', color: '#2563eb', accent: '#bfdbfe', x: 15, z: -8 },
  { id: 'wearables', name: 'Wear & Go', category: 'Wearables', description: 'Portable technology and expressive accessories made for life in motion.', color: '#16a34a', accent: '#bbf7d0', x: 25, z: -8 },
  { id: 'toys', name: 'Toy Box', category: 'Toys', description: 'A future home for playful products, collectibles, and creative surprises.', color: '#ea580c', accent: '#ffedd5', x: -18, z: 19 },
  { id: 'eco', name: 'Green Goods', category: 'Eco', description: 'A future showcase for reusable, sustainable, and planet-friendly finds.', color: '#15803d', accent: '#dcfce7', x: -6, z: 19 },
  { id: 'trends', name: 'Trend Stop', category: 'Trends', description: 'A future destination for popular discoveries and emerging product ideas.', color: '#c026d3', accent: '#fae8ff', x: 6, z: 19 },
  { id: 'market', name: 'Mini Market', category: 'Coming Soon', description: 'A flexible new shop waiting for its final category and collection.', color: '#ca8a04', accent: '#fef9c3', x: 18, z: 19 },
];

function Building({ shop, nearby }: { shop: Shop; nearby: boolean }) {
  return (
    <group position={[shop.x, 0, shop.z]}>
      <mesh position={[0, 2.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5.4, 5]} />
        <meshStandardMaterial color={shop.color} roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.4, 2.51]} castShadow>
        <boxGeometry args={[6.8, 1.1, 0.18]} />
        <meshStandardMaterial color={shop.accent} />
      </mesh>
      <mesh position={[0, 0.95, 2.62]} castShadow>
        <boxGeometry args={[1.35, 1.9, 0.3]} />
        <meshStandardMaterial color={nearby ? '#fef08a' : '#422006'} emissive={nearby ? '#ca8a04' : '#000000'} emissiveIntensity={nearby ? 0.8 : 0} />
      </mesh>
      <mesh position={[0, 3.45, 2.68]} castShadow>
        <boxGeometry args={[5.4, 1.05, 0.35]} />
        <meshStandardMaterial color={shop.accent} />
      </mesh>
      <Html position={[0, 3.45, 2.9]} transform distanceFactor={8}>
        <div className="street-shop-sign">{shop.name}</div>
      </Html>
      <mesh position={[0, 5.65, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <boxGeometry args={[5.5, 5.5, 5.2]} />
        <meshStandardMaterial color={shop.accent} roughness={0.9} />
      </mesh>
      <pointLight position={[0, 2, 3]} color={shop.accent} intensity={nearby ? 12 : 4} distance={6} />
      <mesh position={[0, 0.02, 3.9]}>
        <cylinderGeometry args={[nearby ? 1.15 : 0.8, nearby ? 1.15 : 0.8, 0.06, 24]} />
        <meshBasicMaterial color={shop.accent} transparent opacity={nearby ? 0.55 : 0.18} />
      </mesh>
    </group>
  );
}

function StreetDetails() {
  const horizontalMarkings = useMemo(() => Array.from({ length: 13 }, (_, i) => -30 + i * 5), []);
  const verticalMarkings = useMemo(() => Array.from({ length: 5 }, (_, i) => 6 + i * 5), []);
  return (
    <>
      <mesh position={[0, -0.24, 14]} receiveShadow>
        <boxGeometry args={[76, 0.2, 42]} />
        <meshStandardMaterial color="#65a30d" roughness={1} />
      </mesh>
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <boxGeometry args={[70, 0.2, 10]} />
        <meshStandardMaterial color="#334155" roughness={1} />
      </mesh>
      <mesh position={[0, -0.12, 28]} receiveShadow>
        <boxGeometry args={[70, 0.2, 10]} />
        <meshStandardMaterial color="#334155" roughness={1} />
      </mesh>
      <mesh position={[-30, -0.11, 14]} receiveShadow>
        <boxGeometry args={[10, 0.22, 28]} />
        <meshStandardMaterial color="#334155" roughness={1} />
      </mesh>
      <mesh position={[30, -0.11, 14]} receiveShadow>
        <boxGeometry args={[10, 0.22, 28]} />
        <meshStandardMaterial color="#334155" roughness={1} />
      </mesh>
      <mesh position={[0, 0, -5.5]} receiveShadow>
        <boxGeometry args={[70, 0.22, 1]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[0, 0, 5.5]} receiveShadow>
        <boxGeometry args={[50, 0.22, 1]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[0, 0, 22.5]} receiveShadow>
        <boxGeometry args={[50, 0.22, 1]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[0, 0, 33.5]} receiveShadow>
        <boxGeometry args={[70, 0.22, 1]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[-35.5, 0, 14]} receiveShadow>
        <boxGeometry args={[1, 0.22, 28]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[35.5, 0, 14]} receiveShadow>
        <boxGeometry args={[1, 0.22, 28]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[-24.5, 0, 14]} receiveShadow>
        <boxGeometry args={[1, 0.22, 17]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      <mesh position={[24.5, 0, 14]} receiveShadow>
        <boxGeometry args={[1, 0.22, 17]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {horizontalMarkings.map((x) => (
        <group key={x}>
          <mesh position={[x, 0.015, 0]}>
            <boxGeometry args={[2.4, 0.03, 0.2]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[x, 0.015, 28]}>
            <boxGeometry args={[2.4, 0.03, 0.2]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
        </group>
      ))}
      {verticalMarkings.map((z) => (
        <group key={z}>
          <mesh position={[-30, 0.015, z]}>
            <boxGeometry args={[0.2, 0.03, 2.4]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[30, 0.015, z]}>
            <boxGeometry args={[0.2, 0.03, 2.4]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Character({ keys, paused, onPosition }: { keys: React.RefObject<Set<string>>; paused: boolean; onPosition: (position: THREE.Vector3) => void }) {
  const ref = useRef<THREE.Group>(null);
  const position = useRef(new THREE.Vector3(-30, 0, 0));
  const targetRotation = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const movement = new THREE.Vector3();
    if (!paused) {
      if (keys.current.has('w') || keys.current.has('arrowup')) movement.z -= 1;
      if (keys.current.has('s') || keys.current.has('arrowdown')) movement.z += 1;
      if (keys.current.has('a') || keys.current.has('arrowleft')) movement.x -= 1;
      if (keys.current.has('d') || keys.current.has('arrowright')) movement.x += 1;
    }
    if (movement.lengthSq() > 0) {
      movement.normalize().multiplyScalar(8.25 * delta);
      const nextX = THREE.MathUtils.clamp(position.current.x + movement.x, -34.3, 34.3);
      const nextZ = THREE.MathUtils.clamp(position.current.z + movement.z, -4.3, 32.3);
      const onHorizontalRoad = nextZ <= 4.3 || nextZ >= 23.7;
      const onVerticalRoad = Math.abs(nextX) >= 25.7;
      if (onHorizontalRoad || onVerticalRoad) {
        position.current.x = nextX;
        position.current.z = nextZ;
      }
      targetRotation.current = Math.atan2(movement.x, movement.z);
    }
    ref.current.position.lerp(position.current, 0.35);
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetRotation.current, 0.18);
    onPosition(position.current);
  });

  return (
    <group ref={ref} position={[-30, 0, 0]}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[0.9, 1.5, 0.9]} />
        <meshStandardMaterial color="#facc15" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.75, 0]} castShadow>
        <boxGeometry args={[0.7, 0.55, 0.7]} />
        <meshStandardMaterial color="#fde68a" />
      </mesh>
      <mesh position={[0, 0.8, 0.52]}>
        <coneGeometry args={[0.18, 0.45, 4]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
    </group>
  );
}

function FollowCamera({ target }: { target: React.RefObject<THREE.Vector3> }) {
  const focus = useRef(target.current.clone());

  useFrame(({ camera }) => {
    focus.current.lerp(target.current, 0.06);
    const desired = new THREE.Vector3(focus.current.x, 18, focus.current.z + 18);
    camera.position.copy(desired);
    camera.lookAt(focus.current.x, 0, focus.current.z);
  });
  return null;
}

function StreetScene({ keys, paused, nearbyId, onPosition }: { keys: React.RefObject<Set<string>>; paused: boolean; nearbyId: string | null; onPosition: (position: THREE.Vector3) => void }) {
  const cameraTarget = useRef(new THREE.Vector3(-30, 0, 0));
  const handlePosition = useCallback((position: THREE.Vector3) => {
    cameraTarget.current.copy(position);
    onPosition(position);
  }, [onPosition]);

  return (
    <>
      <color attach="background" args={['#bae6fd']} />
      <fog attach="fog" args={['#bae6fd', 32, 72]} />
      <ambientLight intensity={1.8} />
      <directionalLight position={[10, 20, 8]} intensity={2.4} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-25} shadow-camera-right={25} shadow-camera-top={35} shadow-camera-bottom={-35} />
      <StreetDetails />
      {SHOPS.map((shop) => <Building key={shop.id} shop={shop} nearby={nearbyId === shop.id} />)}
      <Character keys={keys} paused={paused} onPosition={handlePosition} />
      <FollowCamera target={cameraTarget} />
    </>
  );
}

export function Street() {
  const keys = useRef(new Set<string>());
  const [nearbyShop, setNearbyShop] = useState<Shop | null>(null);
  const [openShop, setOpenShop] = useState<Shop | null>(null);

  const detectShop = useCallback((position: THREE.Vector3) => {
    let nearest: Shop | null = null;
    let nearestDistance = Infinity;
    SHOPS.forEach((shop) => {
      const door = new THREE.Vector3(shop.x, 0, shop.z + 3.9);
      const distance = door.distanceTo(position);
      if (distance < 2.4 && distance < nearestDistance) {
        nearest = shop;
        nearestDistance = distance;
      }
    });
    setNearbyShop((current) => current?.id === nearest?.id ? current : nearest);
  }, []);

  const enterShop = useCallback(() => {
    if (nearbyShop) setOpenShop(nearbyShop);
  }, [nearbyShop]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) event.preventDefault();
      keys.current.add(key);
      if (key === 'e' && !openShop) enterShop();
      if (key === 'escape') setOpenShop(null);
    };
    const up = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [enterShop, openShop]);

  const press = (direction: Direction, active: boolean) => {
    const key = direction === 'up' ? 'w' : direction === 'down' ? 's' : direction === 'left' ? 'a' : 'd';
    if (active) keys.current.add(key);
    else keys.current.delete(key);
  };

  return (
    <main className="street-page">
      <Canvas shadows orthographic camera={{ position: [-30, 18, 18], zoom: 25.33, near: 0.1, far: 150 }} dpr={[1, 1.5]}>
        <StreetScene keys={keys} paused={!!openShop} nearbyId={nearbyShop?.id ?? null} onPosition={detectShop} />
      </Canvas>

      <div className="street-hud">
        <strong>Shopping Street</strong>
        <span>WASD or arrow keys to walk</span>
      </div>

      {nearbyShop && !openShop && (
        <button type="button" className="street-enter-prompt" onClick={enterShop}>
          <span className="street-key">E</span> Enter {nearbyShop.name}
        </button>
      )}

      <div className="street-mobile-controls" aria-label="Movement controls">
        <button type="button" className="street-control-up" aria-label="Move up" onPointerDown={() => press('up', true)} onPointerUp={() => press('up', false)} onPointerLeave={() => press('up', false)}>↑</button>
        <button type="button" className="street-control-left" aria-label="Move left" onPointerDown={() => press('left', true)} onPointerUp={() => press('left', false)} onPointerLeave={() => press('left', false)}>←</button>
        <button type="button" className="street-control-down" aria-label="Move down" onPointerDown={() => press('down', true)} onPointerUp={() => press('down', false)} onPointerLeave={() => press('down', false)}>↓</button>
        <button type="button" className="street-control-right" aria-label="Move right" onPointerDown={() => press('right', true)} onPointerUp={() => press('right', false)} onPointerLeave={() => press('right', false)}>→</button>
      </div>

      {openShop && (
        <div className="street-modal-backdrop" role="presentation" onClick={() => setOpenShop(null)}>
          <section className="street-shop-modal" role="dialog" aria-modal="true" aria-labelledby="street-shop-title" onClick={(event) => event.stopPropagation()}>
            <span className="badge badge-primary">{openShop.category}</span>
            <h2 id="street-shop-title">{openShop.name}</h2>
            <p>{openShop.description}</p>
            <p className="street-shop-note">This category shop will connect to its product collection in a future iteration.</p>
            <button type="button" className="btn btn-primary" onClick={() => setOpenShop(null)}>Return to the street</button>
          </section>
        </div>
      )}
    </main>
  );
}
