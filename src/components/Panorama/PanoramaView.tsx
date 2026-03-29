import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

export interface PanoramaViewProps {
  imageUrl: string;
  className?: string;
  initialRotation?: {
    longitude: number; // in radians (0 = forward, π/2 = right)
    latitude: number; // in radians (0 = horizon, π/2 = up)
  };
  setNodeAngleFov: React.Dispatch<
    React.SetStateAction<number | null>
  >;
}

export const PanoramaView: React.FC<PanoramaViewProps> = ({
  imageUrl,
  className = "w-full h-full relative",
  initialRotation = { longitude: 0, latitude: 0 },
  setNodeAngleFov,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Cleanup previous scene
    container.style.position = "relative";
    container.style.overflow = "hidden";
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 0.1);
    cameraRef.current = camera;

    // Renderer configuration
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.8;

    const canvas = renderer.domElement;
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.cursor = "grab";
    container.appendChild(canvas);

    // Panorama sphere
    const geometry = new THREE.SphereGeometry(500, 64, 64);
    geometry.scale(-1, 1, 1); // Invert the sphere so textures render inside

    const texture = new THREE.TextureLoader().load(imageUrl, () => {
      renderer.render(scene, camera);
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const material = new THREE.MeshBasicMaterial({
      map: texture,
      toneMapped: true,
    });

    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

  // Controls setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controlsRef.current = controls;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.1;
  // Disable manual drag-rotation; we'll control horizontal rotation via cursor
  controls.enableRotate = false;
  controls.rotateSpeed = -0.7;
    controls.screenSpacePanning = false;
  // Lock vertical rotation to horizon so view is strictly side-on (2D-like)
  controls.minPolarAngle = Math.PI / 2;
  controls.maxPolarAngle = Math.PI / 2;

    // Set initial rotation
    // Helper to set camera horizontal angle (longitude) while keeping polar fixed at horizon
    const radius = 0.1;
    const setCameraLongitude = (longitude: number) => {
      if (!cameraRef.current || !controlsRef.current) return;
      const spherical = new THREE.Spherical(1, Math.PI / 2, longitude);
      const target = new THREE.Vector3().setFromSpherical(spherical);
      cameraRef.current.position.copy(target.multiplyScalar(radius));
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    };

    // Initialize camera based on initialRotation prop
    setCameraLongitude(initialRotation.longitude || 0);

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      // controls.update() still needed for damping to settle if enabled, though rotation is programmatic
      controls.update();

      // Compute current view direction spherical angles
      if (cameraRef.current) {
        const dir = new THREE.Vector3();
        cameraRef.current.getWorldDirection(dir);
        const sphericalDir = new THREE.Spherical().setFromVector3(dir);
        // Pass horizontal angle (theta) as FOV for node highlighting
        setNodeAngleFov(sphericalDir.theta);
      }

      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const onResize = () => {
      if (!cameraRef.current) return;
      cameraRef.current.aspect = container.clientWidth / container.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // Map pointer X position to horizontal rotation (longitude). This creates a "2D-like" side view:
    // left edge = -PI .. right edge = +PI (full horizontal sweep). We add initialRotation offset.
    const onPointerMove = (ev: PointerEvent) => {
      if (!container || !cameraRef.current) return;
      const rect = container.getBoundingClientRect();
      const x = (ev.clientX - rect.left) / rect.width; // 0..1
      const angle = (x - 0.5) * Math.PI * 2; // -PI .. PI
      setCameraLongitude(angle + (initialRotation.longitude || 0));
    };
    container.addEventListener("pointermove", onPointerMove);

    // Cleanup
    return () => {
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(animationRef.current!);
      controls.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      controlsRef.current = null;
      cameraRef.current = null;
      sceneRef.current = null;
    };
  }, [imageUrl, initialRotation, setNodeAngleFov]);

  // Update rotation when prop changes
  useEffect(() => {
    // When initialRotation prop changes, update camera longitude while keeping side view
    if (!controlsRef.current || !cameraRef.current) return;
    const longitude = initialRotation.longitude || 0;
    const spherical = new THREE.Spherical(1, Math.PI / 2, longitude);
    const target = new THREE.Vector3().setFromSpherical(spherical);
    controlsRef.current.target.set(0, 0, 0);
    cameraRef.current.position.copy(target.multiplyScalar(0.1));
    controlsRef.current.update();
  }, [initialRotation]);

  return <div ref={containerRef} className={className} />;
};
