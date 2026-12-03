
import * as THREE from "../js/three.module.js";

export default function Recipiente({ x, y, z }) {

    var recipiente = new THREE.Group();

    // PARTE SUPERIOR DEL RECIPIENTE
    var geometryRecipiente1 = new THREE.CylinderGeometry(3.5, 2.7, 3, 32);

    var materialRecipiente = new THREE.MeshBasicMaterial({
        color: 0xD2B48C,
        side: THREE.DoubleSide
    });

    var meshRecipiente1 = new THREE.Mesh(
        geometryRecipiente1,
        materialRecipiente
    );

    recipiente.add(meshRecipiente1);
    meshRecipiente1.position.set(0, 7, 0);

    // CUERPO DEL RECIPIENTE
    var geometryRecipiente2 = new THREE.CylinderGeometry(1.5, 1.5, 7, 8);

    var meshRecipiente2 = new THREE.Mesh(
        geometryRecipiente2,
        materialRecipiente
    );

    recipiente.add(meshRecipiente2);
    meshRecipiente2.position.set(0, 3.5, 0);

    // ESFERA GRIS
    var geometry01 = new THREE.SphereGeometry(2.5);

    var material01 = new THREE.MeshBasicMaterial({
        color: 0x696969,
        side: THREE.DoubleSide
    });

    var mesh01 = new THREE.Mesh(geometry01, material01);

    recipiente.add(mesh01);
    mesh01.position.set(0, 7.6, 0);

    // PARTE INFERIOR
    var geometryRecipiente3 = new THREE.CylinderGeometry(1.5, 2.7, 3, 32);

    var meshRecipiente3 = new THREE.Mesh(
        geometryRecipiente3,
        materialRecipiente
    );

    recipiente.add(meshRecipiente3);
    meshRecipiente3.position.set(0, 1.7, 0);

    // CENICERO O PIEZA BLANCA SUPERIOR
    var geometry08 = new THREE.CylinderGeometry(0.5, 0.5, 2, 3);

    var material08 = new THREE.MeshBasicMaterial({
        color: 0xFFFFFF,
        side: THREE.DoubleSide
    });

    var mesh08 = new THREE.Mesh(geometry08, material08);

    recipiente.add(mesh08);
    mesh08.position.set(0, 10, -2);

    // POSICIÓN DEL OBJETO COMPLETO
    recipiente.position.set(x, y, z);

    return recipiente;
}
