
import * as THREE from "../js/three.module.js";

export default function Taza({ x, y, z }) {

    var taza = new THREE.Group();

    // MATERIAL DE LA TAZA
    var materialTaza = new THREE.MeshStandardMaterial({
        color: 0xF5E6CC,
        roughness: 0.7,
        metalness: 0
    });

    // CUERPO DE LA TAZA
    var geometryTaza = new THREE.CylinderGeometry(
        3,
        2.5,
        5.1,
        40
    );

    var cuerpoTaza = new THREE.Mesh(
        geometryTaza,
        materialTaza
    );

    taza.add(cuerpoTaza);
    cuerpoTaza.position.set(0, 0, 0);
    cuerpoTaza.castShadow = true;
    cuerpoTaza.receiveShadow = true;

    // MATERIAL DEL CAFÉ
    var materialCafe = new THREE.MeshStandardMaterial({
        color: 0x4B2E1E,
        roughness: 0.4,
        metalness: 0
    });

    // CAFÉ
    var geometryCafe = new THREE.CylinderGeometry(
        2.7,
        2.7,
        0.1,
        40
    );

    var cafe = new THREE.Mesh(
        geometryCafe,
        materialCafe
    );

    taza.add(cafe);
    cafe.position.set(0, 2.55, 0);
    cafe.castShadow = true;
    cafe.receiveShadow = true;

    // ASA DE LA TAZA
    var geometryAsa = new THREE.TorusGeometry(
        2,
        0.5,
        20,
        40,
        Math.PI
    );

    var asa = new THREE.Mesh(
        geometryAsa,
        materialTaza
    );

    taza.add(asa);
    asa.position.set(2.2, 0, 0);

    asa.rotation.y = Math.PI / 90;
    asa.rotation.x = Math.PI / 90;
    asa.rotation.z = Math.PI / -1.9;

    asa.castShadow = true;
    asa.receiveShadow = true;

    // POSICIÓN DEL GRUPO COMPLETO
    taza.position.set(x, y, z);

    return taza;
}
