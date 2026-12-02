# Sources — WME Localisateur de PR France 1.3.2

## Références officielles

- Producteur : IGN, BD TOPO® v3, classe Point de repère.
- Accès : `https://data.geopf.fr/wfs/ows`, couche `BDTOPO_V3:point_de_repere`.
- [Catalogue BD TOPO](https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO).
- [Documentation WFS Géoplateforme](https://cartes.gouv.fr/aide/fr/guides-utilisateur/utiliser-les-services-de-la-geoplateforme/diffusion/wfs/).
- [Licence Ouverte Etalab 2.0](https://www.data.gouv.fr/pages/legal/licences/etalab-2-0), © IGN.

Recherches, calque, listes de gestionnaires et d’axes interrogent directement ce service, sans autre fournisseur routier. Le script utilise la couche courante, sans date d’édition fixe. Les dates `date_modification` disponibles sont affichées ; leur absence est indiquée.

## Calque Axe IGN

Pour Cxx, la couche `BDTOPO_V3:commune` fournit les noms officiels, les codes INSEE et le contour de la commune choisie. Les tronçons de route sont filtrés sur les codes INSEE des côtés gauche et droit. Le script compare le numéro communal, ou une référence explicite dans le nom BAN, le nom collaboratif ou l’alias du côté correspondant. Une voie sans référence communale explicite ne peut pas être retrouvée par son numéro.

Une recherche avec PR exige un repère de la même référence dans le contour communal, à 15 m au plus de la géométrie retenue. Un PR entier peut être affiché sans section de repérage. Pour un déport ou une plage, le script utilise les sections IGN, vérifie les bornes, les sommets et les positions intermédiaires tous les 20 m au plus. Ces tolérances servent au rapprochement de deux couches. Les données Cxx sont peu nombreuses et leur fiabilité varie selon la commune.

Pour Dxx, le mode route entière utilise `BDTOPO_V3:troncon_de_route`, le numéro de route et les codes commune des deux côtés pour limiter la recherche au département. Une route en limite de deux départements peut figurer dans chacun.

Pour Axx, Nxx et Interco / métro, le mode route entière utilise `BDTOPO_V3:route_numerotee_ou_nommee`. Le script conserve toutes les parties de la géométrie officielle. Les Axx et Nxx peuvent traverser plusieurs départements ou gestionnaires. Les axes intercommunaux sont filtrés sur le gestionnaire choisi. Si la référence des PR diffère de la référence de la route, le script recherche aussi les identifiants de routes nommées explicitement rattachés aux sections de ce gestionnaire.

Le mode entre PR utilise `BDTOPO_V3:section_de_points_de_repere` et `BDTOPO_V3:point_de_repere`. Les positions sont calculées sur la géométrie IGN de la section. Le tracé officiel est dessiné en trait plein. Les traits discontinus sont des liaisons indicatives construites localement entre les extrémités de deux sections dont l’ordre est établi. En mode route entière, la continuité est contrôlée à partir des extrémités des tronçons IGN. Les liaisons indicatives servent uniquement à l’affichage.

Le résultat du tracé indique les dates de modification disponibles pour les objets routiers consultés sur l’axe. Si le service fournit plusieurs dates, le panneau affiche la première et la dernière. Si aucune date exploitable n’est disponible, il le signale.

## Traitements locaux

Les coordonnées sont demandées en `CRS:84` et conservées en longitude / latitude. Le numéro brut, l’abscisse, le type de repère, la section, le côté, le gestionnaire et l’identifiant IGN sont conservés. Les attributs sont adaptés au moteur sans réécriture de la source.

Les positions intermédiaires sont calculées à partir des références disponibles et des segments WME chargés. Les bornes de début et de fin et les discontinuités connues sont prises en compte. Les résultats calculés ou projetés sont des aides à l’édition, distinctes des coordonnées officielles.

La distinction A/N/D/autres axes sert à l’interface ; elle ne remplace pas le statut administratif officiel de la voie. Les listes d’axes et de gestionnaires sont dérivées localement des réponses IGN.

## A40 — correction de l’auteur

Dans l’Ain, les PR 119 et 123 servent à estimer les positions 120–122 et les PR intermédiaires concernés sur chaque chaussée WME. Les références sont lues directement sur le service IGN.

Le calque, la localisation et les notes utilisent la position corrigée ; les coordonnées IGN restent inchangées dans les données et consultables dans le détail. Aucun second marqueur IGN n’est affiché à côté de la correction. Le symbole ≈ et la mention « correction de l’auteur » identifient l’estimation. Le script refuse un calcul si le parcours est incomplet ou ambigu.

Cette méthode ne constitue ni une correction officielle de BD TOPO ni une mesure topographique de chaque borne.

## Destinations des autoroutes

Le référentiel local facilite la distinction des côtés. Les surcharges personnelles sont conservées dans les réglages du gestionnaire de userscripts. Ces libellés ne modifient pas les coordonnées IGN.
