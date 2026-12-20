/* Photos éditoriales : crédit de marque visible, descriptions fondées sur le visuel. */
(() => {
  const labels = {
  "debarras-cave-desinfection-paris": "Deux personnes en combinaison trient des objets et des caisses dans une cave encombrée",
  "debarras-diogene-salon-papiers-objets-paris": "Intervenants en combinaison qui trient des papiers et des objets dans un séjour encombré",
  "debarras-diogene-salon-tri-sacs-paris": "Intervenants qui remplissent des sacs de tri dans un séjour encombré",
  "deblayage-appartement-insalubre": "Intervenants en combinaison qui mettent des objets en sacs dans un appartement encombré",
  "desinfection-chambre-evacuation-sacs-paris": "Deux personnes en combinaison évacuent des sacs dans une chambre",
  "evacuation-sacs-camion-facade-immeuble-paris": "Intervenants qui transportent des sacs et des bacs sur le trottoir devant un immeuble",
  "evacuation-sacs-escalier-immeuble-paris": "Deux personnes en combinaison descendent des sacs dans un escalier",
  "avant-apres-cave": "Comparaison illustrée d’une cave encombrée puis dégagée",
  "avant-apres-chambre": "Comparaison illustrée d’une chambre encombrée puis remise en ordre",
  "avant-apres-couloir": "Comparaison illustrée d’un couloir avec des cartons puis dégagé",
  "avant-apres-cuisine": "Comparaison illustrée d’une cuisine encombrée puis dégagée",
  "avant-apres-debarras": "Comparaison illustrée d’un garage encombré puis dégagé",
  "avant-apres-salle-de-bain": "Comparaison illustrée d’une salle de bains encombrée puis dégagée",
  "avant-apres-salon": "Comparaison illustrée d’un salon encombré puis rangé",
  "avant-apres-studio": "Comparaison illustrée d’un studio encombré puis dégagé",
  "controle-final": "Intervenant debout dans un salon à côté du matériel de nettoyage",
  "crime-escalier": "Intervenants en combinaison et sacs de collecte sur un palier intérieur",
  "crime-logement": "Intervenants en combinaison dans un logement avec du matériel et des sacs de collecte",
  "crime-salle-de-bain": "Intervenants qui nettoient une salle de bains avec du matériel au sol",
  "crime-vehicule": "Intervenants en combinaison qui nettoient l’intérieur d’une voiture",
  "deces-desinfection-evacuation": "Montage d’intervenants nettoyant un lavabo, un mur et un sol",
  "deces-equipe-logement": "Intervenants en combinaison qui trient des objets dans un logement encombré",
  "deces-nettoyage-fluides": "Intervenants en combinaison qui ramassent et trient des objets dans un séjour",
  "deces-tri-souvenirs": "Intervenant en combinaison qui trie des objets près d’un cadre photo",
  "desinfection-surfaces": "Main gantée qui essuie un plan de travail avec un chiffon",
  "equipe-protection": "Intervenants en combinaison qui rassemblent des sacs dans un logement",
  "evacuation-encombrants": "Deux personnes transportent des sacs et une chaise devant un logement",
  "materiel-professionnel": "Personnes en train de nettoyer un sol avec du matériel professionnel",
  "nettoyage-sol": "Intervenant en combinaison qui nettoie le sol d’un salon",
  "tri-objets": "Deux personnes trient des objets dans des cartons",
  "echange-avant-devis-apres-deces": "Deux personnes échangent à l’entrée d’une maison",
  "piece-vide-apres-nettoyage": "Pièce vide et lumineuse avec parquet, tapis et fenêtre ouverte",
  "preparation-intervention-apres-deces": "Personne en combinaison qui ajuste ses gants avant une intervention",
  "nettoyage-cuisine-sol-apres-debarras": "Deux personnes nettoient le sol et le plan de travail d’une cuisine",
  "nettoyage-diogene-cuisine-insalubre-paris": "Deux personnes en combinaison dégagent une cuisine encombrée",
  "nettoyage-logement": "Intervenant qui nettoie un parquet avec une machine et un flexible",
  "nettoyage-salle-de-bain-insalubre-desinfection": "Deux personnes en combinaison nettoient un lavabo et des toilettes",
  "nettoyage-salon-parquet-apres-debarras": "Deux personnes en combinaison nettoient le parquet d’un séjour vidé",
  "tri-des-objets": "Mains gantées qui trient des livres et des objets dans des cartons",
  "echange-a-entree-logement-devis-apres-deces": "Deux personnes échangent à l’entrée d’une maison",
  "piece-vide-parquet-apres-nettoyage-deces": "Pièce vide et lumineuse avec parquet, tapis et fenêtre ouverte",
  "preparation-gants-nettoyage-apres-deces": "Personne en combinaison qui ajuste ses gants avant une intervention",
  "tri-affaires-chambre-sous-combles-diogene": "Deux personnes en combinaison trient des affaires dans une chambre sous les combles",
  "cartons-tri-hall-immeuble-diogene": "Cartons empilés dans un hall, avec des intervenants près de la porte",
  "nettoyage-autour-toilettes-logement-insalubre": "Une personne en combinaison nettoie le sol autour des toilettes",
  "reperage-affaires-a-conserver-apres-deces": "Trois personnes examinent ensemble une boîte d’objets dans un salon"
};
  const logo = '/assets/images/le-xv-du-nettoyage-logo-240.webp';
  const styles = document.createElement('style');
  styles.textContent = `
    .xv-photo-mark,.dg-ba.xv-photo-branded::after {
      position:absolute;display:block;box-sizing:border-box;pointer-events:none;
      z-index:3;aspect-ratio:240/203;border-radius:4px;
      background:rgba(255,255,255,.92) url("${logo}") center / contain no-repeat;
    }
    .xv-photo-mark {margin:0 !important;padding:0 !important;border:0 !important;min-height:0;line-height:0;transform:translate(-100%,-100%);}
    .dg-ba.xv-photo-branded::after {
      content:"";right:3%;bottom:3%;width:clamp(34px,14%,86px);
    }`;
  document.head.append(styles);
  const getKey = (source = '') => {
    const m = source.match(/(?:\/|^)assets\/images\/[^"'()?]*\/([^/"'()?]+)\.(?:webp|jpe?g|png)\b/i)
      || source.match(/(?:\/|^)assets\/images\/([^/"'()?]+)\.(?:webp|jpe?g|png)\b/i);
    return m && m[1];
  };
  const photos = new Map();
  const resize = 'ResizeObserver' in window ? new ResizeObserver(items => {
    items.forEach(item => position(item.target));
  }) : null;
  function position(image) {
    const mark = photos.get(image);
    if (!mark) return;
    const w = image.offsetWidth, h = image.offsetHeight;
    if (!w || !h) { mark.hidden = true; mark.style.display = 'none'; return; }
    mark.hidden = false; mark.style.display = '';
    const container = mark.parentElement, parentBox = container.getBoundingClientRect();
    const box = image.getBoundingClientRect();
    const sx = parentBox.width / container.offsetWidth || 1;
    const sy = parentBox.height / container.offsetHeight || 1;
    mark.style.left = ((box.right - parentBox.left) / sx - container.clientLeft + container.scrollLeft - Math.max(3, Math.round(w * .028))) + 'px';
    mark.style.top = ((box.bottom - parentBox.top) / sy - container.clientTop + container.scrollTop - Math.max(3, Math.round(h * .028))) + 'px';
    mark.style.width = Math.round(Math.min(w * .20, Math.max(30,w * .14), 86)) + 'px';
  }
  function decorateImage(image) {
    const key = getKey(image.getAttribute('src') || image.currentSrc);
    const alt = labels[key];
    if (!alt) return;
    // Blog card thumbnails are decorative when their link already has a visible label.
    const link = image.closest('a');
    if (!(image.getAttribute('alt') === '' && link?.textContent.trim())) image.alt = alt;
    if (!photos.has(image)) {
      const parent = image.parentElement.closest('picture')?.parentElement || image.parentElement;
      if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
      const mark = document.createElement('span');
      mark.className = 'xv-photo-mark';
      mark.setAttribute('aria-hidden','true');
      parent.append(mark);
      photos.set(image,mark);
      resize?.observe(image);
      image.addEventListener('load', () => position(image));
    }
    position(image);
  }
  function decorateSlider(slider) {
    const layer = slider.querySelector('.ly');
    const key = getKey(layer?.style.backgroundImage);
    if (!labels[key]) return;
    slider.classList.add('xv-photo-branded');
    if (slider.getAttribute('aria-label') !== labels[key]) slider.setAttribute('aria-label',labels[key]);
  }
  function start() {
    document.querySelectorAll('img').forEach(decorateImage);
    document.querySelectorAll('.dg-ba').forEach(decorateSlider);
    addEventListener('resize', () => photos.forEach((_, image) => position(image)),{passive:true});
    document.querySelectorAll('.dg-ba .ly').forEach(layer => {
      new MutationObserver(() => decorateSlider(layer.closest('.dg-ba'))).observe(layer,{attributes:true,attributeFilter:['style']});
    });
    new MutationObserver(records => records.forEach(record => {
      if (record.type === 'attributes' && record.target.matches('img')) decorateImage(record.target);
      record.addedNodes.forEach(node => {
        if (node.nodeType !== 1) return;
        if (node.matches('img')) decorateImage(node);
        else if (!node.matches('.xv-photo-mark')) node.querySelectorAll('img').forEach(decorateImage);
      });
    })).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
