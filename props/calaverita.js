
import * as THREE from "../js/three.module.js";
import { RoundedBoxGeometry } from "../js/RoundedBoxGeometry.js";

export default function Calaverita({ x, y, z }) {

    var calaverita = new THREE.Group();

    // CABEZA
    var geometryCabeza = new THREE.SphereGeometry(5);
    var materialCabeza = new THREE.MeshBasicMaterial({
        color: 0xCD853F,
        side: THREE.DoubleSide
    });

    var cabeza = new THREE.Mesh(geometryCabeza, materialCabeza);
    calaverita.add(cabeza);
    cabeza.position.set(0, 6, 0);

    // MANDÍBULA
    var geometryMandibula = new THREE.CylinderGeometry(3, 3, 3, 9);
    var mandibula = new THREE.Mesh(geometryMandibula, materialCabeza);
    calaverita.add(mandibula);
    mandibula.position.set(0, 1.7, 1.7);

    // FLORES ALREDEDOR DE LOS OJOS
    var geometryFlor = new RoundedBoxGeometry(3, 3, 1, 10, 1.8);
    var materialFlor = new THREE.MeshBasicMaterial({
        color: 0xFFDAB9
    });

    var mesh01 = new THREE.Mesh(geometryFlor, materialFlor);
    var mesh02 = new THREE.Mesh(geometryFlor, materialFlor);
    var mesh03 = new THREE.Mesh(geometryFlor, materialFlor);
    var mesh04 = new THREE.Mesh(geometryFlor, materialFlor);

    mesh02.rotation.set(0, 0, Math.PI / 4);
    mesh03.rotation.set(0, 0, Math.PI / 2);
    mesh04.rotation.set(0, 0, 2.355);

    var uno = new THREE.Group();
    uno.add(mesh01, mesh02, mesh03, mesh04);

    var dos = uno.clone();
    dos.rotation.set(0, Math.PI / 4, 0);

    var tres = uno.clone();
    tres.rotation.set(0, Math.PI / 2, 0);

    var cuatro = uno.clone();
    cuatro.rotation.set(0, 2.355, 0);

    var grupoFlor1 = new THREE.Group();
    grupoFlor1.add(uno, dos, tres, cuatro);
    grupoFlor1.position.set(2, 6, 4);
    calaverita.add(grupoFlor1);

    var grupoFlor2 = grupoFlor1.clone();
    grupoFlor2.position.set(-2, 6, 4);
    calaverita.add(grupoFlor2);

    // OJOS NEGROS
    var geometryOjo = new THREE.SphereGeometry(1.2);
    var materialOjo = new THREE.MeshBasicMaterial({
        color: 0x000000,
        side: THREE.DoubleSide
    });

    var ojo1 = new THREE.Mesh(geometryOjo, materialOjo);
    calaverita.add(ojo1);
    ojo1.position.set(-2.1, 6, 5);

    var ojo2 = new THREE.Mesh(geometryOjo, materialOjo);
    calaverita.add(ojo2);
    ojo2.position.set(2.1, 6, 5);

    // NARIZ
    var geometryNariz = new THREE.SphereGeometry(0.4);
    var materialNariz = new THREE.MeshBasicMaterial({
        color: 0x000000,
        side: THREE.DoubleSide
    });

    var nariz1 = new THREE.Mesh(geometryNariz, materialNariz);
    calaverita.add(nariz1);
    nariz1.position.set(-0.3, 3.5, 4.8);

    var nariz2 = new THREE.Mesh(geometryNariz, materialNariz);
    calaverita.add(nariz2);
    nariz2.position.set(0.3, 3.5, 4.8);

    var geometryNarizTriangular = new THREE.ConeGeometry(0.8, 1.4, 3, 2);
    var narizTriangular = new THREE.Mesh(
        geometryNarizTriangular,
        materialNariz
    );

    calaverita.add(narizTriangular);
    narizTriangular.position.set(0, 4.3, 4.7);

    // ADORNOS BLANCOS DE LA FRENTE
    var geometryAdorno = new THREE.SphereGeometry(0.3);
    var materialAdorno = new THREE.MeshBasicMaterial({
        color: 0xFFFFFF,
        side: THREE.DoubleSide
    });

    var posicionesAdornos = [
        [0, 8, 5.1],
        [0, 9, 5.1],
        [-1, 8, 5.1],
        [1, 8, 5.1],
        [0, 7, 5.1],
        [0, 6, 5.1]
    ];

    posicionesAdornos.forEach(function(posicion) {
        var adorno = new THREE.Mesh(geometryAdorno, materialAdorno);
        adorno.position.set(posicion[0], posicion[1], posicion[2]);
        calaverita.add(adorno);
    });

    // DIENTES
    var materialDientes = new THREE.MeshBasicMaterial({
        color: 0xFFFFFF,
        side: THREE.DoubleSide
    });

    var dienteGrande = new THREE.Mesh(
        new THREE.SphereGeometry(2), materialDientes
    );
    calaverita.add(dienteGrande);
    dienteGrande.position.set(0, 2, 2.7);

    var dienteDerecho = new THREE.Mesh(
        new THREE.SphereGeometry(1.6), materialDientes
    );
    calaverita.add(dienteDerecho);
    dienteDerecho.position.set(1, 2, 2.7);

    var dienteIzquierdo = new THREE.Mesh(
        new THREE.SphereGeometry(1.6), materialDientes
    );
    calaverita.add(dienteIzquierdo);
    dienteIzquierdo.position.set(-1, 2, 2.7);

    // POSICIÓN DEL OBJETO COMPLETO
    calaverita.position.set(x, y, z);

    return calaverita;
}
