// Scales the GLB to a fixed size, centers it, and sits it on top of the marker.
AFRAME.registerComponent('fit-to-marker', {
  schema: { targetSize: { default: 1.2 } },
  init: function () {
    this.el.addEventListener('model-loaded', () => {
      const obj = this.el.getObject3D('mesh');
      this.el.object3D.scale.set(1, 1, 1);
      this.el.object3D.position.set(0, 0, 0);
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const s = this.data.targetSize / Math.max(size.x, size.y, size.z);
      this.el.object3D.scale.set(s, s, s);
      // center on X/Z, put the bottom of the chair on the marker plane
      this.el.object3D.position.set(-center.x * s, -box.min.y * s, -center.z * s);
      const status = document.getElementById('status');
      if (status) status.classList.add('hidden');
      console.log('Chair loaded. Original size:', size, 'scale:', s);
    });
    this.el.addEventListener('model-error', (e) => {
      const status = document.getElementById('status');
      status.textContent = 'Could not load models/chair.glb';
      status.classList.add('error');
      console.error('Model error', e);
    });
  }
});

// Show/hide the hint when the marker is found/lost
window.addEventListener('DOMContentLoaded', () => {
  const marker = document.getElementById('marker');
  const hint = document.getElementById('hint');
  marker.addEventListener('markerFound', () => hint.style.display = 'none');
  marker.addEventListener('markerLost',  () => hint.style.display = 'flex');
});
