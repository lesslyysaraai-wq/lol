
import * as THREE from "../js/three.module.js";

export default function Agua({ x, y, z }) {

    var agua = new THREE.Group();

    // Agua
    var geometry08 = new THREE.CylinderGeometry(1.4, 1.4, 2.8, 32);

    var material08 = new THREE.MeshBasicMaterial({
        color: 0xFFB3B3,
        side: THREE.DoubleSide
    });

    var mesh08 = new THREE.Mesh(geometry08, material08);
    agua.add(mesh08);
    mesh08.position.set(0, 0, 0);

    // Posición del objeto completo
    agua.position.set(x, y, z);

    return agua;
}
