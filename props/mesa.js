
import * as THREE from "../js/three.module.js";

export default function Mesa({ x, y, z }) {

    var mesa = new THREE.Group();

    var materialMesa = new THREE.MeshBasicMaterial({
        color: 0x8B4513,
        side: THREE.DoubleSide
    });

    // MESA: parte de abajo circular
    var geometryNivel1 = new THREE.CylinderGeometry(40, 40, 12, 100);

    var meshNivel1 = new THREE.Mesh(
        geometryNivel1,
        materialMesa
    );

    mesa.add(meshNivel1);
    meshNivel1.position.set(45, -3, 0);

    // MESA: parte de enmedio
    var geometryNivel2 = new THREE.CylinderGeometry(30, 30, 8, 60);

    var meshNivel2 = new THREE.Mesh(
        geometryNivel2,
        materialMesa
    );

    mesa.add(meshNivel2);
    meshNivel2.position.set(45, 4, 0);

    // MESA: parte de arriba
    var geometryNivel3 = new THREE.CylinderGeometry(18, 18, 8, 60);

    var meshNivel3 = new THREE.Mesh(
        geometryNivel3,
        materialMesa
    );

    mesa.add(meshNivel3);
    meshNivel3.position.set(45, 11, 0);

    
    

    // Posición del grupo completo
    mesa.position.set(x, y, z);

    return mesa;
}
