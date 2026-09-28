import { useEffect, useRef } from "react";

export function ThreeArtifact() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frame = 0;
    let cleanup = () => {};

    void import("three").then((THREE) => {
      if (disposed) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const bronze = new THREE.MeshStandardMaterial({
        color: 0x8b5a2b,
        metalness: 0.78,
        roughness: 0.32,
      });
      const darkBronze = new THREE.MeshStandardMaterial({
        color: 0x3f2515,
        metalness: 0.7,
        roughness: 0.42,
      });

      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.07, 18, 120), bronze);
      group.add(halo);

      const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.025, 12, 96), darkBronze);
      group.add(innerHalo);

      for (let index = 0; index < 18; index += 1) {
        const angle = (index / 18) * Math.PI * 2;
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.34, 5), bronze);
        flame.position.set(Math.cos(angle) * 1.98, Math.sin(angle) * 1.98, 0);
        flame.rotation.z = angle - Math.PI / 2;
        group.add(flame);
      }

      const lotus = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.2, 0.22, 32), darkBronze);
      lotus.position.y = -1.9;
      group.add(lotus);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 1), bronze);
      core.scale.set(0.7, 1.8, 0.7);
      group.add(core);

      scene.add(new THREE.HemisphereLight(0xfff7e8, 0x392113, 2.6));
      const key = new THREE.DirectionalLight(0xffd89b, 5);
      key.position.set(3, 4, 5);
      scene.add(key);

      const resize = () => {
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.24;
        pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.16;
      };

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const render = () => {
        group.rotation.y += (pointer.x - group.rotation.y) * 0.035;
        group.rotation.x += (-pointer.y - group.rotation.x) * 0.035;
        if (!reducedMotion) group.rotation.z += 0.0007;
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(render);
      };

      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      render();

      cleanup = () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh) object.geometry.dispose();
        });
        bronze.dispose();
        darkBronze.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}