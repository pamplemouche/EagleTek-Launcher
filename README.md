# EagleTek Launcher

Launcher web pour jouer à **Minecraft Java Edition dans le navigateur** via les
clients Eaglercraft et leurs ports communautaires.

## Ce que fait le launcher

- **Catalogue de 46 entrées, façon eaglercraft.com mais en plus large** :
  Pre-Classic, Classic (officiel), Indev, Alpha 1.0/1.2.6,
  Beta 1.0.2 → 1.9, 1.0 → 1.7.10, **1.8.8 (JS + WASM-GC)**, 1.9.4,
  **1.12.2 (JS + WASM-GC)**, 1.13.2 → 1.21.11, **26.1.2, 26.2 « zeus »,
  26.3, 26.4 « Deep Freeze »**, Bedrock, Webcraft maison, et les clients
  Resent, Tuff, EaglerForge, Shadow + modpacks. Statut réel sur chaque carte.
- **Détection automatique du runtime** comme chez eux : WASM-GC + JSPI +
  WebGL2 + SharedArrayBuffer testés au chargement, runtime rapide choisi
  tout seul quand le navigateur le supporte.
- **Ping serveur MOTD réel** : requête `Accept: MOTD` en WebSocket,
  affichage du MOTD et des joueurs en ligne.
- **Code de monde partagé** : saisie du code, copie et lancement du client.
- **Zéro installation** : chaque version a une instance publique par défaut,
  un clic sur Jouer l'ouvre. EagleTek n'héberge toujours aucun fichier du jeu.
- **Système de sauvegarde** : points de restauration automatiques (8 gardés),
  sauvegarde manuelle, export complet en un fichier JSON (profil, serveurs,
  favoris, URLs et clients importés) et restauration sur un autre appareil.
- **Import de client `.html` mono-fichier** (optionnel, pour le hors-ligne) :
  stocké dans IndexedDB, relançable sans ré-upload.
- **URL personnalisée par version** : pointe vers ta propre instance.
- **Clients personnalisés**, favoris, historique « Reprendre », recherche et filtres.
- **Serveurs `wss://`** : ajout, test de connexion en direct, copie d'adresse.
- **Profil local** : pseudo + skin PNG avec aperçu. Aucun mot de passe demandé.
- **Lancement plein écran** ou nouvel onglet, export/import de configuration.
- **PWA installable**, interface pensée mobile (boutons, pas de drag-and-drop).

## Ce que le launcher ne fait pas

Il **n'héberge aucun fichier du jeu** et ne contient aucun asset Mojang.
Eaglercraft est un port communautaire non officiel, régulièrement visé par des
demandes de retrait : héberger les clients dans ce dépôt le ferait supprimer.
Tu importes donc le client que tu possèdes déjà, ou tu colles l'URL de ton
instance. Seule exception : Minecraft Classic, hébergé gratuitement par Mojang,
se lance directement.

« Toutes les versions » de Minecraft Java n'existent pas dans le navigateur :
les lignées réelles et stables sont **1.5.2, 1.8.8 et 1.12.2**, entourées de
ports communautaires plus anciens (Indev → Beta), expérimentaux (1.13/1.14/1.20)
et modernes (**26.1.2, 26.2, 26.3, 26.4** sur le site EagleCraft/Eaglercraft — la
26.2 existe en build offline d'environ 58 Mo, la 26.3 seulement en navigateur).
Tous sont catalogués ici avec leur statut réel.

## Lancer en local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Déployer

Site 100 % statique : GitHub Pages (branche `main`, dossier racine), ou
n'importe quel hébergeur statique.

## Licence

Code du launcher : MIT. Projet non affilié à Mojang Studios ni Microsoft.
Minecraft est une marque de Mojang Synergies AB.
