# Rewmi — Ensemble, veillons

Rewmi est une application web locale, mobile-first, qui réunit trois usages :

- consulter des conseils de prévention et des exemples de signalements ;
- créer un signalement de danger, enregistré **en attente** sur l’ordinateur ;
- appeler directement la Police secours, les Sapeurs-pompiers ou le SAMU depuis un téléphone compatible.

L'interface propose le français, l'anglais, le wolof, le pulaar et le seereer, un bouton de lecture vocale (si le navigateur le permet), de gros boutons et des consignes simples. Les filtres suivent l'ordre région → département → commune/ville → quartier/village.

Les 14 régions et les 46 départements (dont Keur Massar) sont proposés dans des listes liées. La commune et le quartier/village restent des champs libres : Rewmi n'embarque pas de répertoire complet des communes et villages.

## Démarrer

Prérequis : Python 3.10+ pour le serveur, et un navigateur récent. Aucune dépendance externe n'est nécessaire pour utiliser l'application, enregistrer des signalements et joindre des médias.

```sh
cd ~/Rewmi
python3 server.py
```

Ouvrir [http://127.0.0.1:8766](http://127.0.0.1:8766). Le stockage SQLite est créé dans `data/rewmi.sqlite3`. Arrêter le serveur avec `Ctrl+C`.

Autre port :

```sh
python3 server.py --port 9000
```

Par défaut, le serveur écoute **uniquement sur cet ordinateur**. Ne le lancez pas sur `0.0.0.0` et ne l'exposez pas à Internet : cette version n'a ni comptes, ni rôles de modération, ni TLS, ni service de notifications.

### Enregistrement photo, audio et vidéo

Les signalements acceptent une photo (8 Mo max), un audio (8 Mo max) et une vidéo (24 Mo max). Chaque média peut être choisi sur l'appareil ou enregistré avec la caméra/le micro lorsque le navigateur et ses permissions le permettent. Les fichiers sont stockés dans la base SQLite locale sans chiffrement. N'incluez aucune personne identifiable sans son accord.

### Carte et localisation

La position n'est demandée qu'après le clic sur « Voir mon quartier » ou « Me localiser ». Le navigateur doit autoriser la géolocalisation. Rewmi ne stocke pas les coordonnées; pour afficher la carte intégrée, le navigateur les transmet à OpenStreetMap, qui reçoit aussi l'adresse IP et la requête de carte. Il faut une connexion Internet pour charger la carte. La sélection manuelle de la localité fonctionne sans GPS.

### Assistance Copilot (facultative)

Copilot est une intégration facultative qui nécessite Python 3.11+, le SDK listé dans `requirements.txt`, une session Copilot authentifiée sur cet ordinateur et une connexion Internet. Pour l'installer :

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python3 server.py
```

Le signalement doit d'abord être enregistré. L'application n'envoie aucun contenu automatiquement : l'utilisateur doit cocher un accord pour partager le résumé, et un autre accord explicite pour partager les médias. Si l'installation ou l'authentification n'est pas disponible, le signalement reste enregistré et Copilot ne peut pas répondre. Une réponse de Copilot est une aide générale, pas une vérification du danger, un avis professionnel ou une alerte envoyée aux secours. Relisez toute proposition avant de l'utiliser.

Pour l'authentification Copilot SDK, utilisez une session GitHub/Copilot déjà connectée sur cet ordinateur ou fournissez un jeton GitHub accepté par votre organisation via la configuration sécurisée de la session Copilot. Ne placez pas de jeton dans `README.md`, dans le dépôt ou dans l'interface. Rewmi expose `/api/copilot/status` pour distinguer « SDK installé », « authentifié » et « non authentifié ».

## Limites importantes

- La page fonctionne en démonstration : les cartes de signalement sont fictives, identifiées comme telles et ne représentent pas des événements actuels.
- Un nouveau signalement est conservé dans SQLite avec le statut `pending`. Il n'apparaît pas dans le fil public et ne prévient ni la police, ni les pompiers, ni le SAMU. L'état et le nombre de demandes en attente sont locaux.
- La base SQLite locale, y compris les médias, n'est pas chiffrée : protégez votre session et cet ordinateur, et ne saisissez pas de données sensibles.
- Pour un danger immédiat, appelez les secours. Les numéros affichés (Police secours 17, Sapeurs-pompiers 18, SAMU 1515) sont des repères communément publiés ; confirmez leur disponibilité, leur couverture et leur libellé auprès des autorités sénégalaises avant toute diffusion publique.
- Le choix de langue, les campagnes et plusieurs commandes sont traduits à titre de prototype. Les formulations wolof, pulaar et seereer ne sont pas certifiées et doivent être revues par des locuteurs natifs, en particulier les consignes d'urgence et les textes lus à voix haute. Certaines synthèses vocales du navigateur peuvent lire ces langues avec une voix française.
- Pas de comptes, de notification push, de diffusion en temps réel ni de modération. La position est utilisée uniquement après clic et permission du navigateur; l'intégration OpenStreetMap implique un partage de coordonnées avec ce fournisseur. La caméra et le micro sont utilisés uniquement après action et permission de l'utilisateur pour créer un média local. L'interface ne permet pas de publier ni d'accuser un individu.
- Cette version locale n'est pas un service communautaire partagé entre plusieurs téléphones. Un déploiement réel exige un hébergement sécurisé, des comptes et droits d'accès, une équipe de modération et de réponse, une procédure de retrait, des règles de conservation, une évaluation juridique et des intégrations négociées avec les autorités. Faites auditer ces éléments avant lancement public.
- Évitez de saisir des noms, coordonnées, images ou données personnelles. N'utilisez pas Rewmi pour surveiller une personne ou accuser quelqu'un.

## Architecture

- `server.py` : API HTTP Python standard, validation, limites de requêtes, stockage SQLite et consentement Copilot.
- `copilot_assistant.py` : intégration optionnelle au SDK Copilot avec session sans outils.
- `territory_data.py` : régions et départements sénégalais pour les listes de localité.
- `index.html`, `styles.css`, `app.js` : interface accessible et adaptée aux petits écrans, captures média et assistant après enregistrement.
- `service-worker.js`, `manifest.webmanifest` : shell d'application installable, avec le fil et les signalements hors ligne désactivés.
- `test_server.py` : tests HTTP du mode démo, des signalements en attente et des protections d'origine.

## Recherche et références

Pistes institutionnelles à consulter avant un déploiement :

- Commission de Protection des Données Personnelles du Sénégal : [cdp.sn](https://cdp.sn/).
- Portail des Sapeurs-pompiers : [sapeurspompiers.gouv.sn](https://sapeurspompiers.gouv.sn/).
- Portail de l'administration sénégalaise : [servicepublic.gouv.sn](https://www.servicepublic.gouv.sn/).
- Loi sénégalaise n° 2008-12 du 25 janvier 2008 portant sur la protection des données à caractère personnel : vérifier le texte et les formalités applicables directement auprès de la CDP avant collecte ou hébergement de données.
- Organisation des [départements du Sénégal](https://fr.wikipedia.org/wiki/D%C3%A9partements_du_S%C3%A9n%C3%A9gal) et des [régions du Sénégal](https://fr.wikipedia.org/wiki/R%C3%A9gions_du_S%C3%A9n%C3%A9gal) : répertoire de base à faire confirmer auprès des autorités territoriales avant usage administratif.
- Données et attribution OpenStreetMap : [politique de droit d'auteur et licence ODbL](https://www.openstreetmap.org/copyright).

Les sites officiels n'étaient pas tous accessibles au moment de la préparation de cette version. Les références et numéros ci-dessus sont des pistes à faire valider, et non une confirmation de couverture de service ou un avis juridique.

## Tests

```sh
python3 -m unittest -v
```
