
import * as THREE from "../js/three.module.js";

export default function Foto({ x, y, z }) {

    var foto = new THREE.Group();

    // Carga de la imagen de Iron Man
    var textureLoader = new THREE.TextureLoader();
    var fotoTexture = textureLoader.load("./assets/Iron_Man.jpg");

    // Marco de la foto
    var geometry05 = new THREE.BoxGeometry(7, 8, 0.8);

    var material05 = new THREE.MeshNormalMaterial({
        side: THREE.DoubleSide
    });

    var mesh05 = new THREE.Mesh(geometry05, material05);
    foto.add(mesh05);
    mesh05.position.set(0, 0, 0);

    // Imagen de Iron Man
    var geometry06 = new THREE.BoxGeometry(5.5, 6.5, 1);

    var material06 = new THREE.MeshBasicMaterial({
        map: fotoTexture,
        side: THREE.DoubleSide
    });

    var mesh06 = new THREE.Mesh(geometry06, material06);
    foto.add(mesh06);
    mesh06.position.set(0, 0, 0.5);

    // Posición del objeto completo
    foto.position.set(x, y, z);

    return foto;
}
