# WME Localisateur de PR France — 1.3.2

Version **1.3.2** du 2 décembre 2026. Localisation des points repères routiers français et affichage des tracés IGN dans Waze Map Editor. Interface en **français et anglais**.

## Installation

1. Télécharger et extraire l’archive [Localisateur_PR_France_1.3.2.zip](dist/Localisateur_PR_France_1.3.2.zip).
2. Installer `WME-Localisateur-de-PR-France.user.js` à la place de l’ancienne version.
3. Ne conserver qu’une installation active et recharger WME.
4. Autoriser `data.geopf.fr` si le gestionnaire le demande.

Le nom, l’espace de noms et les identifiants des réglages sont conservés. Les préférences d’affichage, filtres, destinations d’autoroutes et choix de sélection existants sont repris. Une ancienne langue non prise en charge est remplacée par le français. Le pays n’est plus un réglage : cette édition est dédiée à la France.

## Afficher le calque Axe IGN

Choisir le réseau, puis remplir les champs. Les quatre boutons sous la saisie s’activent selon les informations présentes. Dans Dxx, le volet **Recherche depuis un texte** se trouve juste au-dessus des quatre boutons. Une indication près des boutons précise le champ manquant ou le format attendu.

| Bouton | Saisie utile |
| --- | --- |
| **Localiser** | Un PR centre la carte sur le repère. Deux PR délimitent une zone. Sur Cxx, laisser les deux champs vides pour centrer la carte sur la voie communale. |
| **Afficher uniquement les PR de cet axe** | Le numéro d’axe et son périmètre suffisent. Le filtre du calque des points repères est accessible directement. **Afficher tous les PR** retire le filtre actif au même endroit. |
| **Tracer l’axe entier** | Le numéro d’axe et son périmètre suffisent. Cette action ignore les PR, même si leur saisie est en cours. |
| **Tracer entre deux PR** | Deux positions distinctes au format `36+000` ou `36+1350`. L’ordre inverse est accepté. |

**Vider le résultat** retire la localisation et le tracé IGN, y compris les liaisons. Le filtre du calque PR reste actif. Le bouton est aussi disponible après un tracé seul.

Les deux actions de tracé conservent le centre et le zoom de WME. La touche Entrée dans les champs lance **Localiser** si les informations sont suffisantes. Les autres actions sont accessibles par tabulation. Le calque **Localisateur PR — axe IGN** masque ou réaffiche le tracé chargé.

Le panneau **Calque des points repères** détaille l’état du calque général. Lorsque ce calque est masqué, son filtre reste mémorisé. Sur Cxx, il tient compte de la commune et du tracé identifié pour distinguer les voies portant le même numéro.

| Onglet | Périmètre du tracé | Exemple |
| --- | --- | --- |
| Cxx | Commune choisie dans le département, par nom ou code INSEE. Les deux PR sont facultatifs. | Oise, Moulin-sous-Touvent (60438), C1 sans PR |
| Dxx | Département choisi | Ain, D1084, 36+000 à 42+000 |
| Axx | Route entière, toutes chaussées. Choisir le sens pour une plage de PR. | A40, 119+000 à 123+000, comparer les deux sens |
| Nxx | Route entière. Pour une plage sur chaussées séparées, choisir un sens si nécessaire. | N79, 35+200 à 38+000 |
| Interco | Gestionnaire choisi, y compris les axes que l’IGN décrit sans PR | Métropole Européenne de Lille, M7, 5+000 à 11+000 |

Dans **Cxx**, **Localiser** centre la carte sur les tronçons identifiés si les deux champs PR sont vides. Un premier PR localise une borne ou un déport. Deux PR délimitent la plage. **Tracer l’axe entier** charge le tracé même si les champs PR sont remplis et conserve la vue. La commune et son code INSEE figurent dans le résultat pour distinguer les homonymes. Dans l’Oise, comparer la C1 de Moulin-sous-Touvent avec la C1 du Fayel (60229).

Le bloc Cxx rappelle que les données disponibles sont peu nombreuses et de fiabilité variable. Une recherche vide signifie que le service n’a renvoyé aucun tronçon explicitement identifié pour cette commune. Les points et les déports doivent pouvoir être rattachés au tracé communal. Le repérage se fait sur les données IGN. Les réglages de couleur, épaisseur et opacité s’appliquent aussi aux Cxx.

