
  const PALETTES = {
    day: {
      skyTop: "#4f7eb3",
      skyMid: "#89b2d9",
      skyHorizon: "#d6e2e8",
      sunGlow: "rgba(255, 250, 236, 0.36)",
      cloudLit: "#fbfaf5",
      cloudMid: "#e3eaf0",
      cloudShadow: "#b5c5d6",
      farPeak: "#8ba3bd",
      farPeakSnow: "#dde7f0",
      mainRockLit: "#8b8f94",
      mainRockMid: "#6f7985",
      mainRockShadow: "#4b5a6e",
      mainSnowLit: "#f7f8f5",
      mainSnowShadow: "#bccad9",
      hazeRidge: "#6d889c",
      valleyMist: "rgba(219, 230, 238, 0.55)",
      hillFar: "#567554",
      hillMidLit: "#6e8e4f",
      hillMidShadow: "#466341",
      hillNearLit: "#779652",
      hillNearShadow: "#4f6d42",
      roadBase: "#c7bca6",
      roadEdge: "#968a73",
      streamColor: "#8eb5cc",
      treeLit: "#3d5e37",
      treeShadow: "#243b26",
      chaletWood: "#694a33",
      chaletRoof: "#3d332c",
      chaletWindow: "#3a4652",
      fgBase: "#57733e",
      fgLit: "#75914d",
      fgShadow: "#3b522c",
      fgSoil: "#8c7a61",
      stoneLit: "#9e9b93",
      stoneShadow: "#5e5c57",
      flowerColors: ["#f7f5eb", "#e3c559", "#5c85c4"],
      filmTint: "rgba(245, 236, 218, 0.06)",
      starsAlpha: 0
    },
    afternoon: {
      skyTop: "#5c7699",
      skyMid: "#a6a9b5",
      skyHorizon: "#ebd0ad",
      sunGlow: "rgba(255, 214, 153, 0.45)",
      cloudLit: "#fff0d6",
      cloudMid: "#e6cdb5",
      cloudShadow: "#b39d94",
      farPeak: "#9e8e8e",
      farPeakSnow: "#f0dfd1",
      mainRockLit: "#a68973",
      mainRockMid: "#826f68",
      mainRockShadow: "#544c59",
      mainSnowLit: "#ffefd9",
      mainSnowShadow: "#c4b0ad",
      hazeRidge: "#7d7778",
      valleyMist: "rgba(238, 214, 184, 0.52)",
      hillFar: "#696e4b",
      hillMidLit: "#8c8244",
      hillMidShadow: "#525739",
      hillNearLit: "#968947",
      hillNearShadow: "#5b5e3b",
      roadBase: "#d1ba97",
      roadEdge: "#998263",
      streamColor: "#c4b39b",
      treeLit: "#4d5932",
      treeShadow: "#2b3622",
      chaletWood: "#73492c",
      chaletRoof: "#3b2c23",
      chaletWindow: "#d99b4e",
      fgBase: "#666b38",
      fgLit: "#8c8743",
      fgShadow: "#424a29",
      fgSoil: "#947858",
      stoneLit: "#ad9b88",
      stoneShadow: "#63574d",
      flowerColors: ["#fff3db", "#e8b44c", "#7a8fb8"],
      filmTint: "rgba(242, 198, 138, 0.10)",
      starsAlpha: 0
    },
    night: {
      skyTop: "#091121",
      skyMid: "#13223d",
      skyHorizon: "#23395c",
      sunGlow: "rgba(138, 172, 219, 0.14)",
      cloudLit: "#293d5e",
      cloudMid: "#1d2d47",
      cloudShadow: "#111b2e",
      farPeak: "#1d2d47",
      farPeakSnow: "#4e678a",
      mainRockLit: "#324666",
      mainRockMid: "#23334d",
      mainRockShadow: "#141f33",
      mainSnowLit: "#738eb5",
      mainSnowShadow: "#394f70",
      hazeRidge: "#1b2b42",
      valleyMist: "rgba(33, 52, 82, 0.48)",
      hillFar: "#162629",
      hillMidLit: "#1e332c",
      hillMidShadow: "#12211e",
      hillNearLit: "#22382e",
      hillNearShadow: "#13241e",
      roadBase: "#3b434d",
      roadEdge: "#252b33",
      streamColor: "#334d6e",
      treeLit: "#162921",
      treeShadow: "#0c1714",
      chaletWood: "#241d1a",
      chaletRoof: "#141212",
      chaletWindow: "#f5c26b",
      fgBase: "#16261d",
      fgLit: "#213628",
      fgShadow: "#0e1a14",
      fgSoil: "#2b2927",
      stoneLit: "#3c4654",
      stoneShadow: "#1e242e",
      flowerColors: ["#687c99", "#788596", "#4b6285"],
      filmTint: "rgba(18, 32, 58, 0.12)",
      starsAlpha: 0.85
    }
  };

  /* PRNG determinístico para preservar exatamente a mesma geografia em todos os temas */
  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s += 0x6d2b79f5;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Ruído 1D suavizado + fBm + Ridged Multifractal para relevo geológico */
  function createNoise1D(seed) {
    const rng = createRng(seed);
    const size = 512;
    const table = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      table[i] = rng() * 2 - 1;
    }

    function sample(x) {
      const xi = Math.floor(x);
      const xf = x - xi;
      const u = xf * xf * (3 - 2 * xf);
      const a = table[((xi % size) + size) % size];
      const b = table[(((xi + 1) % size) + size) % size];
      return a + (b - a) * u;
    }

    function fbm(x, octaves) {
      let val = 0;
      let amp = 0.5;
      let freq = 1;
      for (let i = 0; i < octaves; i++) {
        val += sample(x * freq) * amp;
        freq *= 2.03;
        amp *= 0.5;
      }
      return val;
    }

    function ridged(x, octaves) {
      let val = 0;
      let amp = 0.5;
      let freq = 1;
      for (let i = 0; i < octaves; i++) {
        const n = 1 - Math.abs(sample(x * freq));
        val += n * n * amp;
        freq *= 2.12;
        amp *= 0.5;
      }
      return val;
    }

    return { sample, fbm, ridged };
  }

  /* Textura de granulação analógica 35mm pré-computada */
  function createFilmGrainPattern(ctx) {
    const tile = document.createElement("canvas");
    tile.width = 128;
    tile.height = 128;
    const tctx = tile.getContext("2d");
    const img = tctx.createImageData(128, 128);
    const rng = createRng(199408);

    for (let i = 0; i < img.data.length; i += 4) {
      const grain = (rng() + rng() - 1) * 18;
      const v = Math.max(0, Math.min(255, 128 + grain));
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v - 2;
      img.data[i + 3] = 20;
    }
    tctx.putImageData(img, 0, 0);
    return ctx.createPattern(tile, "repeat");
  }

  class AlpineLandscapeRenderer {
    constructor(mainCanvas, transitionCanvas) {
      this.canvas = mainCanvas;
      this.ctx = mainCanvas.getContext("2d", { alpha: false });
      this.tCanvas = transitionCanvas;
      this.tCtx = transitionCanvas.getContext("2d", { alpha: false });
      this.currentTheme = "day";
      this.noise = createNoise1D(90210);
      this.grainPattern = createFilmGrainPattern(this.ctx);
      this.resizeTimer = null;
      this.handleResize = () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.resize(), 120);
      };
      this.resize();
      window.addEventListener("resize", this.handleResize);
    }

    destroy() {
      clearTimeout(this.resizeTimer);
      window.removeEventListener("resize", this.handleResize);
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;

      [this.canvas, this.tCanvas].forEach((el) => {
        el.width = Math.floor(w * dpr);
        el.height = Math.floor(h * dpr);
      });

      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.render(this.ctx, this.currentTheme, w, h);
    }

    setTheme(themeName) {
      if (!PALETTES[themeName] || themeName === this.currentTheme) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion) {
        this.currentTheme = themeName;
        this.render(this.ctx, themeName, w, h);
        return;
      }

      /* Renderiza o novo tema no buffer de transição e faz crossfade suave */
      this.render(this.tCtx, themeName, w, h);
      this.tCanvas.classList.add("is-fading");

      setTimeout(() => {
        this.currentTheme = themeName;
        this.render(this.ctx, themeName, w, h);
        this.tCanvas.classList.remove("is-fading");
      }, 480);
    }

    /* Enquadramento responsivo: preserva picos, vale e prado em telas estreitas */
    getViewportTransform(w) {
      if (w >= 900) {
        return { scaleX: 1, offsetX: 0 };
      }
      const virtualW = Math.max(w, 860);
      return {
        scaleX: virtualW / w,
        offsetX: (w - virtualW) * 0.46
      };
    }

    mapX(normX, w, vp) {
      return normX * w * vp.scaleX + vp.offsetX;
    }

    render(ctx, themeName, w, h) {
      const p = PALETTES[themeName];
      const vp = this.getViewportTransform(w);

      ctx.save();

      /* PLANO 5 — CÉU, HORIZONTE E NUVENS VOLUMOSAS */
      this.drawSkyAndClouds(ctx, p, w, h, vp);

      /* PLANO 4 — CADEIA MONTANHOSA ALPINA (ALPES SUÍÇOS / DOLOMITAS) */
      this.drawAlpineRange(ctx, p, w, h, vp);

      /* PLANO 3 — TRANSIÇÃO ATMOSFÉRICA E NEBLINA DE VALE */
      this.drawAtmosphericTransition(ctx, p, w, h, vp);

      /* PLANO 2 — VALE CENTRAL, COLINAS, CONÍFERAS, ESTRADA E CHALÉS */
      this.drawMidgroundValley(ctx, p, w, h, vp);

      /* PLANO 1 — PRIMEIRO PLANO: PRADO ALPINO, FLORES E TERRENO */
      this.drawForegroundMeadow(ctx, p, w, h, vp);

      /* ACABAMENTO FOTOGRÁFICO ANALÓGICO 35MM */
      this.applyAnalogFilmPass(ctx, p, w, h);

      ctx.restore();
    }

    drawSkyAndClouds(ctx, p, w, h, vp) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.62);
      skyGrad.addColorStop(0, p.skyTop);
      skyGrad.addColorStop(0.58, p.skyMid);
      skyGrad.addColorStop(1, p.skyHorizon);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      /* Difusão solar lateral natural */
      const sunX = this.mapX(0.22, w, vp);
      const sunY = h * 0.24;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, Math.max(w, h) * 0.55);
      sunGrad.addColorStop(0, p.sunGlow);
      sunGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h * 0.65);

      /* Estrelas discretas no modo Night */
      if (p.starsAlpha > 0) {
        const starRng = createRng(7712);
        for (let i = 0; i < 110; i++) {
          const sx = starRng() * w;
          const sy = starRng() * h * 0.36;
          const radius = starRng() > 0.85 ? 1.3 : 0.75;
          const alpha = (0.35 + starRng() * 0.65) * p.starsAlpha * (1 - sy / (h * 0.4));
          ctx.fillStyle = i % 5 === 0 ? `rgba(255, 236, 204, ${alpha})` : `rgba(225, 238, 255, ${alpha})`;
          ctx.fillRect(sx, sy, radius, radius);
        }
      }

      /* Formações de nuvens cumulus assimétricas com iluminação direcional */
      const cloudClusters = [
        { cx: 0.18, cy: 0.16, rx: 145, ry: 34, seed: 11 },
        { cx: 0.54, cy: 0.13, rx: 190, ry: 42, seed: 23 },
        { cx: 0.82, cy: 0.21, rx: 150, ry: 30, seed: 37 },
        { cx: 0.37, cy: 0.26, rx: 110, ry: 22, seed: 49 }
      ];

      cloudClusters.forEach((c) => {
        const rng = createRng(c.seed);
        const baseX = this.mapX(c.cx, w, vp);
        const baseY = h * c.cy;

        /* Base sombreada da nuvem */
        for (let i = 0; i < 16; i++) {
          const ox = (rng() - 0.5) * c.rx * 1.4;
          const oy = (rng() * 0.45) * c.ry;
          const r = c.ry * (0.55 + rng() * 0.65);
          ctx.fillStyle = p.cloudShadow;
          ctx.globalAlpha = 0.42;
          ctx.beginPath();
          ctx.ellipse(baseX + ox, baseY + oy + 6, r * 1.35, r * 0.78, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        /* Corpo intermediário */
        const rngMid = createRng(c.seed + 100);
        for (let i = 0; i < 18; i++) {
          const ox = (rngMid() - 0.5) * c.rx * 1.35;
          const oy = (rngMid() - 0.55) * c.ry * 0.9;
          const r = c.ry * (0.5 + rngMid() * 0.72);
          ctx.fillStyle = p.cloudMid;
          ctx.globalAlpha = 0.62;
          ctx.beginPath();
          ctx.ellipse(baseX + ox, baseY + oy, r * 1.3, r * 0.82, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        /* Cristas iluminadas pelo sol (topo esquerdo) */
        const rngLit = createRng(c.seed + 200);
        for (let i = 0; i < 14; i++) {
          const ox = (rngLit() - 0.54) * c.rx * 1.25;
          const oy = -Math.abs(rngLit() * c.ry * 0.75);
          const r = c.ry * (0.45 + rngLit() * 0.6);
          ctx.fillStyle = p.cloudLit;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.ellipse(baseX + ox - 5, baseY + oy - 3, r * 1.25, r * 0.78, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
    }

    drawAlpineRange(ctx, p, w, h, vp) {
      const steps = 220;

      /* Cadeia distante no horizonte (menor contraste, tom frio) */
      ctx.beginPath();
      ctx.moveTo(0, h * 0.65);
      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = this.mapX(nx, w, vp);
        const ridge = this.noise.ridged(nx * 4.6 + 2.1, 4);
        const mass = Math.sin(nx * Math.PI * 1.15 + 0.2) * 0.05;
        const y = h * (0.44 - ridge * 0.14 - mass);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * 0.65);
      ctx.closePath();
      ctx.fillStyle = p.farPeak;
      ctx.fill();

      /* Cadeia Alpina Principal — Picos assimétricos, cristas rochosas e neve em fendas */
      const peakPoints = [];
      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = this.mapX(nx, w, vp);

        /* Envelope geográfico assimétrico (maciço dominante à direita + crista à esquerda) */
        const massifRight = Math.exp(-Math.pow((nx - 0.71) / 0.19, 2)) * 0.17;
        const massifLeft = Math.exp(-Math.pow((nx - 0.24) / 0.17, 2)) * 0.11;
        const centerCol = Math.exp(-Math.pow((nx - 0.47) / 0.11, 2)) * -0.035;
        const crags = this.noise.ridged(nx * 7.8 + 0.7, 5) * 0.125;
        const fineRock = this.noise.fbm(nx * 24, 3) * 0.015;

        const y = h * (0.46 - massifRight - massifLeft - centerCol - crags - fineRock);
        peakPoints.push({ x, y, nx });
      }

      /* Corpo rochoso base */
      ctx.beginPath();
      ctx.moveTo(0, h * 0.68);
      peakPoints.forEach((pt) => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(w, h * 0.68);
      ctx.closePath();
      ctx.fillStyle = p.mainRockMid;
      ctx.fill();

      /* Facetas rochosas iluminadas vs. sombreadas + neve em altitude */
      for (let i = 0; i < peakPoints.length - 1; i++) {
        const a = peakPoints[i];
        const b = peakPoints[i + 1];
        const slope = (b.y - a.y) / Math.max(1, b.x - a.x);
        const spurOffset = this.noise.fbm(a.nx * 18, 2) * 38;
        const footX = a.x + 28 + spurOffset;
        const footY = h * 0.56;

        /* Encosta voltada para a luz (esquerda) vs. sombra (direita) */
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(footX + (b.x - a.x), footY);
        ctx.lineTo(footX, footY);
        ctx.closePath();

        if (slope < -0.08) {
          ctx.fillStyle = p.mainRockLit;
        } else if (slope > 0.12) {
          ctx.fillStyle = p.mainRockShadow;
        } else {
          ctx.fillStyle = p.mainRockMid;
        }
        ctx.fill();

        /* Acúmulo coerente de neve nas cotas mais altas e fendas protegidas */
        const altitudeNorm = (h * 0.45 - a.y) / (h * 0.25);
        const gullySnow = this.noise.fbm(a.nx * 29 + 4.2, 2);
        if (altitudeNorm > 0.36 || (altitudeNorm > 0.2 && gullySnow > 0.18)) {
          const snowDepth = Math.max(8, altitudeNorm * 42 + gullySnow * 18);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(b.x + 8, b.y + snowDepth);
          ctx.lineTo(a.x + 6, a.y + snowDepth * 0.92);
          ctx.closePath();
          ctx.fillStyle = slope < 0.05 ? p.mainSnowLit : p.mainSnowShadow;
          ctx.fill();
        }
      }
    }

    drawAtmosphericTransition(ctx, p, w, h, vp) {
      const steps = 140;

      /* Colinas azuladas intermediárias */
      ctx.beginPath();
      ctx.moveTo(0, h * 0.72);
      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = this.mapX(nx, w, vp);
        const hill =
          Math.sin(nx * 5.2 + 0.5) * 0.025 +
          this.noise.fbm(nx * 6.5 + 3.4, 4) * 0.04;
        const y = h * (0.515 - hill);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * 0.72);
      ctx.closePath();
      ctx.fillStyle = p.hazeRidge;
      ctx.fill();

      /* Neblina atmosférica sutil no fundo do vale */
      const mistGrad = ctx.createLinearGradient(0, h * 0.47, 0, h * 0.59);
      mistGrad.addColorStop(0, "rgba(255,255,255,0)");
      mistGrad.addColorStop(0.5, p.valleyMist);
      mistGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, h * 0.47, w, h * 0.12);
    }

    drawMidgroundValley(ctx, p, w, h, vp) {
      const steps = 160;

      /* Colina distante do vale */
      ctx.beginPath();
      ctx.moveTo(0, h * 0.85);
      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = this.mapX(nx, w, vp);
        const y =
          h *
          (0.565 -
            Math.cos(nx * 4.4 - 0.6) * 0.032 +
            this.noise.fbm(nx * 5.5 + 8.1, 3) * 0.028);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * 0.85);
      ctx.closePath();
      ctx.fillStyle = p.hillFar;
      ctx.fill();

      /* Encosta esquerda iluminada descendo para o vale */
      ctx.beginPath();
      ctx.moveTo(0, h * 0.6);
      ctx.bezierCurveTo(
        this.mapX(0.22, w, vp),
        h * 0.59,
        this.mapX(0.45, w, vp),
        h * 0.66,
        this.mapX(0.68, w, vp),
        h * 0.69
      );
      ctx.lineTo(this.mapX(0.68, w, vp), h * 0.88);
      ctx.lineTo(0, h * 0.88);
      ctx.closePath();
      const leftSlopeGrad = ctx.createLinearGradient(0, h * 0.58, 0, h * 0.78);
      leftSlopeGrad.addColorStop(0, p.hillMidLit);
      leftSlopeGrad.addColorStop(1, p.hillNearLit);
      ctx.fillStyle = leftSlopeGrad;
      ctx.fill();

      /* Encosta direita com variação de luz e sombra */
      ctx.beginPath();
      ctx.moveTo(w, h * 0.585);
      ctx.bezierCurveTo(
        this.mapX(0.76, w, vp),
        h * 0.605,
        this.mapX(0.48, w, vp),
        h * 0.665,
        this.mapX(0.24, w, vp),
        h * 0.715
      );
      ctx.lineTo(this.mapX(0.24, w, vp), h * 0.92);
      ctx.lineTo(w, h * 0.92);
      ctx.closePath();
      const rightSlopeGrad = ctx.createLinearGradient(w * 0.3, h * 0.6, w, h * 0.8);
      rightSlopeGrad.addColorStop(0, p.hillNearShadow);
      rightSlopeGrad.addColorStop(0.55, p.hillNearLit);
      rightSlopeGrad.addColorStop(1, p.hillMidShadow);
      ctx.fillStyle = rightSlopeGrad;
      ctx.fill();

      /* Pequeno riacho alpino serpenteando no vale */
      ctx.beginPath();
      ctx.moveTo(this.mapX(0.42, w, vp), h * 0.635);
      ctx.bezierCurveTo(
        this.mapX(0.36, w, vp),
        h * 0.655,
        this.mapX(0.47, w, vp),
        h * 0.675,
        this.mapX(0.33, w, vp),
        h * 0.71
      );
      ctx.strokeStyle = p.streamColor;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      /* Estrada rural estreita serpenteando entre os campos */
      ctx.beginPath();
      ctx.moveTo(this.mapX(0.53, w, vp), h * 0.625);
      ctx.bezierCurveTo(
        this.mapX(0.61, w, vp),
        h * 0.655,
        this.mapX(0.43, w, vp),
        h * 0.69,
        this.mapX(0.64, w, vp),
        h * 0.745
      );
      ctx.bezierCurveTo(
        this.mapX(0.75, w, vp),
        h * 0.775,
        this.mapX(0.69, w, vp),
        h * 0.81,
        this.mapX(0.81, w, vp),
        h * 0.85
      );
      ctx.strokeStyle = p.roadEdge;
      ctx.lineWidth = 6.5;
      ctx.stroke();
      ctx.strokeStyle = p.roadBase;
      ctx.lineWidth = 3.8;
      ctx.stroke();

      /* Bosques de coníferas (pinheiros e abetos) distribuídos organicamente */
      const forestClusters = [
        { nx: 0.14, ny: 0.595, count: 16, scale: 0.68, spreadX: 0.09, spreadY: 0.025 },
        { nx: 0.28, ny: 0.635, count: 14, scale: 0.78, spreadX: 0.08, spreadY: 0.03 },
        { nx: 0.78, ny: 0.615, count: 18, scale: 0.75, spreadX: 0.11, spreadY: 0.03 },
        { nx: 0.86, ny: 0.695, count: 15, scale: 0.96, spreadX: 0.09, spreadY: 0.035 },
        { nx: 0.19, ny: 0.715, count: 11, scale: 1.05, spreadX: 0.07, spreadY: 0.03 }
      ];

      forestClusters.forEach((fc, idx) => {
        const rng = createRng(300 + idx * 41);
        for (let i = 0; i < fc.count; i++) {
          const tx = this.mapX(fc.nx + (rng() - 0.5) * fc.spreadX, w, vp);
          const ty = h * (fc.ny + (rng() - 0.5) * fc.spreadY);
          const s = fc.scale * (0.75 + rng() * 0.55);
          this.drawConiferTree(ctx, p, tx, ty, s);
        }
      });

      /* Pequenos chalés alpinos integrados ao vale */
      const chalets = [
        { nx: 0.49, ny: 0.648, scale: 0.78 },
        { nx: 0.525, ny: 0.656, scale: 0.72 },
        { nx: 0.61, ny: 0.692, scale: 0.92 },
        { nx: 0.39, ny: 0.682, scale: 0.85 }
      ];

      chalets.forEach((ch) => {
        this.drawAlpineChalet(ctx, p, this.mapX(ch.nx, w, vp), h * ch.ny, ch.scale);
      });
    }

    drawConiferTree(ctx, p, x, y, scale) {
      const treeH = 22 * scale;
      const baseW = 9 * scale;

      /* Tronco discreto */
      ctx.fillStyle = p.chaletRoof;
      ctx.fillRect(x - 1 * scale, y - 3 * scale, 2 * scale, 4 * scale);

      /* Camadas irregulares de galhos (sombra à direita, luz à esquerda) */
      for (let tier = 0; tier < 4; tier++) {
        const t = tier / 4;
        const tierY = y - treeH * (0.22 + t * 0.62);
        const tierW = baseW * (1 - t * 0.68);
        const tierH = treeH * 0.34;

        /* Lado iluminado */
        ctx.beginPath();
        ctx.moveTo(x, tierY - tierH);
        ctx.lineTo(x - tierW, tierY);
        ctx.lineTo(x, tierY - tierH * 0.12);
        ctx.closePath();
        ctx.fillStyle = p.treeLit;
        ctx.fill();

        /* Lado sombreado */
        ctx.beginPath();
        ctx.moveTo(x, tierY - tierH);
        ctx.lineTo(x + tierW * 0.95, tierY + 0.5);
        ctx.lineTo(x, tierY - tierH * 0.12);
        ctx.closePath();
        ctx.fillStyle = p.treeShadow;
        ctx.fill();
      }
    }

    drawAlpineChalet(ctx, p, x, y, scale) {
      const w = 16 * scale;
      const h = 9 * scale;

      /* Corpo de madeira */
      ctx.fillStyle = p.chaletWood;
      ctx.fillRect(x - w * 0.5, y - h, w, h);

      /* Telhado inclinado alpino */
      ctx.beginPath();
      ctx.moveTo(x - w * 0.66, y - h);
      ctx.lineTo(x, y - h * 1.68);
      ctx.lineTo(x + w * 0.66, y - h);
      ctx.closePath();
      ctx.fillStyle = p.chaletRoof;
      ctx.fill();

      /* Pequena janela */
      ctx.fillStyle = p.chaletWindow;
      ctx.fillRect(x - w * 0.22, y - h * 0.65, 2.4 * scale, 2.4 * scale);
      ctx.fillRect(x + w * 0.08, y - h * 0.65, 2.4 * scale, 2.4 * scale);
    }

    drawForegroundMeadow(ctx, p, w, h, vp) {
      const steps = 140;
      const horizonPts = [];

      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = this.mapX(nx, w, vp);
        const undulation =
          Math.cos(nx * 3.1 + 0.3) * 0.035 +
          this.noise.fbm(nx * 5.0 + 12.7, 3) * 0.022;
        const y = h * (0.775 - undulation);
        horizonPts.push({ x, y, nx });
      }

      /* Base orgânica do prado em primeiro plano */
      ctx.beginPath();
      ctx.moveTo(0, h);
      horizonPts.forEach((pt) => ctx.lineTo(pt.x, pt.y));
      ctx.lineTo(w, h);
      ctx.closePath();

      const fgGrad = ctx.createLinearGradient(0, h * 0.74, 0, h);
      fgGrad.addColorStop(0, p.fgLit);
      fgGrad.addColorStop(0.55, p.fgBase);
      fgGrad.addColorStop(1, p.fgShadow);
      ctx.fillStyle = fgGrad;
      ctx.fill();

      /* Trecho discreto de trilha de terra exposta à esquerda */
      ctx.beginPath();
      ctx.moveTo(this.mapX(0.08, w, vp), h);
      ctx.quadraticCurveTo(
        this.mapX(0.17, w, vp),
        h * 0.87,
        this.mapX(0.28, w, vp),
        h * 0.79
      );
      ctx.lineTo(this.mapX(0.31, w, vp), h * 0.795);
      ctx.quadraticCurveTo(
        this.mapX(0.21, w, vp),
        h * 0.88,
        this.mapX(0.14, w, vp),
        h
      );
      ctx.closePath();
      ctx.fillStyle = p.fgSoil;
      ctx.globalAlpha = 0.65;
      ctx.fill();
      ctx.globalAlpha = 1;

      /* Pequenas pedras parcialmente incorporadas ao terreno */
      const stones = [
        { nx: 0.16, ny: 0.88, rx: 10, ry: 5 },
        { nx: 0.64, ny: 0.91, rx: 14, ry: 6 },
        { nx: 0.79, ny: 0.84, rx: 8, ry: 4 }
      ];
      stones.forEach((st) => {
        const sx = this.mapX(st.nx, w, vp);
        const sy = h * st.ny;
        ctx.fillStyle = p.stoneShadow;
        ctx.beginPath();
        ctx.ellipse(sx + 2, sy + 2, st.rx, st.ry, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = p.stoneLit;
        ctx.beginPath();
        ctx.ellipse(sx, sy, st.rx * 0.92, st.ry * 0.85, -0.1, Math.PI, Math.PI * 2);
        ctx.fill();
      });

      /* Gramíneas de diferentes alturas e flores silvestres irregulares */
      const grassRng = createRng(8842);
      const bladeCount = Math.min(950, Math.floor(w * 0.72));

      for (let i = 0; i < bladeCount; i++) {
        const nx = grassRng();
        const depth = Math.pow(grassRng(), 0.82); // concentra detalhes mais próximos na base
        const x = this.mapX(nx, w, vp);
        const topY =
          h *
          (0.778 -
            (Math.cos(nx * 3.1 + 0.3) * 0.035 +
              this.noise.fbm(nx * 5.0 + 12.7, 3) * 0.022));
        const y = topY + depth * (h - topY);

        const bladeH = (4 + depth * 15) * (0.7 + grassRng() * 0.7);
        const lean = (grassRng() - 0.42) * (4 + depth * 6);

        ctx.strokeStyle =
          grassRng() > 0.45 ? p.fgLit : grassRng() > 0.3 ? p.fgBase : p.fgShadow;
        ctx.lineWidth = 0.8 + depth * 0.8;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + lean * 0.4, y - bladeH * 0.6, x + lean, y - bladeH);
        ctx.stroke();

        /* Pequenas flores silvestres esparsas */
        if (i % 19 === 0 && depth > 0.18) {
          const fc = p.flowerColors[i % p.flowerColors.length];
          ctx.fillStyle = fc;
          ctx.fillRect(x + lean - 1, y - bladeH - 1, 2.2, 2.2);
        }
      }
    }

    applyAnalogFilmPass(ctx, p, w, h) {
      /* Temperatura cromática sutil de filme Kodak/Fujifilm anos 90 */
      ctx.fillStyle = p.filmTint;
      ctx.fillRect(0, 0, w, h);

      /* Vinheta ótica muito suave de lente grande-angular 35mm */
      const vig = ctx.createRadialGradient(
        w * 0.5,
        h * 0.48,
        Math.min(w, h) * 0.38,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.78
      );
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(12, 16, 22, 0.22)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      /* Granulação fotográfica fina */
      if (this.grainPattern) {
        ctx.fillStyle = this.grainPattern;
        ctx.fillRect(0, 0, w, h);
      }
    }
  }

export default AlpineLandscapeRenderer;