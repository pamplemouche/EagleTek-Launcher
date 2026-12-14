# EagleTek Launcher

Launcher web pour jouer à **Minecraft Java Edition dans le navigateur** via les
clients Eaglercraft et leurs ports communautaires.

## Ce que fait le launcher

- **Catalogue complet des lignées connues** : Classic (officiel), Indev,
  Alpha 1.2.6, Beta 1.3, Beta 1.7.3, 1.5.2, 1.6.4, **1.8.8 (JS + WASM-GC)**,
  1.9.4, **1.12.2 (JS + WASM-GC)**, 1.13.2, 1.14, ports 1.20.x,
  **26.1.2 (q13x), 26.2 « zeus », 26.3 et 26.4 « Deep Freeze »** (les versions modernes proposées sur
  le site EagleCraft/Eaglercraft), plus le build maison Webcraft 26.3.
- **Import de client `.html` mono-fichier** : stocké dans IndexedDB, relançable
  hors-ligne, sans ré-upload.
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