Pour Axx et Nxx, laisser **Département des PR** sur **Tous** pour une plage traversant une limite départementale. Si les mêmes numéros de PR désignent plusieurs parcours, préciser le département et la chaussée. Ce champ s’applique uniquement à **Tracer entre deux PR**.

Le trait plein suit la géométrie IGN. Une liaison discontinue indique où reprend l’axe après une coupure dont l’ordre a pu être établi. Les déports sont calculés sur les sections de repérage. La plage nécessite deux bornes identifiables. Par exemple, la M7 de la Métropole de Lyon dispose d’un tracé entier, mais aucun PR pour cette M7 n’a été renvoyé lors de la recette du 1er décembre 2026.

Dans **Personnalisation → Tracé des axes IGN**, régler séparément la couleur, l’épaisseur (1 à 12 px) et l’opacité (0 à 100 %) du tracé et des liaisons. Pour les liaisons, choisir **Pointillés** ou **Tirets**. Ces réglages s’appliquent aux cinq onglets et aux deux modes de tracé. Les marqueurs des extrémités reprennent la couleur du tracé.

Les échantillons suivent les réglages pendant leur modification. Après chaque choix, la carte actualise l’axe déjà chargé. Cliquer sur **Enregistrer l’affichage** pour retrouver ces réglages à la prochaine ouverture de WME. **Valeurs d’origine** réinitialise l’ensemble de la personnalisation du Localisateur.

**Essai avec une coupure** : sélectionner **01 – Ain**, **D1084**, saisir **36+000** et **42+000**, puis cliquer sur **Tracer entre deux PR**. La plage **42+300 à 44+100** permet de comparer avec une portion continue.

## Fonctions

- Recherche d’un PR entier ou intermédiaire, par exemple `35+450`, ou d’une zone entre deux PR.
- Voies communales numérotées, départementales, nationales, autoroutes et axes intercommunaux ou métropolitains disponibles dans la source.
- Calque des points repères, filtrage par axe, côtés et destinations des autoroutes.
- Permalink, copie du résultat, sélection des segments sur demande et préparation de notes de carte.
- Recherches depuis FDB grâce à l’interface locale existante.

## Données et précision

Les données routières sont lues directement sur le WFS officiel de la Géoplateforme : `https://data.geopf.fr/wfs/ows`, couches `BDTOPO_V3:point_de_repere`, `BDTOPO_V3:section_de_points_de_repere`, `BDTOPO_V3:troncon_de_route`, `BDTOPO_V3:route_numerotee_ou_nommee` et `BDTOPO_V3:commune`. © IGN, BD TOPO®, Licence Ouverte Etalab 2.0. Les dates de modification disponibles sont affichées ; aucune date n’est inventée.

Les coordonnées source sont conservées. Les positions interpolées ou projetées sur WME restent des aides à l’édition, sans valeur topographique officielle.

Sur l’A40 dans l’Ain, les PR 120 à 122 et les positions intermédiaires concernées sont estimés à partir des PR 119 et 123 sur chaque chaussée WME. Le calque des points PR, les recherches WME et les notes signalent cette correction de l’auteur. Le calque **Axe IGN** utilise les géométries et le repérage de la BD TOPO. Les parcours incomplets ou ambigus sont refusés.

En cas de rupture de parcours, le message rappelle de vérifier le numéro de route dans l’adresse principale ou alternative des segments traversés, notamment en ville.

Voir [Sources](docs/SOURCES.md), [Confidentialité](docs/CONFIDENTIALITE.md) et [Historique](CHANGELOG.md).

## Développement et distribution

[Note de mise à jour 1.2.7 → 1.3.2](CHANGELOG.md) · [Fiche du script sur Greasy Fork](https://greasyfork.org/fr/scripts/590425) · [Discussion et retours des éditeurs](https://www.waze.com/discuss/t/409725).

```sh
node --check WME-Localisateur-de-PR-France.user.js
node tests/run.cjs
python3 scripts/package.py
python3 scripts/package.py --check
```

Chaque version identifie des octets uniques, contrôlés par SHA-256. Les tests automatisés ne remplacent pas la vérification dans WME.

Code sous [licence MIT](LICENSE). Projet communautaire distinct des services officiels Waze et IGN.
