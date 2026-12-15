import * as THREE from '../vendor/three.module.js';

// The caller supplies a static part of the scene. Animated groups and raycast
// targets stay separate so each can keep its own transform and visibility.
export function batchStaticMeshes(parent, children = parent.children) {
  parent.updateWorldMatrix(true, true);
  const localFromWorld = parent.matrixWorld.clone().invert();
  const groups = new Map();
  for (const child of children) child.traverseVisible(mesh => {
    if (!mesh.isMesh || mesh.isInstancedMesh || mesh.isSkinnedMesh || Array.isArray(mesh.material)) return;
    const { geometry, material } = mesh;
    if (!material.visible || material.transparent || material.map || mesh.layers.mask !== 1 ||
        mesh.castShadow || mesh.receiveShadow || mesh.renderOrder || !mesh.frustumCulled ||
        Object.keys(geometry.attributes).sort().join(',') !== 'normal,position,uv' ||
        Object.keys(geometry.morphAttributes).length) return;
    if (!groups.has(material)) groups.set(material, []);
    groups.get(material).push(mesh);
  });

  const matrix = new THREE.Matrix4(), normalMatrix = new THREE.Matrix3();
  const position = new THREE.Vector3(), normal = new THREE.Vector3();
  for (const [material, meshes] of groups) {
    if (meshes.length < 2) continue;
    const vertexCount = meshes.reduce((count, mesh) => count + mesh.geometry.attributes.position.count, 0);
    const indexCount = meshes.reduce((count, mesh) => count + (mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count), 0);
    const positions = new Float32Array(vertexCount * 3);
    const normals = new Float32Array(vertexCount * 3);
    const uvs = new Float32Array(vertexCount * 2);
    const indices = vertexCount > 65535 ? new Uint32Array(indexCount) : new Uint16Array(indexCount);
    let v = 0, i = 0;
    for (const mesh of meshes) {
      const { attributes, index } = mesh.geometry;
      const { position: points, normal: directions, uv } = attributes;
      matrix.multiplyMatrices(localFromWorld, mesh.matrixWorld);
      normalMatrix.getNormalMatrix(matrix);
      for (let n = 0; n < points.count; n++) {
        const offset = v + n;
        position.fromBufferAttribute(points, n).applyMatrix4(matrix).toArray(positions, offset * 3);
        normal.fromBufferAttribute(directions, n).applyNormalMatrix(normalMatrix).toArray(normals, offset * 3);
        uvs[offset * 2] = uv.getX(n);
        uvs[offset * 2 + 1] = uv.getY(n);
      }
      if (index) {
        for (let n = 0; n < index.count; n++) indices[i++] = v + index.getX(n);
      } else {
        for (let n = 0; n < points.count; n++) indices[i++] = v + n;
      }
      v += points.count;
      mesh.removeFromParent();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.computeBoundingSphere();
    parent.add(new THREE.Mesh(geometry, material));
  }
}
