
import * as THREE from "../js/three.module.js";

export default function Velas({ x = 0, y = 0, z = 0 }) {

    var group = new THREE.Group();

    // Vela 1
    var geometry01 = new THREE.CylinderGeometry(1.5, 1.5, 7, 8);
    var material01 = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide
    });
    var mesh01 = new THREE.Mesh(geometry01, material01);
    mesh01.position.set(0, 3.5, 0);
    group.add(mesh01);

    // Llama 1
    var geometry02 = new THREE.ConeGeometry(0.4, 2, 8);
    var material02 = new THREE.MeshBasicMaterial({
        color: 0xFFA500,
        side: THREE.DoubleSide
    });
    var mesh02 = new THREE.Mesh(geometry02, material02);
    mesh02.position.set(0, 8, -0.1);
    group.add(mesh02);

    // Vela 2
    var geometry03 = new THREE.CylinderGeometry(1, 1, 4, 4);
    var material03 = new THREE.MeshBasicMaterial({
        color: 0xD3D3D3,
        side: THREE.DoubleSide
    });
    var mesh03 = new THREE.Mesh(geometry03, material03);
    mesh03.position.set(2, 2, 2);
    group.add(mesh03);

    // Llama 2
    var geometry04 = new THREE.ConeGeometry(0.4, 2, 8);
    var material04 = new THREE.MeshBasicMaterial({
        color: 0xFFA500,
        side: THREE.DoubleSide
    });
    var mesh04 = new THREE.Mesh(geometry04, material04);
    mesh04.position.set(2, 5, 2);
    group.add(mesh04);

    // Vela 3
    var geometry05 = new THREE.CylinderGeometry(1, 1, 3, 4);
    var material05 = new THREE.MeshBasicMaterial({
        color: 0xDCDCDC,
        side: THREE.DoubleSide
    });
    var mesh05 = new THREE.Mesh(geometry05, material05);
    mesh05.position.set(-1, 1.5, 2);
    group.add(mesh05);

    // Llama 3
    var geometry06 = new THREE.ConeGeometry(0.4, 2, 8);
    var material06 = new THREE.MeshBasicMaterial({
        color: 0xFFA500,
        side: THREE.DoubleSide
    });
    var mesh06 = new THREE.Mesh(geometry06, material06);
    mesh06.position.set(-1, 4, 2);
    group.add(mesh06);

    // Posición del conjunto
    group.position.set(x, y, z);

    return group;
}
