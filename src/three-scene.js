import * as THREE from 'three';

export class ChocolateViewer3D {
  constructor(canvasContainerId) {
    this.container = document.getElementById(canvasContainerId);
    if (!this.container) return;

    this.scene = new THREE.Scene();
    this.currentShape = 'heart';
    this.currentType = 'milk';
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.targetRotation = { x: 0.25, y: -0.4 };
    this.currentRotation = { x: 0.25, y: -0.4 };
    this.mouseNorm = { x: 0, y: 0 };
    this.isVisible = true;

    this.init();
    this.setupLights();
    this.createMaterials();
    this.createParticles();
    this.loadShape(this.currentShape, this.currentType);
    this.bindEvents();
    this.animate();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 500;

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 4.8);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;

    this.container.appendChild(this.renderer.domElement);

    // Group for chocolate object
    this.chocolateGroup = new THREE.Group();
    this.scene.add(this.chocolateGroup);
  }

  setupLights() {
    // Ambient fill
    const ambientLight = new THREE.AmbientLight(0xffeedd, 0.9);
    this.scene.add(ambientLight);

    // Warm golden key light
    const keyLight = new THREE.DirectionalLight(0xffe2b0, 3.2);
    keyLight.position.set(4, 5, 4);
    this.scene.add(keyLight);

    // Crisp soft rim light for edges
    const rimLight = new THREE.DirectionalLight(0xddeeff, 2.0);
    rimLight.position.set(-4, -2, -3);
    this.scene.add(rimLight);

    // Overhead shine
    const topLight = new THREE.PointLight(0xffa834, 1.8, 12);
    topLight.position.set(0, 4, 2);
    this.scene.add(topLight);
  }

  createMaterials() {
    // Milk Chocolate Material
    this.milkMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x54321d,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.5,
      clearcoatRoughness: 0.18,
      reflectivity: 0.6
    });

    // Dark Chocolate Material
    this.darkMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1f110b,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
      reflectivity: 0.7
    });

    // White Chocolate Material
    this.whiteMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf5ebd6,
      roughness: 0.32,
      metalness: 0.02,
      clearcoat: 0.4,
      clearcoatRoughness: 0.22,
      reflectivity: 0.5
    });

    // Gold Flake Material
    this.goldMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe5b244,
      roughness: 0.2,
      metalness: 0.9,
      clearcoat: 0.8
    });
  }

  createParticles() {
    const count = 120;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      scales[i] = Math.random() * 0.06 + 0.02;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xf3ca7e,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  getHeartShape() {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.25, y + 0.25);
    shape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.20, y, x, y);
    shape.bezierCurveTo(x - 0.30, y, x - 0.30, y + 0.35, x - 0.30, y + 0.35);
    shape.bezierCurveTo(x - 0.30, y + 0.55, x - 0.10, y + 0.77, x + 0.25, y + 1.0);
    shape.bezierCurveTo(x + 0.60, y + 0.77, x + 0.80, y + 0.55, x + 0.80, y + 0.35);
    shape.bezierCurveTo(x + 0.80, y + 0.35, x + 0.80, y, x + 0.50, y);
    shape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
    return shape;
  }

  getFlowerShape() {
    const shape = new THREE.Shape();
    const petals = 6;
    const rOuter = 0.9;
    const rInner = 0.55;
    const steps = 120;

    for (let i = 0; i <= steps; i++) {
      const theta = (i / steps) * Math.PI * 2;
      const r = rInner + (rOuter - rInner) * Math.pow(Math.cos(petals * theta * 0.5), 2);
      const px = Math.cos(theta) * r;
      const py = Math.sin(theta) * r;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
    return shape;
  }

  loadShape(shapeType, chocolateType = 'milk') {
    this.currentShape = shapeType;
    this.currentType = chocolateType;

    // Clear previous group children
    while (this.chocolateGroup.children.length > 0) {
      const obj = this.chocolateGroup.children[0];
      if (obj.geometry) obj.geometry.dispose();
      this.chocolateGroup.remove(obj);
    }

    let mat = this.milkMaterial;
    if (chocolateType === 'dark') mat = this.darkMaterial;
    if (chocolateType === 'white') mat = this.whiteMaterial;

    const extrudeSettings = {
      depth: 0.38,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.1,
      bevelThickness: 0.1
    };

    if (shapeType === 'heart') {
      const shape = this.getHeartShape();
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.center();
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, mat);
      mesh.scale.set(1.6, 1.6, 1.6);
      mesh.rotation.z = Math.PI; // flip heart right side up
      this.chocolateGroup.add(mesh);

      // Gold dust embellishments on top
      this.addGoldEmbellishment(0, 0.1, 0.35);

    } else if (shapeType === 'square') {
      // Rounded block
      const geom = new THREE.BoxGeometry(1.6, 1.6, 0.45, 16, 16, 16);
      geom.computeVertexNormals();
      const mesh = new THREE.Mesh(geom, mat);
      this.chocolateGroup.add(mesh);

      // Embossed inner frame
      const frameGeom = new THREE.BoxGeometry(1.2, 1.2, 0.5, 8, 8, 8);
      const frameMesh = new THREE.Mesh(frameGeom, mat);
      this.chocolateGroup.add(frameMesh);

      this.addGoldEmbellishment(0, 0, 0.28);

    } else if (shapeType === 'flower') {
      const shape = this.getFlowerShape();
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.center();
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, mat);
      mesh.scale.set(1.15, 1.15, 1.15);
      this.chocolateGroup.add(mesh);

      // Raised center dome (hazelnut center)
      const centerGeom = new THREE.SphereGeometry(0.32, 24, 24);
      centerGeom.scale(1, 1, 0.6);
      const centerMesh = new THREE.Mesh(centerGeom, mat);
      centerMesh.position.z = 0.25;
      this.chocolateGroup.add(centerMesh);

      this.addGoldEmbellishment(0, 0, 0.38);

    } else if (shapeType === 'dual') {
      // Half Dark, Half White Swirl (Dual Blend)
      const leftShape = new THREE.Shape();
      leftShape.moveTo(0, -0.9);
      leftShape.bezierCurveTo(-0.8, -0.5, -1.0, 0.4, -0.5, 0.9);
      leftShape.bezierCurveTo(-0.1, 1.0, 0, 0.9, 0, 0.9);
      leftShape.lineTo(0, -0.9);

      const rightShape = new THREE.Shape();
      rightShape.moveTo(0, -0.9);
      rightShape.bezierCurveTo(0.8, -0.5, 1.0, 0.4, 0.5, 0.9);
      rightShape.bezierCurveTo(0.1, 1.0, 0, 0.9, 0, 0.9);
      rightShape.lineTo(0, -0.9);

      const darkGeom = new THREE.ExtrudeGeometry(leftShape, extrudeSettings);
      darkGeom.center();
      const darkMesh = new THREE.Mesh(darkGeom, this.darkMaterial);
      darkMesh.position.x = -0.38;
      this.chocolateGroup.add(darkMesh);

      const whiteGeom = new THREE.ExtrudeGeometry(rightShape, extrudeSettings);
      whiteGeom.center();
      const whiteMesh = new THREE.Mesh(whiteGeom, this.whiteMaterial);
      whiteMesh.position.x = 0.38;
      this.chocolateGroup.add(whiteMesh);

      this.addGoldEmbellishment(0, 0, 0.32);
    }
  }

  addGoldEmbellishment(x, y, z) {
    const flakeCount = 12;
    const flakeGroup = new THREE.Group();
    for (let i = 0; i < flakeCount; i++) {
      const s = 0.03 + Math.random() * 0.04;
      const g = new THREE.CircleGeometry(s, 6);
      const m = new THREE.Mesh(g, this.goldMaterial);
      m.position.set(
        x + (Math.random() - 0.5) * 0.7,
        y + (Math.random() - 0.5) * 0.7,
        z + 0.01 + Math.random() * 0.02
      );
      m.rotation.z = Math.random() * Math.PI * 2;
      flakeGroup.add(m);
    }
    this.chocolateGroup.add(flakeGroup);
  }

  switchShape(shapeType, chocolateType) {
    if (chocolateType) this.currentType = chocolateType;

    // Trigger spin animation
    this.targetRotation.y += Math.PI * 2;
    setTimeout(() => {
      this.loadShape(shapeType, this.currentType);
    }, 200);
  }

  switchChocolateType(type) {
    this.loadShape(this.currentShape, type);
  }

  bindEvents() {
    const el = this.renderer.domElement;

    // Mouse / Touch interaction
    el.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      // Parallax tracking when not dragging
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      this.mouseNorm = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };

      if (this.isDragging) {
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        this.targetRotation.y += deltaX * 0.01;
        this.targetRotation.x += deltaY * 0.01;

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    });

    // Touch events for mobile
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
      if (this.isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
        const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

        this.targetRotation.y += deltaX * 0.01;
        this.targetRotation.x += deltaY * 0.01;

        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    // Resize
    window.addEventListener('resize', () => {
      if (!this.container) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w && h) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }
    });

    // Intersection Observer to pause when scrolled out
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        this.isVisible = entry.isIntersecting;
      });
    }, { threshold: 0.1 });
    observer.observe(this.container);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (!this.isVisible) return;

    // Idle spin & gentle floating
    const time = performance.now() * 0.001;

    if (!this.isDragging) {
      this.targetRotation.y += 0.004; // smooth slow auto-rotate
      // Subtle float oscillation
      this.chocolateGroup.position.y = Math.sin(time * 1.5) * 0.08;
    }

    // Smooth Lerp towards target rotation + mouse parallax
    this.currentRotation.x += (this.targetRotation.x + this.mouseNorm.y * 0.25 - this.currentRotation.x) * 0.06;
    this.currentRotation.y += (this.targetRotation.y + this.mouseNorm.x * 0.35 - this.currentRotation.y) * 0.06;

    this.chocolateGroup.rotation.x = this.currentRotation.x;
    this.chocolateGroup.rotation.y = this.currentRotation.y;

    // Drifting particles
    if (this.particles) {
      this.particles.rotation.y = time * 0.05;
      this.particles.rotation.x = time * 0.02;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
