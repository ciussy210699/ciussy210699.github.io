# Giuseppe Olivotti
Portfolio fotografico statico, con copie firmate delle fotografie.

## Pubblicazione
Carica i file e la cartella assets nella radice di ciussy210699.github.io. In Settings > Pages scegli Deploy from a branch, main e / (root); salva.

## Gestione
Apri /admin.html sul sito pubblicato. Crea un fine-grained personal access token su GitHub con scadenza e accesso esclusivo al repository, permesso Contents: Read and write. Inseriscilo solo nella pagina di gestione (non nel codice, nelle chat o nel repository). Il token non viene memorizzato. La gestione usa l'API di GitHub direttamente dal browser. I nuovi scatti sono convertiti in WebP, massimo 2048 px sul lato lungo, e firmati prima di essere caricati. Nascondere una fotografia la rimuove dalla galleria, ma non elimina un file già pubblico o la sua cronologia.
