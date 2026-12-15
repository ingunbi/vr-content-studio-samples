import * as THREE from './vendor/three.module.js';

// Sample XR callback intervals, never the clamped animation time or the flat preview.
export function configureXR(renderer, camera, params) {
  const light = params.get('quality') === 'light';
  if (light) renderer.xr.setFramebufferScaleFactor(.85);
  if (params.get('fps') !== '1') return null;

  const face = document.createElement('canvas');
  face.width = 384;
  face.height = 80;
  const ctx = face.getContext('2d');
  const map = new THREE.CanvasTexture(face);
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = false;
  map.minFilter = THREE.LinearFilter;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(.48,.10),
    new THREE.MeshBasicMaterial({map,toneMapped:false,depthTest:false,depthWrite:false,transparent:true}));
  panel.name = 'xr.frameRate';
  panel.position.set(.50,.47,-1.6);
  panel.renderOrder = 1000;
  const output = document.createElement('output');
  output.style.cssText = 'position:fixed;bottom:8px;right:8px;z-index:10;padding:6px;background:#11232e;color:#fff;pointer-events:none';
  output.hidden = true;
  document.body.append(output);
  function draw(text) {
    ctx.fillStyle = '#11232e';
    ctx.fillRect(0,0,face.width,face.height);
    ctx.font = 'bold 42px sans-serif';
    ctx.fillStyle = '#dcffef';
    ctx.textAlign = 'center';
    ctx.fillText(text,192,55,366);
    map.needsUpdate = true;
  }
  let session, start, count, total, elapsed;
  function resetWindow() {
    start = null;
    count = 0;
  }
  renderer.xr.addEventListener('sessionstart', () => {
    session = renderer.xr.getSession();
    session.addEventListener('visibilitychange',resetWindow);
    resetWindow();
    total = elapsed = 0;
    output.hidden = true;
    draw(light ? 'XR 85% …' : 'XR 100% …');
    camera.add(panel);
  });
  renderer.xr.addEventListener('sessionend', () => {
    session?.removeEventListener('visibilitychange',resetWindow);
    session = null;
    camera.remove(panel);
    if (elapsed > 0) {
      output.textContent = 'XR 평균 ' + (1000*total/elapsed).toFixed(1) + ' fps · ' + (elapsed/1000).toFixed(1) + '초';
      output.hidden = false;
    }
  });
  return (time, frame) => {
    if (!session || frame?.session !== session || session.visibilityState !== 'visible') return;
    if (start === null) { start = time; return; }
    count++;
    const delta = time - start;
    if (delta < 1000) return;
    total += count;
    elapsed += delta;
    const rate = session.frameRate;
    draw((1000*count/delta).toFixed(1) + ' fps' + (rate ? ' / ' + Math.round(rate) + ' Hz' : ''));
    count = 0;
    start = time;
  };
}
