
import * as THREE from "../js/three.module.js";

export default function FlorMuerto({ x, y, z }) {

    var flor = new THREE.Group();

    var geometry09 = new THREE.SphereGeometry(1.5, 16, 16);

    var material09 = new THREE.MeshStandardMaterial({
        color: 0xFFB000,
        side: THREE.DoubleSide
    });

    var mesh09 = new THREE.Mesh(geometry09, material09);
    flor.add(mesh09);

    // Posición del objeto
    flor.position.set(x, y, z);

    return flor;
}
