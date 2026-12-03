import * as THREE from "../js/three.module.js";

export default function Dulce({ x = 0, y = 0, z = 0 }) {

    var dulceGroup = new THREE.Group();

    var matRelleno = new THREE.MeshBasicMaterial({
        color: 0xff5aa4
    });

    var matEnvoltura = new THREE.MeshBasicMaterial({
        color: 0xE89AAC
    });

    // Caramelo
    var centroGeo = new THREE.CylinderGeometry(0.8, 0.8, 1.8, 16);
    var centroMesh = new THREE.Mesh(centroGeo, matRelleno);
    centroMesh.rotation.z = Math.PI / 2;
    dulceGroup.add(centroMesh);

    // Moño izquierdo
    var monoIzqGeo = new THREE.ConeGeometry(0.8, 1.2, 16);
    var monoIzqMesh = new THREE.Mesh(monoIzqGeo, matEnvoltura);
    monoIzqMesh.rotation.z = -Math.PI / 2;
    monoIzqMesh.position.set(-1.4, 0, 0);
    dulceGroup.add(monoIzqMesh);

    // Moño derecho
    var monoDerGeo = new THREE.ConeGeometry(0.8, 1.2, 16);
    var monoDerMesh = new THREE.Mesh(monoDerGeo, matEnvoltura);
    monoDerMesh.rotation.z = Math.PI / 2;
    monoDerMesh.position.set(1.4, 0, 0);
    dulceGroup.add(monoDerMesh);

    dulceGroup.position.set(x, y, z);

    return dulceGroup;
}