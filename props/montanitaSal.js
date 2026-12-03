import * as THREE from "../js/three.module.js";

export default function MontanitaSal({ x = 0, y = 0, z = 0 }) {

    var group = new THREE.Group();

    // Plato cuadrado
    var geometry01 = new THREE.BoxGeometry(6, 0.3, 6);
    var material01 = new THREE.MeshBasicMaterial({
        color: 0xFFFFFF
    });
    var mesh01 = new THREE.Mesh(geometry01, material01);
    mesh01.position.set(0, 0, 0);
    group.add(mesh01);

    // Montañita de sal
    var geometry02 = new THREE.ConeGeometry(1.5, 2, 8);
    var material02 = new THREE.MeshBasicMaterial({
        color: 0xF5F5F5
    });
    var mesh02 = new THREE.Mesh(geometry02, material02);
    mesh02.position.set(0, 1.1, 0);
    group.add(mesh02);

    group.position.set(x, y, z);

    return group;
}