/* =========================
   COCO DESIGN – VISITE JS
   ========================= */

import { scenes, videos } from "./data.js";

const panoElement = document.getElementById("pano");

// Initialisation du viewer Marzipano
const viewer = new Marzipano.Viewer(panoElement, {
  controls: { mouseViewMode: "drag" }
});

// Stockage des scènes
const marzipanoScenes = {};

// Création des scènes panoramiques
scenes.forEach(sceneData => {
  // Source d'image ou vidéo
  const source = Marzipano.ImageUrlSource.fromString(sceneData.panorama);

  // Géométrie equirectangulaire
  const geometry = new Marzipano.EquirectGeometry([{ width: 4000 }]);

  // Limiteur de vue
  const limiter = Marzipano.RectilinearView.limit.traditional(
    1024,
    (120 * Math.PI) / 180
  );

  // Vue rectilinéaire
  const view = new Marzipano.RectilinearView(null, limiter);

  // Création de la scène
  const scene = viewer.createScene({
    source,
    geometry,
    view,
    pinFirstLevel: true
  });

  marzipanoScenes[sceneData.id] = scene;
});

// Démarrer sur la première scène
if (scenes.length > 0) {
  marzipanoScenes[scenes[0].id].switchTo();
}

// Fonction de navigation globale
window.goToScene = function (sceneId) {
  if (marzipanoScenes[sceneId]) {
    marzipanoScenes[sceneId].switchTo();
  }
};

/* =========================
   OPTIONNEL – Gestion vidéos panoramiques
   ========================= */
/* Si certaines scènes sont des vidéos, tu peux les gérer ici */
function createVideoElement(videoUrl) {
  const video = document.createElement("video");
  video.src = videoUrl;
  video.controls = true;
  video.autoplay = true;
  video.loop = true;
  video.muted = true; // éviter autoplay bloqué
  video.style.width = "100%";
  video.style.borderRadius = "6px";
  return video;
}

// Exemple d'ajout vidéo dans le DOM (si besoin)
// const videoContainer = document.getElementById("videoContainer");
// videos.forEach(url => {
//   const videoEl = createVideoElement(url);
//   videoContainer.appendChild(videoEl);
// });
