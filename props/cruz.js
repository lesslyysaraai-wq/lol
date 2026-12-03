import * as THREE from "../js/three.module.js";

export default function Cruz({ x = 0, y = 0, z = 0 }) {

    var cruzGroup = new THREE.Group();

    var materialCruz = new THREE.MeshBasicMaterial({
        color: 0x8b4513
    });

    // Barra vertical
    var geoVertical = new THREE.BoxGeometry(2, 10, 2);
    var meshVertical = new THREE.Mesh(geoVertical, materialCruz);
    cruzGroup.add(meshVertical);

    // Barra horizontal
    var geoHorizontal = new THREE.BoxGeometry(7, 2, 2);
    var meshHorizontal = new THREE.Mesh(geoHorizontal, materialCruz);
    meshHorizontal.position.set(0, 2, 0);
    cruzGroup.add(meshHorizontal);

    cruzGroup.position.set(x, y, z);

    return cruzGroup;
}