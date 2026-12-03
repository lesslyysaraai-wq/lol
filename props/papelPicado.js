


import * as THREE from "../js/three.module.js";

export default function PapelPicado({ x = 0, y = 0, z = 0 }) {

    var group = new THREE.Group();

    // Materiales
    var materialDorado = new THREE.MeshBasicMaterial({ color: 0xD4AF37 });
    var materialRosa = new THREE.MeshBasicMaterial({ color: 0xFF69B4 });
    var materialMorado = new THREE.MeshBasicMaterial({ color: 0x800080 });
    var materialNaranja = new THREE.MeshBasicMaterial({ color: 0xFFA500 });
    var materialVerde = new THREE.MeshBasicMaterial({ color: 0x008000 });
    var materialRojo = new THREE.MeshBasicMaterial({ color: 0xFF0000 });
    var materialHueso = new THREE.MeshBasicMaterial({
        color: 0xF5DEB3,
        side: THREE.DoubleSide
    });

    // Cordel
    var geometry01 = new THREE.CylinderGeometry(0.1, 0.1, 78, 8);
    var mesh01 = new THREE.Mesh(geometry01, materialDorado);
    mesh01.position.set(0, 16, 0);
    mesh01.rotation.z = Math.PI / 2;
    group.add(mesh01);

    // PAPEL 1 ROSA
    var geometry02 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh02 = new THREE.Mesh(geometry02, materialRosa);
    mesh02.position.set(-33, 10, 0);
    group.add(mesh02);

    var geometry03 = new THREE.CircleGeometry(1.5, 12);
    var mesh03 = new THREE.Mesh(geometry03, materialHueso);
    mesh03.position.set(-33, 12, 0.3);
    group.add(mesh03);

    var geometry04 = new THREE.CircleGeometry(0.8, 12);
    var mesh04 = new THREE.Mesh(geometry04, materialHueso);
    mesh04.position.set(-35, 7, 0.3);
    group.add(mesh04);

    var geometry05 = new THREE.CircleGeometry(0.8, 12);
    var mesh05 = new THREE.Mesh(geometry05, materialHueso);
    mesh05.position.set(-31, 7, 0.3);
    group.add(mesh05);

    // PAPEL 2 MORADO
    var geometry06 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh06 = new THREE.Mesh(geometry06, materialMorado);
    mesh06.position.set(-22, 10, 0);
    group.add(mesh06);

    var geometry07 = new THREE.CircleGeometry(1.5, 12);
    var mesh07 = new THREE.Mesh(geometry07, materialHueso);
    mesh07.position.set(-22, 12, 0.3);
    group.add(mesh07);

    var geometry08 = new THREE.CircleGeometry(0.8, 12);
    var mesh08 = new THREE.Mesh(geometry08, materialHueso);
    mesh08.position.set(-24, 7, 0.3);
    group.add(mesh08);

    var geometry09 = new THREE.CircleGeometry(0.8, 12);
    var mesh09 = new THREE.Mesh(geometry09, materialHueso);
    mesh09.position.set(-20, 7, 0.3);
    group.add(mesh09);

    // PAPEL 3 NARANJA
    var geometry10 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh10 = new THREE.Mesh(geometry10, materialNaranja);
    mesh10.position.set(-11, 10, 0);
    group.add(mesh10);

    var geometry11 = new THREE.CircleGeometry(1.5, 12);
    var mesh11 = new THREE.Mesh(geometry11, materialHueso);
    mesh11.position.set(-11, 12, 0.3);
    group.add(mesh11);

    var geometry12 = new THREE.CircleGeometry(0.8, 12);
    var mesh12 = new THREE.Mesh(geometry12, materialHueso);
    mesh12.position.set(-13, 7, 0.3);
    group.add(mesh12);

    var geometry13 = new THREE.CircleGeometry(0.8, 12);
    var mesh13 = new THREE.Mesh(geometry13, materialHueso);
    mesh13.position.set(-9, 7, 0.3);
    group.add(mesh13);

    // PAPEL 4 VERDE
    var geometry14 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh14 = new THREE.Mesh(geometry14, materialVerde);
    mesh14.position.set(0, 10, 0);
    group.add(mesh14);

    var geometry15 = new THREE.CircleGeometry(1.5, 12);
    var mesh15 = new THREE.Mesh(geometry15, materialHueso);
    mesh15.position.set(0, 12, 0.3);
    group.add(mesh15);

    var geometry16 = new THREE.CircleGeometry(0.8, 12);
    var mesh16 = new THREE.Mesh(geometry16, materialHueso);
    mesh16.position.set(-2, 7, 0.3);
    group.add(mesh16);

    var geometry17 = new THREE.CircleGeometry(0.8, 12);
    var mesh17 = new THREE.Mesh(geometry17, materialHueso);
    mesh17.position.set(2, 7, 0.3);
    group.add(mesh17);

    // PAPEL 5 ROJO
    var geometry18 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh18 = new THREE.Mesh(geometry18, materialRojo);
    mesh18.position.set(11, 10, 0);
    group.add(mesh18);

    var geometry19 = new THREE.CircleGeometry(1.5, 12);
    var mesh19 = new THREE.Mesh(geometry19, materialHueso);
    mesh19.position.set(11, 12, 0.3);
    group.add(mesh19);

    var geometry20 = new THREE.CircleGeometry(0.8, 12);
    var mesh20 = new THREE.Mesh(geometry20, materialHueso);
    mesh20.position.set(9, 7, 0.3);
    group.add(mesh20);

    var geometry21 = new THREE.CircleGeometry(0.8, 12);
    var mesh21 = new THREE.Mesh(geometry21, materialHueso);
    mesh21.position.set(13, 7, 0.3);
    group.add(mesh21);

    // PAPEL 6 ROSA
    var geometry22 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh22 = new THREE.Mesh(geometry22, materialRosa);
    mesh22.position.set(22, 10, 0);
    group.add(mesh22);

    var geometry23 = new THREE.CircleGeometry(1.5, 12);
    var mesh23 = new THREE.Mesh(geometry23, materialHueso);
    mesh23.position.set(22, 12, 0.3);
    group.add(mesh23);

    var geometry24 = new THREE.CircleGeometry(0.8, 12);
    var mesh24 = new THREE.Mesh(geometry24, materialHueso);
    mesh24.position.set(20, 7, 0.3);
    group.add(mesh24);

    var geometry25 = new THREE.CircleGeometry(0.8, 12);
    var mesh25 = new THREE.Mesh(geometry25, materialHueso);
    mesh25.position.set(24, 7, 0.3);
    group.add(mesh25);

    // PAPEL 7 MORADO
    var geometry26 = new THREE.BoxGeometry(10, 10, 0.5);
    var mesh26 = new THREE.Mesh(geometry26, materialMorado);
    mesh26.position.set(33, 10, 0);
    group.add(mesh26);

    var geometry27 = new THREE.CircleGeometry(1.5, 12);
    var mesh27 = new THREE.Mesh(geometry27, materialHueso);
    mesh27.position.set(33, 12, 0.3);
    group.add(mesh27);

    var geometry28 = new THREE.CircleGeometry(0.8, 12);
    var mesh28 = new THREE.Mesh(geometry28, materialHueso);
    mesh28.position.set(31, 7, 0.3);
    group.add(mesh28);

    var geometry29 = new THREE.CircleGeometry(0.8, 12);
    var mesh29 = new THREE.Mesh(geometry29, materialHueso);
    mesh29.position.set(35, 7, 0.3);
    group.add(mesh29);

    group.position.set(x, y, z);

    return group;
}
