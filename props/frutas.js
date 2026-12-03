
import * as THREE from "../js/three.module.js";

export default function Frutas({ x, y, z }) {

    var frutas = new THREE.Group();

    // RECIPIENTE
    var geometry06 = new THREE.CylinderGeometry(5.5, 2.7, 3, 32);

    var material06 = new THREE.MeshBasicMaterial({
        color: 0xA0522D,
        side: THREE.DoubleSide
    });

    var mesh06 = new THREE.Mesh(geometry06, material06);
    frutas.add(mesh06);
    mesh06.position.set(0, 1.4, 0);

    // MANZANAS
    var geometryManzana = new THREE.SphereGeometry(1.7, 24, 24);

    var materialManzana = new THREE.MeshBasicMaterial({
        color: 0xE63946
    });

    var manzana1 = new THREE.Mesh(geometryManzana, materialManzana);
    frutas.add(manzana1);
    manzana1.position.set(-2, 3, 0);

    var manzana2 = new THREE.Mesh(geometryManzana, materialManzana);
    frutas.add(manzana2);
    manzana2.position.set(-2, 3, 2);

    // TALLOS DE LAS MANZANAS
    var geometryTallo = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 10);

    var materialTallo = new THREE.MeshBasicMaterial({
        color: 0x5A3A22
    });

    var tallo1 = new THREE.Mesh(geometryTallo, materialTallo);
    frutas.add(tallo1);
    tallo1.position.set(-2, 5, 0);

    var tallo2 = new THREE.Mesh(geometryTallo, materialTallo);
    frutas.add(tallo2);
    tallo2.position.set(-2, 5, 2);

    // PLÁTANOS
    var geometryPlatano = new THREE.TorusGeometry(
        2.5, 0.45, 16, 32, Math.PI
    );

    var materialPlatano = new THREE.MeshBasicMaterial({
        color: 0xFFD60A,
        side: THREE.DoubleSide
    });

    var platano1 = new THREE.Mesh(geometryPlatano, materialPlatano);
    frutas.add(platano1);
    platano1.position.set(1, 4.5, -2);
    platano1.rotation.x = Math.PI / -2;

    var platano2 = new THREE.Mesh(geometryPlatano, materialPlatano);
    frutas.add(platano2);
    platano2.position.set(1, 4, -2);
    platano2.rotation.x = Math.PI / -2;

    // POSICIÓN DEL GRUPO COMPLETO
    frutas.position.set(x, y, z);

    return frutas;
}
