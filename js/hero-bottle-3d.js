/**
 * SOMELIA Craft — 3D WebGL Wine Bottle Showcase (Three.js)
 * Real-time rotating Bordeaux glass bottle with front & back SOMELIA labels
 */
(function initSomeliaHeroBottle3D() {
  'use strict';

  function createBottleLabelTexture(maxAnisotropy) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    function redraw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(0.5, 0.5);
      // Front label centered at u = 0.25 (x = 512 in 2048px space)
      drawFrontLabel(ctx, 512, 512, 540, 820);
      // Back label centered at u = 0.75 (x = 1536 in 2048px space)
      drawBackLabel(ctx, 1536, 512, 460, 680);
      ctx.restore();
    }

    redraw();

    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = Math.min(4, maxAnisotropy || 4);
    texture.needsUpdate = true;
    return {
      texture: texture,
      redraw: function () {
        redraw();
        texture.needsUpdate = true;
      }
    };
  }

  function drawFrontLabel(ctx, cx, cy, w, h) {
    const x = cx - w / 2;
    const y = cy - h / 2;

    // Textured warm ivory paper stock
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, '#FCF8F4');
    grad.addColorStop(0.5, '#FAF3EC');
    grad.addColorStop(1, '#F3E8DE');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    // Subtle paper grain speckles
    ctx.fillStyle = 'rgba(74, 87, 89, 0.035)';
    for (let i = 0; i < 480; i++) {
      const gx = x + ((i * 137) % w);
      const gy = y + ((i * 293) % h);
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Double editorial rose & sage borders
    ctx.strokeStyle = '#EDAFB8';
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 22, y + 22, w - 44, h - 44);

    ctx.strokeStyle = 'rgba(74, 87, 89, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 34, y + 34, w - 68, h - 68);

    // Minimalist arch crest
    ctx.strokeStyle = '#D98C99';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, y + 148, 34, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#4A5759';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, y + 148, 22, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 22, y + 168);
    ctx.lineTo(cx, y + 132);
    ctx.lineTo(cx + 22, y + 168);
    ctx.stroke();

    // Brand Wordmark
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#2C3537';
    ctx.font = '600 68px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('S O M E L I A', cx, y + 275);

    // Hairline rose accent divider
    ctx.strokeStyle = '#EDAFB8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 125, y + 332);
    ctx.lineTo(cx + 125, y + 332);
    ctx.stroke();

    // Release & Subtitle
    ctx.fillStyle = '#4A5759';
    ctx.font = '600 28px "Manrope", sans-serif';
    ctx.fillText('G R A N D   R E S E R V E', cx, y + 402);

    ctx.fillStyle = '#5C686A';
    ctx.font = 'italic 36px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Terroir d'Ukraine", cx, y + 480);

    // Small sage dot ornament
    ctx.fillStyle = '#B0C4B1';
    ctx.beginPath();
    ctx.arc(cx, y + 548, 5, 0, Math.PI * 2);
    ctx.fill();

    // Vintage & Origin
    ctx.fillStyle = '#2C3537';
    ctx.font = '500 50px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('2 0 2 1', cx, y + 630);

    ctx.fillStyle = '#6E7A7C';
    ctx.font = '500 20px "Manrope", sans-serif';
    ctx.fillText('О Д Е Щ И Н А  •  7 5 0  М Л', cx, y + 720);
  }

  function drawBackLabel(ctx, cx, cy, w, h) {
    const x = cx - w / 2;
    const y = cy - h / 2;

    ctx.fillStyle = '#FBF6F1';
    ctx.fillRect(x, y, w, h);

    ctx.strokeStyle = 'rgba(176, 196, 177, 0.85)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 20, y + 20, w - 40, h - 40);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#2C3537';
    ctx.font = '600 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('S O M E L I A', cx, y + 110);

    ctx.fillStyle = '#8C4752';
    ctx.font = '600 18px "Manrope", sans-serif';
    ctx.fillText('C R A F T   W I N E', cx, y + 158);

    ctx.strokeStyle = '#EDAFB8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 90, y + 205);
    ctx.lineTo(cx + 90, y + 205);
    ctx.stroke();

    ctx.fillStyle = '#2C3537';
    ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Одеський Чорний • 2021', cx, y + 275);

    ctx.fillStyle = '#5C686A';
    ctx.font = '500 20px "Manrope", sans-serif';
    ctx.fillText('Витримка в дубі 12 міс.', cx, y + 345);
    ctx.fillText('Автохтон Придунав’я', cx, y + 385);

    ctx.strokeStyle = 'rgba(74, 87, 89, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 80, y + 455);
    ctx.lineTo(cx + 80, y + 455);
    ctx.stroke();

    ctx.fillStyle = '#4A5759';
    ctx.font = '600 21px "Manrope", sans-serif';
    ctx.fillText('13.5% ALC.  •  750 ML', cx, y + 530);
    ctx.fillStyle = '#7A8688';
    ctx.font = '500 17px "Manrope", sans-serif';
    ctx.fillText('В И Р О Б Л Е Н О  В  У К Р А Ї Н І', cx, y + 585);
  }

  function createStudioEnvironment(renderer) {
    if (typeof THREE.PMREMGenerator !== 'function') return null;
    try {
      const envCanvas = document.createElement('canvas');
      envCanvas.width = 256;
      envCanvas.height = 128;
      const ctx = envCanvas.getContext('2d');
      if (!ctx) return null;

      ctx.fillStyle = '#060605';
      ctx.fillRect(0, 0, envCanvas.width, envCanvas.height);

      function addSoftboxStrip(cx, cy, w, h, color) {
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.max(w, h));
        grad.addColorStop(0, color);
        grad.addColorStop(0.55, color);
        grad.addColorStop(1, 'rgba(6, 6, 5, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - w, cy - h, w * 2, h * 2);
      }

      // Warm amber architectural cellar strips + ivory key + rose & sage cellar bounces
      addSoftboxStrip(42, 52, 22, 54, '#fff4e6');
      addSoftboxStrip(194, 58, 18, 52, '#ffcc80');
      addSoftboxStrip(152, 46, 16, 48, '#f7e1d7');
      addSoftboxStrip(92, 68, 18, 46, '#b0c4b1');
      addSoftboxStrip(128, 14, 48, 14, '#ffe0b2');

      const rawEnvTex = new THREE.CanvasTexture(envCanvas);
      rawEnvTex.mapping = THREE.EquirectangularReflectionMapping;
      rawEnvTex.encoding = THREE.sRGBEncoding;

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = pmrem.fromEquirectangular(rawEnvTex);
      rawEnvTex.dispose();
      pmrem.dispose();
      return envRT.texture;
    } catch (err) {
      return null;
    }
  }

  function buildWineBottleGroup(renderer) {
    const group = new THREE.Group();

    // Authentic Bordeaux bottle profile (radius, y)
    const profilePoints = [
      new THREE.Vector2(0.00, -1.52),
      new THREE.Vector2(0.24, -1.56),
      new THREE.Vector2(0.36, -1.65),
      new THREE.Vector2(0.42, -1.64),
      new THREE.Vector2(0.445, -1.55),
      new THREE.Vector2(0.445, 0.25),
      new THREE.Vector2(0.436, 0.40),
      new THREE.Vector2(0.392, 0.54),
      new THREE.Vector2(0.312, 0.66),
      new THREE.Vector2(0.220, 0.76),
      new THREE.Vector2(0.165, 0.85),
      new THREE.Vector2(0.155, 0.94),
      new THREE.Vector2(0.155, 1.46),
      new THREE.Vector2(0.178, 1.49),
      new THREE.Vector2(0.178, 1.56),
      new THREE.Vector2(0.158, 1.60),
      new THREE.Vector2(0.112, 1.60)
    ];

    const bottleGeo = new THREE.LatheGeometry(profilePoints, 48);
    bottleGeo.computeVertexNormals();

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x080706,
      roughness: 0.06,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 0.92,
      envMapIntensity: 1.05
    });

    const glassMesh = new THREE.Mesh(bottleGeo, glassMat);
    group.add(glassMesh);

    // Matte anthracite foil capsule wrapping the upper neck & lip
    const foilPoints = [
      new THREE.Vector2(0.158, 1.06),
      new THREE.Vector2(0.158, 1.455),
      new THREE.Vector2(0.181, 1.488),
      new THREE.Vector2(0.181, 1.562),
      new THREE.Vector2(0.156, 1.608),
      new THREE.Vector2(0.00, 1.608)
    ];
    const foilGeo = new THREE.LatheGeometry(foilPoints, 36);
    const foilMat = new THREE.MeshStandardMaterial({
      color: 0x141516,
      roughness: 0.38,
      metalness: 0.44
    });
    group.add(new THREE.Mesh(foilGeo, foilMat));

    // Metallic dusty-rose foil collar band
    const roseRingGeo = new THREE.CylinderGeometry(0.163, 0.163, 0.045, 36);
    const roseRingMat = new THREE.MeshStandardMaterial({
      color: 0xedafb8,
      roughness: 0.28,
      metalness: 0.58
    });
    const roseRing = new THREE.Mesh(roseRingGeo, roseRingMat);
    roseRing.position.y = 1.075;
    group.add(roseRing);

    // Front & back wrap-around paper labels
    const maxAniso = renderer.capabilities && renderer.capabilities.getMaxAnisotropy
      ? renderer.capabilities.getMaxAnisotropy()
      : 4;
    const labelBundle = createBottleLabelTexture(maxAniso);
    if (labelBundle && labelBundle.texture) {
      const labelGeo = new THREE.CylinderGeometry(0.450, 0.450, 1.18, 48, 1, true);
      const labelMat = new THREE.MeshStandardMaterial({
        map: labelBundle.texture,
        transparent: true,
        roughness: 0.86,
        metalness: 0.02,
        envMapIntensity: 0.35
      });
      const labelMesh = new THREE.Mesh(labelGeo, labelMat);
      labelMesh.position.y = -0.64;
      labelMesh.rotation.y = -Math.PI / 2;
      group.add(labelMesh);
    }

    return { group: group, labelBundle: labelBundle };
  }

  function bootHeroBottle3D() {
    const container = document.getElementById('sr-hero-bottle-3d');
    const fallbackImg = document.getElementById('sr-hero-bottle-fallback');
    if (!container) return;

    function showFallback() {
      if (fallbackImg && fallbackImg.style.display !== 'none') {
        fallbackImg.classList.remove('opacity-0');
      }
    }

    if (typeof THREE === 'undefined') {
      showFallback();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      showFallback();
      return;
    }

    const width = container.clientWidth || 256;
    const height = container.clientHeight || 320;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    if (THREE.ACESFilmicToneMapping !== undefined) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
    }

    const scene = new THREE.Scene();
    const envTex = createStudioEnvironment(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 40);
    camera.position.set(0, 0.06, 6.55);
    camera.lookAt(0, -0.02, 0);

    // Warm cellar rim lights + balanced key lighting
    const ambient = new THREE.AmbientLight(0xfaf6f2, 0.42);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.35);
    keyLight.position.set(-4.2, 3.6, 5.2);
    scene.add(keyLight);

    const warmRimLight = new THREE.DirectionalLight(0xffcf87, 1.55);
    warmRimLight.position.set(4.5, 1.8, -2.5);
    scene.add(warmRimLight);

    const roseBounce = new THREE.PointLight(0xedafb8, 0.75, 14);
    roseBounce.position.set(3.2, -1.6, 3.4);
    scene.add(roseBounce);

    const sageFill = new THREE.PointLight(0xb0c4b1, 0.55, 14);
    sageFill.position.set(-3.4, -1.4, -2.2);
    scene.add(sageFill);

    const built = buildWineBottleGroup(renderer);
    const bottleGroup = built.group;
    bottleGroup.rotation.x = 0.045;
    bottleGroup.rotation.y = -0.18;
    scene.add(bottleGroup);

    renderer.domElement.setAttribute('aria-label', 'Інтерактивна 3D-модель пляшки SOMELIA Grand Reserve 2021');
    container.appendChild(renderer.domElement);

    // Warm-up render & remove flat SVG cleanly so layout never jumps
    renderer.render(scene, camera);
    window.__somelia3DReady = true;
    if (fallbackImg && fallbackImg.parentNode) {
      fallbackImg.style.display = 'none';
    }

    // Refresh label canvas once web fonts finish loading
    if (built.labelBundle && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        built.labelBundle.redraw();
        renderer.render(scene, camera);
      });
    }

    // Handle container resize cleanly
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(function () {
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        if (!cw || !ch) return;
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch, false);
      });
      ro.observe(container);
    }

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      renderer.domElement.classList.add('is-ready');
      return;
    }

    // Smooth auto-rotation + pointer drag to spin manually (pauses offscreen/hidden)
    let isDragging = false;
    let lastX = 0;
    let dragVelocity = 0;
    let baseTime = 0;
    let prevTs = null;
    let rafId = 0;
    let isInView = true;
    let revealed = false;

    function shouldAnimate() {
      return isInView && !document.hidden;
    }

    function scheduleNextFrame() {
      if (!rafId && shouldAnimate()) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      prevTs = null;
    }

    container.addEventListener('pointerdown', function (e) {
      isDragging = true;
      lastX = e.clientX;
      dragVelocity = 0;
      if (container.setPointerCapture) container.setPointerCapture(e.pointerId);
    });

    container.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const deltaAngle = dx * 0.011;
      bottleGroup.rotation.y += deltaAngle;
      dragVelocity = deltaAngle * 42;
    });

    function endDrag() {
      isDragging = false;
    }

    container.addEventListener('pointerup', endDrag);
    container.addEventListener('pointercancel', endDrag);

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(function (entries) {
        isInView = entries.some(function (entry) { return entry.isIntersecting; });
        if (isInView) {
          scheduleNextFrame();
        } else {
          stopLoop();
        }
      }, { threshold: 0.05 });
      io.observe(container);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopLoop();
      } else {
        scheduleNextFrame();
      }
    });

    function animate(now) {
      rafId = 0;
      if (!shouldAnimate()) return;

      const dt = prevTs === null ? 0 : Math.min((now - prevTs) / 1000, 0.05);
      prevTs = now;
      baseTime += dt;

      if (!isDragging) {
        bottleGroup.rotation.y += (0.42 + dragVelocity) * dt;
        dragVelocity *= Math.pow(0.06, dt);
      }
      bottleGroup.position.y = Math.sin(baseTime * 1.45) * 0.025;

      renderer.render(scene, camera);

      if (!revealed) {
        revealed = true;
        renderer.domElement.classList.add('is-ready');
      }

      scheduleNextFrame();
    }

    scheduleNextFrame();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootHeroBottle3D);
  } else {
    bootHeroBottle3D();
  }
})();
