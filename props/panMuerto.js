
import * as THREE from "../js/three.module.js";

export default function PanMuerto({ x, y, z }) {

    var panGrupo = new THREE.Group();

    // MATERIALES
    var materialPan = new THREE.MeshStandardMaterial({
        color: 0x5C3317,
        roughness: 0.9
    });

    var materialHueso = new THREE.MeshStandardMaterial({
        color: 0x5C3317,
        roughness: 0.9
    });

    // CUERPO DEL PAN
    var geometryPan = new THREE.SphereGeometry(5, 40, 40);

    var pan = new THREE.Mesh(geometryPan, materialPan);
    panGrupo.add(pan);

    pan.scale.set(1.5, 0.7, 1.2);
    pan.position.set(0, 3.5, 0);

    // HUESITO VERTICAL
    var geometryHuesoVertical = new THREE.CylinderGeometry(
        0.55, 0.55, 7, 20
    );

    var huesoVertical = new THREE.Mesh(
        geometryHuesoVertical, materialHueso
    );

    panGrupo.add(huesoVertical);
    huesoVertical.rotation.z = Math.PI / 2;
    huesoVertical.position.set(0, 7.3, 0);

    // BOLITAS DEL HUESITO
    var geometryBolita = new THREE.SphereGeometry(0.9, 20, 20);

    var bolita1 = new THREE.Mesh(geometryBolita, materialHueso);
    panGrupo.add(bolita1);
    bolita1.position.set(-3.5, 7.3, 0);

    var bolita2 = new THREE.Mesh(geometryBolita, materialHueso);
    panGrupo.add(bolita2);
    bolita2.position.set(3.5, 7.3, 0);

    // HUESITO CRUZADO
    var geometryHuesoCruzado = new THREE.CylinderGeometry(
        0.55, 0.55, 7, 20
    );

    var huesoCruzado = new THREE.Mesh(
        geometryHuesoCruzado, materialHueso
    );

    panGrupo.add(huesoCruzado);
    huesoCruzado.rotation.z = Math.PI / 2;
    huesoCruzado.rotation.y = Math.PI / 2.5;
    huesoCruzado.position.set(0, 6.8, 0);

    // BOLITAS DEL HUESO CRUZADO
    var bolita3 = new THREE.Mesh(geometryBolita, materialHueso);
    panGrupo.add(bolita3);
    bolita3.position.set(1, 7.1, -3);

    var bolita4 = new THREE.Mesh(geometryBolita, materialHueso);
    panGrupo.add(bolita4);
    bolita4.position.set(-1, 6.8, 3.6);

    // BOLA CENTRAL
    var geometryCentro = new THREE.SphereGeometry(1.2, 30, 30);

    var centro = new THREE.Mesh(geometryCentro, materialHueso);
    panGrupo.add(centro);

    centro.scale.set(1, 0.8, 1);
    centro.position.set(0, 7, 0);

    // POSICIÓN DEL PAN COMPLETO
    panGrupo.position.set(x, y, z);

    return panGrupo;
}
