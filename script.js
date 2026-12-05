document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const form = document.getElementById('inspectionForm');
  const feedback = document.getElementById('formFeedback');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const catalogCards = document.querySelectorAll('.catalog-card');

  if (filterBtns.length && catalogCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        catalogCards.forEach((card) => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = form.fullName.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const serviceSelect = form.serviceType;
      const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
      const message = form.message.value.trim();

      if (!fullName || !email || !phone) {
        feedback.textContent = 'Please fill in all required fields (Name, Email, and Phone).';
        feedback.className = 'form-feedback error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Please enter a valid work email address.';
        feedback.className = 'form-feedback error';
        return;
      }

      const whatsappText =
        `Hello Kalaimani Engineering Works,%0A` +
        `*Name / Company:* ${encodeURIComponent(fullName)}%0A` +
        `*Email:* ${encodeURIComponent(email)}%0A` +
        `*Phone:* ${encodeURIComponent(phone)}%0A` +
        `*Service Needed:* ${encodeURIComponent(serviceText)}%0A` +
        `*Details:* ${encodeURIComponent(message || 'N/A')}`;

      const whatsappUrl = `https://wa.me/919965039023?text=${whatsappText}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      feedback.textContent = `Opening WhatsApp to send your request for ${serviceText}.`;
      feedback.className = 'form-feedback success';
      form.reset();
    });
  }

  // 3D Tilt & Depth Effect for Cards
  const tiltCards = document.querySelectorAll('.service-card, .catalog-card, .industry-item');
  const maxTilt = 7;

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((centerY - y) / centerY) * maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });

  // Interactive 3D Fire Safety Wheel
  const wheelStage = document.getElementById('wheelStage');
  const wheelNodes = document.querySelectorAll('.wheel-node');
  const wheelReadout = document.getElementById('wheelReadout');

  const systemSpecs = {
    hydrant: {
      tag: '01 / Fire Hydrant System',
      desc: 'Jindal B/C Class GI Pipes, Butterfly & NRV Valves, 0–16 Kg Gauges & L&T Fire Fighting Panels.'
    },
    sprinkler: {
      tag: '02 / Fire Sprinkler System',
      desc: 'Engineered wet & dry sprinkler networks for spinning mills, garment factories, and warehouses.'
    },
    detection: {
      tag: '03 / Fire & Smoke Detection',
      desc: 'Addressable smoke & heat detectors, 1-mile industrial sirens, and Polycab/Finolex armoured cabling.'
    },
    extinguisher: {
      tag: '04 / Fire Extinguishers',
      desc: '2 Kg ABC & CO2 fire extinguishers with certified pressure testing, refilling, and annual tagging.'
    }
  };

  if (wheelStage) {
    wheelStage.addEventListener('mousemove', (e) => {
      const rect = wheelStage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 10;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
      wheelStage.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    wheelStage.addEventListener('mouseleave', () => {
      wheelStage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }

  if (wheelNodes.length && wheelReadout) {
    wheelNodes.forEach((node) => {
      const activateNode = () => {
        wheelNodes.forEach((n) => n.classList.remove('active'));
        node.classList.add('active');
        const key = node.getAttribute('data-system');
        const info = systemSpecs[key];
        if (info) {
          wheelReadout.innerHTML = `<span class="readout-tag">${info.tag}</span><p>${info.desc}</p>`;
        }
      };
      node.addEventListener('click', activateNode);
      node.addEventListener('mouseenter', activateNode);
    });
  }

  // Real-Time 3D Three.js Fire Safety Assembly
  const canvas = document.getElementById('threeWheelCanvas');
  if (canvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const size = Math.max(rect.width, 300);
      renderer.setSize(size, size, false);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const fireLight = new THREE.PointLight(0xff7500, 3.5, 15);
    fireLight.position.set(2.5, 2.5, 3);
    scene.add(fireLight);

    const rimLight = new THREE.PointLight(0xd73502, 2.5, 15);
    rimLight.position.set(-3, -2, 2);
    scene.add(rimLight);

    // 3D Assembly Group
    const assembly = new THREE.Group();
    scene.add(assembly);

    // Outer Fire-Red Torus Ring
    const outerGeo = new THREE.TorusGeometry(1.65, 0.08, 24, 96);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xd73502,
      metalness: 0.75,
      roughness: 0.25,
      emissive: 0x801100,
      emissiveIntensity: 0.35
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    assembly.add(outerRing);

    // Inner Golden-Amber Gyro Ring
    const innerGeo = new THREE.TorusGeometry(1.22, 0.045, 20, 80);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xfac000,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0xfc6400,
      emissiveIntensity: 0.25
    });
    const innerRing = new THREE.Mesh(innerGeo, innerMat);
    innerRing.rotation.x = Math.PI / 5;
    assembly.add(innerRing);

    // 8 Radial 3D Spokes
    const spokeGeo = new THREE.CylinderGeometry(0.02, 0.02, 3.2, 12);
    const spokeMat = new THREE.MeshStandardMaterial({
      color: 0x3f3f46,
      metalness: 0.9,
      roughness: 0.3
    });
    for (let i = 0; i < 4; i++) {
      const spoke = new THREE.Mesh(spokeGeo, spokeMat);
      spoke.rotation.z = (i * Math.PI) / 4;
      assembly.add(spoke);
    }

    // Floating 3D Ember Particles
    const particleCount = 45;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 4.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xff7500,
      size: 0.045,
      transparent: true,
      opacity: 0.75
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Drag to rotate
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      assembly.rotation.y += dx * 0.01;
      assembly.rotation.x += dy * 0.01;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    const animate = () => {
      requestAnimationFrame(animate);
      if (!isDragging) {
        assembly.rotation.z += 0.004;
        innerRing.rotation.y += 0.008;
      }
      particles.rotation.y -= 0.0015;
      renderer.render(scene, camera);
    };
    animate();
  }
});
