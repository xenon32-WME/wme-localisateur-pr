# Historique — édition France

## 1.3.2 — 2026-12-02

- « Vider le résultat » retire aussi le tracé IGN et ses liaisons. Le bouton apparaît même si seul l’axe est affiché. Le filtre du calque PR reste actif.
- Le filtre Cxx mémorise une recherche sans tronçon correspondant jusqu’au changement ou à la réinitialisation du filtre. Les erreurs réseau et les annulations peuvent être retentées.
- Le panneau Sources énumère les cinq classes IGN consultées, en français et en anglais.

## 1.3.1 — 2026-12-02

Sur Dxx, Nxx, Axx et Interco / métro, **Localiser** affiche de nouveau le détail du résultat, le permalien et le bouton de création de note après avoir dessiné le repère. Le résultat utilise les dates de modification des PR et des points d’appui fournis par l’IGN, lorsqu’elles sont disponibles. C’est le seul changement fonctionnel depuis la 1.3.0.

## 1.3.0 — 2026-12-01

### Nouveautés depuis la 1.2.7

- Le calque **Axe IGN** affiche une route entière ou la portion comprise entre deux PR, dans les onglets Cxx, Dxx, Nxx, Axx et Interco / métro. La carte conserve son centre et son zoom.
- Les traits pleins suivent les géométries de la BD TOPO®. Lorsqu’on peut déterminer où l’axe reprend après une coupure, une liaison indicative en pointillés ou en tirets relie les sections. Couleur, largeur et opacité se règlent séparément pour les deux types de trait.
- Les voies communales numérotées se recherchent par département et commune (nom ou code INSEE). Le tracé entier est accessible avec les deux champs PR vides. Un avertissement rappelle la couverture limitée et la fiabilité variable des données communales.
- Pour une plage de PR sur Axx et Nxx, la chaussée et, si nécessaire, le département permettent de lever une ambiguïté. Pour les axes intercommunaux ou métropolitains, le choix du gestionnaire distingue les routes portant le même numéro.
- Dans les cinq onglets, les champs précèdent les actions. On peut localiser, filtrer les PR de l’axe, tracer l’axe entier ou tracer entre deux PR. Les boutons s’activent selon la saisie. Dans Dxx, la recherche depuis un texte se trouve juste au-dessus.
- Le résultat du tracé indique les dates de modification disponibles dans la BD TOPO®. Le calque réutilise les communes déjà chargées et limite les traitements répétés lors du filtrage des PR.
- La création facultative d’une note vérifie le droit d’édition dans WME. Une note sans expiration est créée en une seule opération, avec protection contre le double clic. L’éditeur garde la main sur l’enregistrement.
- Nettoyage des anciens libellés de connexion en français et en anglais, dont « Clé publique / anon », signalés lors de l’audit de la 1.2.7.

## 1.2.7 — 2026-11-21

- Édition dédiée à la France : source routière unique, WFS officiel IGN ; retrait des fournisseurs et traitements hors périmètre français, de leurs permissions réseau et des documents associés.
- Suppression du sélecteur de pays.
- Interface français / anglais ; retrait de la langue espagnole, avec reprise en français d’un ancien réglage non pris en charge.
- Conservation des réglages, du pont FDB, des calculs français, du recalage A40 et du fonctionnement du calque.
- Documentation et paquet recentrés sur la France. Mise à jour regroupée du dépôt officiel ; publication GreasyFork distincte.

## Corrections françaises conservées de la 1.2.6

- Message de rupture de parcours invitant à vérifier le numéro de route dans les adresses principales ou alternatives.
- Lecture IGN en UTF-8 strict, diagnostic des réponses invalides et des exceptions WFS, une seule reprise des erreurs passagères, annulation conservée.
- Explication du recalage A40 et conservation des coordonnées IGN originales dans les détails.
- Absence des directives `@updateURL none` et `@downloadURL none`.

L’historique complet antérieur et les versions livrées restent conservés dans les archives et l’historique du dépôt. Le manifeste garde toutes les empreintes précédentes.
