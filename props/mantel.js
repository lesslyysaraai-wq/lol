
import * as THREE from "../js/three.module.js";

export default function Mantel({ x, y, z }) {

    var mantel = new THREE.Group();

    var materialMantel = new THREE.MeshBasicMaterial({
        color: 0x800080,
        side: THREE.DoubleSide
    });

    // MANTEL: parte de abajo circular
    var geometryNivel1 = new THREE.CylinderGeometry(40, 40, 0.2, 100);

    var meshNivel1 = new THREE.Mesh(
        geometryNivel1,
        materialMantel
    );

    mantel.add(meshNivel1);
    meshNivel1.position.set(5, 3, 0);

    // MANTEL: parte de en medio
    var geometryNivel2 = new THREE.CylinderGeometry(30, 30, 0.2, 60);

    var meshNivel2 = new THREE.Mesh(
        geometryNivel2,
        materialMantel
    );

    mantel.add(meshNivel2);
    meshNivel2.position.set(5, 8, 0);

    // MANTEL: parte superior
    var geometryNivel3 = new THREE.CylinderGeometry(18, 18, 0.2, 60);

    var meshNivel3 = new THREE.Mesh(
        geometryNivel3,
        materialMantel
    );

    mantel.add(meshNivel3);
    meshNivel3.position.set(5, 15, 0);

    // Posición del grupo completo
    mantel.position.set(x, y, z);

    return mantel;
}
