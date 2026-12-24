# La machine à mascottes

Un commerçant choisit son métier, écrit son nom et sa phrase, et repart avec l'image de sa mascotte 3D.
Tout se fabrique dans le navigateur : rien n'est envoyé.

- Site : https://ma-mascotte.github.io/
- Une mascotte se partage par son lien, après le `#` : `#m=plante&n=CHEZ+ROSE&p=Des+fleurs+pour+ce+soir+?`
  - `m` : la forme (croissant, cocotte, tasse, peigne, vernis, plante, sac, maison, pneu, goutte, ampoule, peinture, brique, burger, pizza, cupcake, sonnette, lunettes, photo, voiture, haltere, colis, crayon, tampon)
  - `n` : le nom sur la plaque, `p` : la phrase, `c` : la couleur (hexadécimal), `a` : la pose (salue, fete, cote, hanches)

Les fichiers de ce dépôt sont fabriqués par `node code/machine.cjs site <dossier>` (kit format-v3). Ne pas les modifier à la main.
