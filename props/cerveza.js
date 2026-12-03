import * as THREE from "../js/three.module.js";

export default function Cerveza({ x = 0, y = 0, z = 0 }) {

    var cervezaGroup = new THREE.Group();

    var matVidrio = new THREE.MeshBasicMaterial({
        color: 0x4a2506
    });

    var matCorcholata = new THREE.MeshBasicMaterial({
        color: 0xB9B8B5
    });

    // Base
    var cuerpoGeo = new THREE.CylinderGeometry(1.2, 1.2, 4, 32);
    var cuerpoMesh = new THREE.Mesh(cuerpoGeo, matVidrio);
    cuerpoMesh.position.y = 2;
    cervezaGroup.add(cuerpoMesh);

    // Hombro
    var hombroGeo = new THREE.SphereGeometry(
        1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2
    );
    var hombroMesh = new THREE.Mesh(hombroGeo, matVidrio);
    hombroMesh.position.y = 4;
    cervezaGroup.add(hombroMesh);

    // Cuello
    var cuelloGeo = new THREE.CylinderGeometry(0.5, 0.5, 2.5, 32);
    var cuelloMesh = new THREE.Mesh(cuelloGeo, matVidrio);
    cuelloMesh.position.y = 5.25;
    cervezaGroup.add(cuelloMesh);

    // Pico
    var picoGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.2, 32);
    var picoMesh = new THREE.Mesh(picoGeo, matVidrio);
    picoMesh.position.y = 6.5;
    cervezaGroup.add(picoMesh);

    // Tapa metálica
    var tapaGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.25, 16);
    var tapaMesh = new THREE.Mesh(tapaGeo, matCorcholata);
    tapaMesh.position.y = 6.65;
    cervezaGroup.add(tapaMesh);

    cervezaGroup.position.set(x, y, z);

    return cervezaGroup;
}