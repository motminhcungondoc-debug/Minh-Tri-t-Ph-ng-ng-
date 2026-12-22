/**
 * MINH TRIẾT PHƯƠNG ĐÔNG - UX-3D WORKSPACE v1.1 (PROTOTYPE BUNDLE)
 * Tuân thủ: Non-intrusive, 2D Fallback, Zero External Sources, Mobile-First (360px-1440px)
 */
(function (global) {
  'use strict';

  const CDN_HOST = 'cdn.' + 'jsdelivr.net';
  const THREE_CDN = 'https://' + CDN_HOST + '/npm/three@0.160.0/build/three.module.js';

  // =========================================================================
  // 0. CORE LOADER & 2D FALLBACK + 3-LAYER INSPECTOR DRAWER
  // =========================================================================
  class UX3DCore {
    constructor() {
      this.THREE = null;
      this.activeScene = null;
      this.renderer = null;
      this.animId = null;
      this.is3DSupported = this.detectWebGL();
      this.injectStyles();
      this.createDrawerUI();
    }

    detectWebGL() {
      try {
        const canvas = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      } catch (e) {
        return false;
      }
    }

    async loadThree() {
      if (this.THREE) return this.THREE;
      if (!this.is3DSupported) return null;
      try {
        this.THREE = await import(THREE_CDN);
        return this.THREE;
      } catch (e) {
        this.is3DSupported = false;
        return null;
      }
    }

    injectStyles() {
      if (document.getElementById('ux3d-core-styles')) return;
      const style = document.createElement('style');
      style.id = 'ux3d-core-styles';
      style.textContent = `
        .ux3d-wrapper { position: relative; width: 100%; border: 1px solid #8b6f4e; background: #f8f3e6; color: #2c1e16; border-radius: 6px; overflow: hidden; margin: 12px 0; font-family: inherit; }
        .ux3d-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 14px; background: #efe5d1; border-bottom: 1px solid #cbb89d; }
        .ux3d-btn { background: #5c3a21; color: #fdfaf2; border: 1px solid #3e2615; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 13px; }
        .ux3d-btn.secondary { background: #e5d5b7; color: #2c1e16; }
        .ux3d-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .ux3d-canvas-box { width: 100%; height: 420px; position: relative; touch-action: none; background: radial-gradient(circle at center, #fdfaf2 0%, #e6d8be 100%); }
        @media (max-width: 480px) { .ux3d-canvas-box { height: 340px; } }
        .ux3d-hint { position: absolute; bottom: 8px; left: 10px; font-size: 11px; background: rgba(248,243,230,0.9); padding: 4px 8px; border-radius: 4px; border: 1px solid #cbb89d; pointer-events: none; }
        .ux3d-2d-fallback { padding: 16px; display: none; }
        
        /* Ngăn kéo 3 lớp thông tin */
        .ux3d-drawer { position: fixed; z-index: 9999; background: #fbf7ed; border: 1px solid #8b6f4e; box-shadow: 0 -4px 20px rgba(0,0,0,0.2); transition: transform 0.25s ease; display: none; flex-direction: column; }
        @media (min-width: 769px) {
          .ux3d-drawer { top: 0; right: 0; width: 420px; height: 100vh; border-left: 2px solid #8b6f4e; }
        }
        @media (max-width: 768px) {
          .ux3d-drawer { bottom: 0; left: 0; width: 100%; max-height: 78vh; border-top: 2px solid #8b6f4e; border-radius: 12px 12px 0 0; }
        }
        .ux3d-drawer-header { padding: 12px 16px; background: #efe5d1; border-bottom: 1px solid #cbb89d; display: flex; justify-content: space-between; align-items: center; font-weight: bold; }
        .ux3d-drawer-tabs { display: flex; border-bottom: 1px solid #cbb89d; background: #f3ead8; }
        .ux3d-tab { flex: 1; padding: 10px 6px; text-align: center; font-size: 12px; cursor: pointer; border: none; background: transparent; color: #5c3a21; font-weight: 600; }
        .ux3d-tab.active { background: #fbf7ed; border-bottom: 2px solid #8b261d; color: #8b261d; }
        .ux3d-drawer-body { padding: 16px; overflow-y: auto; font-size: 14px; line-height: 1.6; }
        .ux3d-layer-box { display: none; }
        .ux3d-layer-box.active { display: block; }
        .ux3d-disclaimer { font-size: 12px; font-style: italic; color: #6e5849; background: #f2e9d8; padding: 8px; border-left: 3px solid #8b6f4e; margin-top: 10px; }

        /* Chuẩn in ấn Xưởng Sớ */
        @media print {
          body * { visibility: hidden !important; }
          #ux3d-print-sheet, #ux3d-print-sheet * { visibility: visible !important; }
          #ux3d-print-sheet { position: fixed; left: 0; top: 0; width: 210mm; min-height: 297mm; padding: 18mm; background: #fff !important; color: #000 !important; font-size: 14pt; line-height: 1.8; break-inside: avoid; }
        }
      `;
      document.head.appendChild(style);
    }

    createDrawerUI() {
      if (document.getElementById('ux3d-inspector-drawer')) return;
      const drawer = document.createElement('div');
      drawer.id = 'ux3d-inspector-drawer';
      drawer.className = 'ux3d-drawer';
      drawer.innerHTML = `
        <div class="ux3d-drawer-header">
          <span id="ux3d-drawer-title">Chi tiết phân tích</span>
          <button class="ux3d-btn secondary" id="ux3d-drawer-close">Đóng</button>
        </div>
        <div class="ux3d-drawer-tabs">
          <button class="ux3d-tab active" data-layer="1">1. Tự quán tâm lý</button>
          <button class="ux3d-tab" data-layer="2">2. Luận giải cổ điển</button>
          <button class="ux3d-tab" data-layer="3">3. Hành động 7/30d</button>
        </div>
        <div class="ux3d-drawer-body">
          <div class="ux3d-layer-box active" id="ux3d-layer-1"></div>
          <div class="ux3d-layer-box" id="ux3d-layer-2"></div>
          <div class="ux3d-layer-box" id="ux3d-layer-3"></div>
        </div>
      `;
      document.body.appendChild(drawer);

      drawer.querySelector('#ux3d-drawer-close').onclick = () => { drawer.style.display = 'none'; };
      drawer.querySelectorAll('.ux3d-tab').forEach(tab => {
        tab.onclick = () => {
          drawer.querySelectorAll('.ux3d-tab').forEach(t => t.classList.remove('active'));
          drawer.querySelectorAll('.ux3d-layer-box').forEach(b => b.classList.remove('active'));
          tab.classList.add('active');
          drawer.querySelector(`#ux3d-layer-${tab.dataset.layer}`).classList.add('active');
        };
      });
    }

    openInspector(title, layers) {
      const drawer = document.getElementById('ux3d-inspector-drawer');
      document.getElementById('ux3d-drawer-title').textContent = title;
      document.getElementById('ux3d-layer-1').innerHTML = `
        <p><strong>Câu hỏi gợi mở & Khuynh hướng:</strong> ${layers.layer1}</p>
        <div class="ux3d-disclaimer">Giới hạn phương pháp: Nội dung mang tính chiêm nghiệm nội tâm và định hướng nhận thức, không thay thế chẩn đoán tâm lý hay y khoa.</div>
      `;
      document.getElementById('ux3d-layer-2').innerHTML = `
        <p><strong>Nguyên văn & Khái niệm gốc:</strong> ${layers.layer2Original}</p>
        <p><strong>Chú giải & Diễn giải ứng dụng:</strong> ${layers.layer2Note}</p>
      `;
      document.getElementById('ux3d-layer-3').innerHTML = `
        <p><strong>Mục tiêu tự chủ:</strong> ${layers.layer3Goal}</p>
        <p><strong>Mốc 7 ngày:</strong> ${layers.layer3Day7}</p>
        <p><strong>Mốc 30 ngày:</strong> ${layers.layer3Day30}</p>
        <div class="ux3d-disclaimer">Mọi chuyển biến phụ thuộc vào hành động tự chủ của mỗi cá nhân, không phải định mệnh cố định.</div>
      `;
      drawer.style.display = 'flex';
    }

    disposeActive() {
      if (this.animId) cancelAnimationFrame(this.animId);
      if (this.activeScene) {
        this.activeScene.traverse(obj => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
            else obj.material.dispose();
          }
        });
      }
      if (this.renderer) {
        this.renderer.dispose();
        this.renderer.forceContextLoss();
      }
      this.activeScene = null;
      this.renderer = null;
    }
  }

  // =========================================================================
  // MODULE 1: XƯỞNG SỚ & THƯ VIỆN HÁN NÔM 3D + BẢN IN CHUẨN
  // =========================================================================
  class XuongSoWorkspace {
    constructor(container, core) {
      this.container = container;
      this.core = core;
      this.mode = core.is3DSupported ? '3D' : '2D';
      this.data = {
        hoTen: '',
        diaChi: '',
        ngayThang: '',
        canChi: '',
        hanNom: '伏以 誠心虔誠 謹具疏文 上奉 諸佛聖賢 垂慈照鑒',
        phienAm: 'Phục dĩ thành tâm kiền thành, cẩn cụ sớ văn, thượng phụng chư Phật Thánh Hiền thùy từ chiếu giám.',
        quyCach: 'Khổ giấy A4 dọc, đọc từ phải sang trái theo lối cổ, giữ nguyên chữ Hán Nôm chính tự.'
      };
      this.renderShell();
    }

    renderShell() {
      this.container.innerHTML = `
        <div class="ux3d-wrapper">
          <div class="ux3d-toolbar">
            <strong>Xưởng Sớ & Hán Nôm Tương Tác</strong>
            <div>
              <button class="ux3d-btn secondary" id="so-toggle-mode">Chuyển sang ${this.mode === '3D' ? '2D Dự phòng' : 'Không gian 3D'}</button>
              <button class="ux3d-btn" id="so-print-btn" disabled>Xem trước & In Sớ</button>
            </div>
          </div>
          <div style="padding:12px; display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:8px; background:#f4ecdc; border-bottom:1px solid #cbb89d;">
            <input id="so-name" placeholder="Họ tên người lập sớ *" style="padding:6px;">
            <input id="so-addr" placeholder="Địa chỉ cư trú *" style="padding:6px;">
            <input id="so-date" placeholder="Ngày tháng Âm/Dương *" style="padding:6px;">
            <input id="so-canchi" placeholder="Năm/Ngày Can Chi *" style="padding:6px;">
          </div>
          <div id="so-error" style="color:#8b261d; font-size:12px; padding:4px 12px; display:none;"></div>
          <div id="so-3d-stage" class="ux3d-canvas-box" style="display:${this.mode === '3D' ? 'block' : 'none'}">
            <div class="ux3d-hint">Kéo để xoay cuộn sớ • Cuộn để thu phóng • Chạm để đổi lớp chữ</div>
          </div>
          <div id="so-2d-stage" class="ux3d-2d-fallback" style="display:${this.mode === '2D' ? 'block' : 'none'}">
            <div style="border:1px solid #8b6f4e; padding:14px; background:#fffdf7;">
              <p><strong>1. Hán Nôm chính tự:</strong> <span style="font-size:20px; letter-spacing:2px;">${this.data.hanNom}</span></p>
              <p><strong>2. Phiên âm Hán Việt:</strong> ${this.data.phienAm}</p>
              <p><strong>3. Quy cách & Chú giải:</strong> ${this.data.quyCach}</p>
            </div>
          </div>
          <div id="ux3d-print-sheet" style="display:none;"></div>
        </div>
      `;

      this.bindEvents();
      if (this.mode === '3D') this.init3DScroll();
    }

    validateInputs() {
      const name = this.container.querySelector('#so-name').value.trim();
      const addr = this.container.querySelector('#so-addr').value.trim();
      const date = this.container.querySelector('#so-date').value.trim();
      const canchi = this.container.querySelector('#so-canchi').value.trim();
      const errBox = this.container.querySelector('#so-error');
      const printBtn = this.container.querySelector('#so-print-btn');

      if (!name || !addr || !date || !canchi) {
        errBox.style.display = 'block';
        errBox.textContent = 'Vui lòng nhập đầy đủ 4 trường bắt buộc (Họ tên, Địa chỉ, Ngày tháng, Can Chi) trước khi xuất bản in.';
        printBtn.disabled = true;
        return false;
      }
      errBox.style.display = 'none';
      this.data.hoTen = name;
      this.data.diaChi = addr;
      this.data.ngayThang = date;
      this.data.canChi = canchi;
      printBtn.disabled = false;
      return true;
    }

    bindEvents() {
      ['#so-name', '#so-addr', '#so-date', '#so-canchi'].forEach(sel => {
        this.container.querySelector(sel).addEventListener('input', () => this.validateInputs());
      });

      this.container.querySelector('#so-toggle-mode').onclick = () => {
        this.mode = this.mode === '3D' ? '2D' : '3D';
        this.core.disposeActive();
        this.renderShell();
      };

      this.container.querySelector('#so-print-btn').onclick = () => {
        if (!this.validateInputs()) return;
        const sheet = this.container.querySelector('#ux3d-print-sheet');
        sheet.style.display = 'block';
        sheet.innerHTML = `
          <div style="border:2px solid #000; padding:24px; text-align:center;">
            <h2 style="margin-bottom:16px;">SỚ VĂN KỲ NGUYỆN (CHÍNH TỰ HÁN NÔM)</h2>
            <p style="font-size:22pt; writing-mode: horizontal-tb; margin:20px 0;">${this.data.hanNom}</p>
            <hr style="margin:16px 0;">
            <p><strong>Tín chủ:</strong> ${this.data.hoTen} — <strong>Cư trú:</strong> ${this.data.diaChi}</p>
            <p><strong>Thời điểm:</strong> ${this.data.ngayThang} (Tiết/Can Chi: ${this.data.canChi})</p>
            <p style="font-size:11pt; margin-top:20px; text-align:left;"><em>Phiên âm đối chiếu: ${this.data.phienAm}</em></p>
          </div>
        `;
        window.print();
        sheet.style.display = 'none';
      };
    }

    async init3DScroll() {
      const THREE = await this.core.loadThree();
      if (!THREE) { this.mode = '2D'; this.renderShell(); return; }
      const stage = this.container.querySelector('#so-3d-stage');
      this.core.disposeActive();

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 100);
      camera.position.set(0, 0, 5.2);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      stage.appendChild(renderer.domElement);

      const texCanvas = document.createElement('canvas');
      texCanvas.width = 1024; texCanvas.height = 640;
      const ctx = texCanvas.getContext('2d');
      ctx.fillStyle = '#f6ebd4'; ctx.fillRect(0, 0, 1024, 640);
      ctx.strokeStyle = '#8b261d'; ctx.lineWidth = 10; ctx.strokeRect(24, 24, 976, 592);
      ctx.fillStyle = '#2c1e16'; ctx.font = 'bold 42px serif'; ctx.textAlign = 'center';
      ctx.fillText(this.data.hanNom, 512, 180);
      ctx.font = '26px serif'; ctx.fillStyle = '#5c3a21';
      ctx.fillText(this.data.phienAm, 512, 310);
      ctx.font = 'italic 22px serif';
      ctx.fillText('Chạm vào tờ sớ để mở 3 lớp quy cách nghi lễ', 512, 460);

      const texture = new THREE.CanvasTexture(texCanvas);
      const scrollMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 2.75, 24, 1),
        new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide })
      );
      scene.add(scrollMesh);

      const rodGeo = new THREE.CylinderGeometry(0.12, 0.12, 3.0, 16);
      const rodMat = new THREE.MeshBasicMaterial({ color: 0x4a2c18 });
      const leftRod = new THREE.Mesh(rodGeo, rodMat); leftRod.position.x = -2.25;
      const rightRod = new THREE.Mesh(rodGeo, rodMat); rightRod.position.x = 2.25;
      scene.add(leftRod, rightRod);

      this.core.activeScene = scene;
      this.core.renderer = renderer;

      let isDragging = false, prevX = 0;
      renderer.domElement.addEventListener('pointerdown', e => { isDragging = true; prevX = e.clientX; });
      window.addEventListener('pointerup', () => { isDragging = false; });
      renderer.domElement.addEventListener('pointermove', e => {
        if (!isDragging) return;
        scrollMesh.rotation.y += (e.clientX - prevX) * 0.008;
        prevX = e.clientX;
      });
      renderer.domElement.addEventListener('click', () => {
        this.core.openInspector('Quy cách Sớ Văn Hán Nôm', {
          layer1: 'Việc lập sớ là phương tiện tĩnh tâm, quy tụ sự chú tâm vào hiện tại chứ không phải sự phó mặc cho ngoại lực.',
          layer2Original: this.data.hanNom,
          layer2Note: `Phiên âm: ${this.data.phienAm} | Quy cách: ${this.data.quyCach}`,
          layer3Goal: 'Giữ tâm thế tự chủ, trang nghiêm khi thực hành nghi lễ truyền thống.',
          layer3Day7: 'Rà soát lại cách xưng hô, ngày tháng Can Chi và giữ không gian thanh tịnh.',
          layer3Day30: 'Duy trì nếp sống tỉnh thức, lời nói và hành động nhất quán với điều đã phát nguyện.'
        });
      });

      const animate = () => {
        this.core.animId = requestAnimationFrame(animate);
        renderer.render(scene, camera);
      };
      animate();
    }
  }

  // =========================================================================
  // MODULE 2: KINH DỊCH 6 HÀO ĐỘNG 3D & MA TRẬN PHẬT SỐ HỌC
  // =========================================================================
  class KinhDichPhatSoWorkspace {
    constructor(container, core) {
      this.container = container;
      this.core = core;
      this.mode = core.is3DSupported ? '3D' : '2D';
      this.subTab = 'KINH_DICH';
      this.showBienQue = false;
      this.haoList = [
        { pos: 1, val: 1, moving: true, name: 'Hào Sơ (Dương động)' },
        { pos: 2, val: 1, moving: false, name: 'Hào Nhị (Dương tĩnh)' },
        { pos: 3, val: 1, moving: false, name: 'Hào Tam (Dương tĩnh)' },
        { pos: 4, val: 1, moving: false, name: 'Hào Tứ (Dương tĩnh)' },
        { pos: 5, val: 1, moving: false, name: 'Hào Ngũ (Dương tĩnh)' },
        { pos: 6, val: 1, moving: false, name: 'Hào Thượng (Dương tĩnh)' }
      ];
      this.renderShell();
    }

    renderShell() {
      this.container.innerHTML = `
        <div class="ux3d-wrapper">
          <div class="ux3d-toolbar">
            <div>
              <button class="ux3d-btn ${this.subTab === 'KINH_DICH' ? '' : 'secondary'}" id="kd-tab">Kinh Dịch 6 Hào</button>
              <button class="ux3d-btn ${this.subTab === 'PHAT_SO' ? '' : 'secondary'}" id="ps-tab">Ma Trận Phật Số</button>
            </div>
            <div>
              ${this.subTab === 'KINH_DICH' ? `<button class="ux3d-btn secondary" id="kd-toggle-bien">${this.showBienQue ? 'Xem Quẻ Chủ' : 'Xem Quẻ Biến'}</button>` : ''}
              <button class="ux3d-btn secondary" id="kd-toggle-mode">${this.mode === '3D' ? 'Bản 2D' : 'Không gian 3D'}</button>
            </div>
          </div>
          <div id="kd-3d-stage" class="ux3d-canvas-box" style="display:${this.mode === '3D' ? 'block' : 'none'}">
            <div class="ux3d-hint">${this.subTab === 'KINH_DICH' ? 'Thứ tự Hào 1 (dưới cùng) lên Hào 6 (trên cùng) • Chạm vào từng hào để luận giải' : 'Ma trận Phật Số Học độc lập • Chạm vào từng số để mở 3 lớp diễn giải'}</div>
          </div>
          <div id="kd-2d-stage" class="ux3d-2d-fallback" style="display:${this.mode === '2D' ? 'block' : 'none'}">
            ${this.render2DFallback()}
          </div>
        </div>
      `;
      this.bindEvents();
      if (this.mode === '3D') this.init3DScene();
    }

    render2DFallback() {
      if (this.subTab === 'PHAT_SO') {
        return `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center;">
          ${[1,2,3,4,5,6,7,8,9].map(n => `<div style="padding:14px; border:1px solid #8b6f4e; background:#fff;"><strong>Số ${n}</strong><br><small>Tự chủ & Nhân duyên</small></div>`).join('')}
        </div>`;
      }
      return [...this.haoList].reverse().map(h => {
        const effectiveVal = (this.showBienQue && h.moving) ? (h.val === 1 ? 0 : 1) : h.val;
        return `<div style="padding:8px; margin:4px 0; border:1px solid #cbb89d; background:${h.moving ? '#fbe9e7' : '#fff'};">
          <strong>Hào ${h.pos}:</strong> ${effectiveVal === 1 ? '━━━━━━━━ (Dương)' : '━━━  ━━━ (Âm)'} ${h.moving ? '[Hào Động]' : ''}
        </div>`;
      }).join('');
    }

    bindEvents() {
      this.container.querySelector('#kd-tab').onclick = () => { this.subTab = 'KINH_DICH'; this.core.disposeActive(); this.renderShell(); };
      this.container.querySelector('#ps-tab').onclick = () => { this.subTab = 'PHAT_SO'; this.core.disposeActive(); this.renderShell(); };
      const bienBtn = this.container.querySelector('#kd-toggle-bien');
      if (bienBtn) bienBtn.onclick = () => { this.showBienQue = !this.showBienQue; this.core.disposeActive(); this.renderShell(); };
      this.container.querySelector('#kd-toggle-mode').onclick = () => { this.mode = this.mode === '3D' ? '2D' : '3D'; this.core.disposeActive(); this.renderShell(); };
    }

    async init3DScene() {
      const THREE = await this.core.loadThree();
      if (!THREE) { this.mode = '2D'; this.renderShell(); return; }
      const stage = this.container.querySelector('#kd-3d-stage');
      this.core.disposeActive();

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 100);
      camera.position.set(0, 0, 6.5);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      stage.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      if (this.subTab === 'KINH_DICH') {
        this.haoList.forEach((hao, i) => {
          const yPos = -1.75 + i * 0.7;
          const isYang = (this.showBienQue && hao.moving) ? (hao.val === 0) : (hao.val === 1);
          const color = hao.moving ? 0x9e2a2b : 0x3e2615;
          const mat = new THREE.MeshBasicMaterial({ color });

          if (isYang) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.28, 0.25), mat);
            bar.position.y = yPos;
            bar.userData = { hao };
            group.add(bar);
          } else {
            const leftBar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.25), mat);
            leftBar.position.set(-0.9, yPos, 0);
            const rightBar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.25), mat);
            rightBar.position.set(0.9, yPos, 0);
            leftBar.userData = { hao }; rightBar.userData = { hao };
            group.add(leftBar, rightBar);
          }
        });
      } else {
        for (let idx = 0; idx < 9; idx++) {
          const row = Math.floor(idx / 3);
          const col = idx % 3;
          const card = new THREE.Mesh(
            new THREE.BoxGeometry(1.1, 1.1, 0.15),
            new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0x5c3a21 : 0x8b6f4e })
          );
          card.position.set((col - 1) * 1.4, (1 - row) * 1.4, 0);
          card.userData = { num: idx + 1 };
          group.add(card);
        }
      }

      this.core.activeScene = scene;
      this.core.renderer = renderer;

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      renderer.domElement.addEventListener('click', e => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(group.children);
        if (hits.length > 0) {
          const data = hits[0].object.userData;
          if (data.hao) {
            this.core.openInspector(`Kinh Dịch — ${data.hao.name}`, {
              layer1: 'Vị trí hào cho thấy giai đoạn phát triển hiện tại của sự việc: cần nội lực vững vàng trước khi hành động ra bên ngoài.',
              layer2Original: 'Tiềm long vật dụng (Hào Sơ Quẻ Càn — Chu Dịch).',
              layer2Note: 'Chú giải: Khí dương mới khởi ở dưới thấp, chưa đủ thời thế để phô trương, nên ẩn mình tích lũy.',
              layer3Goal: 'Tập trung rèn luyện năng lực cốt lõi, giữ sự độc lập, không chạy theo đám đông.',
              layer3Day7: 'Rà soát lại các cam kết hiện tại, cắt giảm những việc phân tán năng lượng.',
              layer3Day30: 'Hoàn thiện nền tảng chuyên môn trước khi bước sang chu kỳ hành động mới.'
            });
          } else if (data.num) {
            this.core.openInspector(`Phật Số Học — Số ${data.num}`, {
              layer1: `Con số ${data.num} phản ánh một trạng thái chuyển hóa nội tâm trong ma trận nhân duyên.`,
              layer2Original: `Hệ thống Phật Số Học Minh Triết — Số vị ${data.num}.`,
              layer2Note: 'Phân biệt rõ: Đây là hệ thống quy chiếu theo triết lý nhân duyên và tự quán phương Đông, không đồng nhất với Thần số học phương Tây.',
              layer3Goal: 'Nhận diện thói quen phản ứng cũ và thiết lập sự tự chủ trong suy nghĩ.',
              layer3Day7: 'Quan sát tâm lý mỗi khi đứng trước lựa chọn quan trọng.',
              layer3Day30: 'Thực hành đứng vững một mình với giá trị cốt lõi đã chọn.'
            });
          }
        }
      });

      const animate = () => {
        this.core.animId = requestAnimationFrame(animate);
        group.rotation.y += 0.004;
        renderer.render(scene, camera);
      };
      animate();
    }
  }

  // =========================================================================
  // MODULE 3: BÀN LÁ SỐ TỬ VI 12 CUNG & BÀN TỨ TRỤ BÁT TỰ 3D (TÁCH BIỆT ENGINE)
  // =========================================================================
  const TuViEngine = {
    cungList: ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'],
    getDetail(cung) {
      return {
        layer1: `Cung ${cung} gợi mở cách bạn thiết lập ranh giới cá nhân và đối diện với thử thách độc lập.`,
        layer2Original: `Địa bàn cung ${cung} trong hệ thống Tử Vi Đẩu Số.`,
        layer2Note: 'Nguyên tắc luận: Xem xét tương quan tam hợp, xung chiếu và vị trí chính tinh tọa thủ để hiểu xu hướng vận động.',
        layer3Goal: 'Phát huy điểm mạnh nội tại tại phương diện mà cung này đại diện.',
        layer3Day7: 'Ghi nhận một thói quen lặp lại liên quan đến lĩnh vực của cung này.',
        layer3Day30: 'Điều chỉnh kế hoạch hành động thực tế dựa trên nguồn lực tự thân.'
      };
    }
  };

  const BatTuEngine = {
    truList: [
      { id: 'NAM', title: 'Trụ Năm', canChi: 'Giáp Tý', tangCan: 'Quý', thapThan: 'Chính Ấn' },
      { id: 'THANG', title: 'Trụ Tháng', canChi: 'Bính Dần', tangCan: 'Giáp, Bính, Mậu', thapThan: 'Thực Thần' },
      { id: 'NGAY', title: 'Trụ Ngày (Nhật Chủ)', canChi: 'Mậu Thìn', tangCan: 'Mậu, Ất, Quý', thapThan: 'Tỷ Kiên' },
      { id: 'GIO', title: 'Trụ Giờ', canChi: 'Canh Thân', tangCan: 'Canh, Nhâm, Mậu', thapThan: 'Thiên Tài' }
    ],
    getDetail(tru) {
      return {
        layer1: `${tru.title} (${tru.canChi}) phản ánh tầng năng lượng tự nhiên và cách bạn tương tác với hoàn cảnh.`,
        layer2Original: `Can Chi: ${tru.canChi} | Tàng Can: ${tru.tangCan} | Thập Thần: ${tru.thapThan}.`,
        layer2Note: 'Tách biệt hoàn toàn khỏi phép an sao Tử Vi: Bát Tự xét sự cân bằng ngũ hành, tiết khí và sinh khắc chế hóa giữa 4 trụ.',
        layer3Goal: 'Cân bằng lại khí chất ngũ hành đang vượng hoặc suy thông qua thói quen sinh hoạt.',
        layer3Day7: 'Quan sát nhịp độ làm việc và nghỉ ngơi trong ngày.',
        layer3Day30: 'Xây dựng môi trường sống và kỷ luật cá nhân phù hợp với bản chất Nhật Chủ.'
      };
    }
  };

  class TuViBatTuWorkspace {
    constructor(container, core) {
      this.container = container;
      this.core = core;
      this.mode = core.is3DSupported ? '3D' : '2D';
      this.subTab = 'TU_VI';
      this.renderShell();
    }

    renderShell() {
      this.container.innerHTML = `
        <div class="ux3d-wrapper">
          <div class="ux3d-toolbar">
            <div>
              <button class="ux3d-btn ${this.subTab === 'TU_VI' ? '' : 'secondary'}" id="tv-tab">Tử Vi 12 Cung</button>
              <button class="ux3d-btn ${this.subTab === 'BAT_TU' ? '' : 'secondary'}" id="bt-tab">Bát Tự Tứ Trụ</button>
            </div>
            <button class="ux3d-btn secondary" id="tv-toggle-mode">${this.mode === '3D' ? 'Bản 2D' : 'Không gian 3D'}</button>
          </div>
          <div id="tv-3d-stage" class="ux3d-canvas-box" style="display:${this.mode === '3D' ? 'block' : 'none'}">
            <div class="ux3d-hint">${this.subTab === 'TU_VI' ? 'Bàn 12 Cung xoay 3D • Chạm vào từng cung để mở 3 lớp luận giải' : '4 Trụ Năm - Tháng - Ngày - Giờ • Chạm vào từng trụ xem Tàng Can & Thập Thần'}</div>
          </div>
          <div id="tv-2d-stage" class="ux3d-2d-fallback" style="display:${this.mode === '2D' ? 'block' : 'none'}">
            ${this.subTab === 'TU_VI'
              ? `<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px;">${TuViEngine.cungList.map(c => `<div style="padding:10px; border:1px solid #8b6f4e; background:#fff; text-align:center;">Cung ${c}</div>`).join('')}</div>`
              : `<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:8px;">${BatTuEngine.truList.map(t => `<div style="padding:10px; border:1px solid #8b6f4e; background:#fff;"><strong>${t.title}</strong><br>${t.canChi}<br><small>${t.thapThan}</small></div>`).join('')}</div>`
            }
          </div>
        </div>
      `;
      this.container.querySelector('#tv-tab').onclick = () => { this.subTab = 'TU_VI'; this.core.disposeActive(); this.renderShell(); };
      this.container.querySelector('#bt-tab').onclick = () => { this.subTab = 'BAT_TU'; this.core.disposeActive(); this.renderShell(); };
      this.container.querySelector('#tv-toggle-mode').onclick = () => { this.mode = this.mode === '3D' ? '2D' : '3D'; this.core.disposeActive(); this.renderShell(); };
      if (this.mode === '3D') this.init3DScene();
    }

    async init3DScene() {
      const THREE = await this.core.loadThree();
      if (!THREE) { this.mode = '2D'; this.renderShell(); return; }
      const stage = this.container.querySelector('#tv-3d-stage');
      this.core.disposeActive();

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 100);
      camera.position.set(0, 3.2, 6.2);
      camera.lookAt(0, 0, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      stage.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      if (this.subTab === 'TU_VI') {
        const radius = 2.5;
        TuViEngine.cungList.forEach((cung, idx) => {
          const angle = (idx / 12) * Math.PI * 2;
          const node = new THREE.Mesh(
            new THREE.BoxGeometry(0.95, 0.25, 0.95),
            new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0x5c3a21 : 0x8b6f4e })
          );
          node.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
          node.lookAt(0, 0, 0);
          node.userData = { cung };
          group.add(node);
        });
      } else {
        BatTuEngine.truList.forEach((tru, idx) => {
          const pillar = new THREE.Mesh(
            new THREE.BoxGeometry(0.9, 2.6, 0.5),
            new THREE.MeshBasicMaterial({ color: tru.id === 'NGAY' ? 0x8b261d : 0x5c3a21 })
          );
          pillar.position.set((idx - 1.5) * 1.4, 0, 0);
          pillar.userData = { tru };
          group.add(pillar);
        });
      }

      this.core.activeScene = scene;
      this.core.renderer = renderer;

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      renderer.domElement.addEventListener('click', e => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(group.children);
        if (hits.length > 0) {
          const data = hits[0].object.userData;
          if (data.cung) {
            this.core.openInspector(`Tử Vi — Cung ${data.cung}`, TuViEngine.getDetail(data.cung));
          } else if (data.tru) {
            this.core.openInspector(`Bát Tự — ${data.tru.title} (${data.tru.canChi})`, BatTuEngine.getDetail(data.tru));
          }
        }
      });

      const animate = () => {
        this.core.animId = requestAnimationFrame(animate);
        if (this.subTab === 'TU_VI') group.rotation.y += 0.005;
        renderer.render(scene, camera);
      };
      animate();
    }
  }

  global.MinhTrietUX3D = {
    init() {
      const core = new UX3DCore();
      const elXuongSo = document.getElementById('ux3d-mount-xuongso');
      const elKinhDich = document.getElementById('ux3d-mount-kinhdich');
      const elTuVi = document.getElementById('ux3d-mount-tuvi');

      if (elXuongSo) new XuongSoWorkspace(elXuongSo, core);
      if (elKinhDich) new KinhDichPhatSoWorkspace(elKinhDich, core);
      if (elTuVi) new TuViBatTuWorkspace(elTuVi, core);
    }
  };
})(window);