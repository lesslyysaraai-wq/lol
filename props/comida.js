import * as THREE from "../js/three.module.js";

export default function Comida({ x = 0, y = 0, z = 0 }) {

    var comidaGroup = new THREE.Group();

    // Materiales
    var matPlato = new THREE.MeshBasicMaterial({ color: 0x8a3a1b });
    var matMole = new THREE.MeshBasicMaterial({ color: 0x543A34 });
    var matPollo = new THREE.MeshBasicMaterial({ color: 0x3d2314 });
    var matHueso = new THREE.MeshBasicMaterial({ color: 0xE3DAC9 });
    var matAjonjoli = new THREE.MeshBasicMaterial({ color: 0xE1D9B8 });

    // Plato
    var platoGeo = new THREE.CylinderGeometry(5, 3.5, 1, 32);
    var platoMesh = new THREE.Mesh(platoGeo, matPlato);
    comidaGroup.add(platoMesh);

    // Mole
    var moleGeo = new THREE.CylinderGeometry(4.5, 3.2, 0.2, 32);
    var moleMesh = new THREE.Mesh(moleGeo, matMole);
    moleMesh.position.y = 0.45;
    comidaGroup.add(moleMesh);

    // Pieza de pollo
    var polloGeo = new THREE.SphereGeometry(1.8, 16, 16);
    polloGeo.scale(1.3, 0.7, 1);
    var polloMesh = new THREE.Mesh(polloGeo, matPollo);
    polloMesh.position.set(-0.3, 1.2, 0);
    comidaGroup.add(polloMesh);

    // Hueso del pollo
    var huesoGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.8, 16);
    var huesoMesh = new THREE.Mesh(huesoGeo, matHueso);
    huesoMesh.position.set(-2.2, 1.3, 0);
    huesoMesh.rotation.z = 1.2;
    comidaGroup.add(huesoMesh);

    // Bolitas del hueso
    var bolitaGeo = new THREE.SphereGeometry(0.25, 16, 16);

    var bolita1Mesh = new THREE.Mesh(bolitaGeo, matHueso);
    bolita1Mesh.position.set(-3.0, 1.5, 0.2);
    comidaGroup.add(bolita1Mesh);

    var bolita2Mesh = new THREE.Mesh(bolitaGeo, matHueso);
    bolita2Mesh.position.set(-3.0, 1.5, -0.2);
    comidaGroup.add(bolita2Mesh);

    // Semillas de ajonjolí
    var semillaGeo = new THREE.SphereGeometry(0.05, 8, 8);

    var semilla1 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla1.position.set(-0.3, 2.47, 0);
    comidaGroup.add(semilla1);

    var semilla2 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla2.position.set(0.3, 2.38, 0.4);
    comidaGroup.add(semilla2);

    var semilla3 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla3.position.set(0, 2.1, 1.2);
    comidaGroup.add(semilla3);

    var semilla4 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla4.position.set(0.7, 2.3, 0.3);
    comidaGroup.add(semilla4);

    var semilla5 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla5.position.set(-0.4, 2.35, 0.7);
    comidaGroup.add(semilla5);

    var semilla6 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla6.position.set(0.2, 2.35, -0.6);
    comidaGroup.add(semilla6);

    var semilla7 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla7.position.set(0.6, 2.2, 0.8);
    comidaGroup.add(semilla7);

    var semilla8 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla8.position.set(-0.5, 2.43, -0.4);
    comidaGroup.add(semilla8);

    var semilla9 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla9.position.set(-0.6, 2.4, 0.4);
    comidaGroup.add(semilla9);

    var semilla10 = new THREE.Mesh(semillaGeo, matAjonjoli);
    semilla10.position.set(0.4, 2.4, -0.3);
    comidaGroup.add(semilla10);

    comidaGroup.position.set(x, y, z);

    return comidaGroup;
}