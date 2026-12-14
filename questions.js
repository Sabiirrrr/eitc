const DOMAINS=[
{n:"Design UX/UI",ic:"🎨",qs:[
{t:"Quelle est la différence entre UX et UI ?",o:[["L'UX concerne le ressenti et le parcours de l'utilisateur",1],["L'UI concerne l'apparence visuelle des écrans",1],["L'UX désigne le choix des couleurs et des polices",0],["L'UI désigne le serveur qui héberge l'application",0]]},
{t:"Quelles actions font partie du workflow d'un designer UX/UI ?",o:[["Comprendre le besoin des utilisateurs",1],["Créer un prototype cliquable",1],["Tester avec de vrais utilisateurs",1],["Configurer un pare-feu réseau",0]]},
{t:"Lors d'un test, 4 étudiants sur 5 ne trouvent pas le bouton « Inscription ». Que faire ?",o:[["Observer où ils cherchent pour comprendre la cause",1],["Revoir la visibilité ou l'emplacement du bouton, puis retester",1],["Leur demander de mieux regarder la prochaine fois",0],["Garder le design : c'est un simple détail",0]]}]},
{n:"Développement Web",ic:"🌐",qs:[
{t:"Quels langages construisent le front-end d'une page web ?",o:[["HTML",1],["CSS",1],["JavaScript",1],["SQL",0]]},
{t:"Que fait le back-end d'une application web ?",o:[["Traite la logique métier et accède aux données",1],["Gère l'authentification des utilisateurs",1],["Dessine les animations CSS dans le navigateur",0],["Choisit la couleur des boutons",0]]},
{t:"Sur le portail, la page s'affiche mais les notes de l'étudiant n'apparaissent pas. Où chercher en priorité ?",o:[["La requête du front vers l'API (onglet réseau, console)",1],["La réponse de l'API et les logs du serveur",1],["Le câble réseau de l'école",0],["Le thème de couleurs de la page",0]]}]},
{n:"Bases de données",ic:"🗄️",qs:[
{t:"Lesquels sont des systèmes de gestion de bases de données ?",o:[["PostgreSQL",1],["MySQL",1],["MongoDB",1],["Figma",0]]},
{t:"À propos de SQL, quelles affirmations sont vraies ?",o:[["C'est un langage pour interroger une base relationnelle",1],["Il manipule des tables, lignes et colonnes",1],["C'est un framework d'animation",0],["C'est un protocole Wi-Fi",0]]},
{t:"Quelles affirmations sont vraies ?",o:[["Un index accélère les recherches sur une colonne",1],["La normalisation réduit la redondance des données",1],["Une clé étrangère référence la clé primaire d'une autre table",1],["Un index réduit toujours le coût des écritures",0]]}]},
{n:"Développement Mobile",ic:"📱",qs:[
{t:"Quels sont les deux grands systèmes d'exploitation mobiles ?",o:[["Android",1],["iOS",1],["Ubuntu Server",0],["macOS",0]]},
{t:"Lesquels sont des frameworks multiplateformes ?",o:[["Flutter",1],["React Native",1],["Android Studio",0],["Xcode",0]]},
{t:"Quels sont les avantages d'une application native ?",o:[["Accès complet et performant aux capteurs et API du système",1],["Meilleure intégration à l'interface de chaque système",1],["Un seul code pour iOS et Android",0],["Aucun besoin de passer par un store",0]]}]},
{n:"Cybersécurité",ic:"🛡️",qs:[
{t:"Quelles pratiques protègent un compte ?",o:[["Un mot de passe long et unique",1],["L'authentification à deux facteurs",1],["Réutiliser le même mot de passe partout",0],["Partager son code avec un ami",0]]},
{t:"Quels signes trahissent un email de phishing ?",o:[["Un ton d'urgence ou de menace",1],["Une adresse d'expéditeur étrange",1],["Un lien vers un domaine suspect",1],["Un message du service habituel, sans aucun lien",0]]},
{t:"Comment se défendre contre une injection SQL ?",o:[["Utiliser des requêtes préparées (paramétrées)",1],["Valider et filtrer les entrées utilisateur",1],["Concaténer directement l'entrée dans la requête",0],["Désactiver HTTPS",0]]}]},
{n:"Réseaux et Systèmes",ic:"🔌",qs:[
{t:"Lesquels sont des équipements réseau ?",o:[["Routeur",1],["Switch",1],["Point d'accès Wi-Fi",1],["Clavier",0]]},
{t:"À propos de DNS et DHCP, quelles affirmations sont vraies ?",o:[["Le DNS traduit un nom de domaine en adresse IP",1],["Le DHCP attribue automatiquement des adresses IP",1],["Le DNS attribue les adresses IP aux appareils",0],["Le DHCP traduit les noms de domaine",0]]},
{t:"Quelles affirmations sont vraies ?",o:[["HTTPS chiffre les échanges grâce à TLS",1],["SSH permet d'administrer un serveur à distance de façon sécurisée",1],["Une adresse IPv4 est codée sur 128 bits",0],["Le pare-feu attribue les noms de domaine",0]]}]},
{n:"Cloud Computing",ic:"☁️",qs:[
{t:"Lesquels sont des fournisseurs de cloud ?",o:[["AWS",1],["Google Cloud",1],["Microsoft Azure",1],["Linux",0]]},
{t:"À propos de IaaS, PaaS et SaaS, quelles affirmations sont vraies ?",o:[["SaaS : on utilise une application toute prête (ex. Gmail)",1],["IaaS : on loue de l'infrastructure (serveurs, réseau)",1],["PaaS : on loue uniquement des câbles",0],["SaaS : on gère soi-même les serveurs physiques",0]]},
{t:"Quels sont les avantages de l'élasticité du cloud ?",o:[["Ajuster les ressources selon la charge",1],["Payer à l'usage",1],["Le cloud ne tombe jamais en panne",0],["Le client n'a aucune responsabilité de sécurité",0]]}]},
{n:"DevOps",ic:"♾️",qs:[
{t:"Que cherche le DevOps ?",o:[["Rapprocher développement et exploitation",1],["Livrer plus vite et de façon plus fiable",1],["Supprimer l'équipe de développement",0],["Remplacer le cloud",0]]},
{t:"Lesquels sont des outils DevOps ?",o:[["Docker",1],["GitHub Actions",1],["Kubernetes",1],["Photoshop",0]]},
{t:"Quelles affirmations sont vraies ?",o:[["La CI intègre et teste automatiquement le code à chaque push",1],["La CD livre ou déploie automatiquement après validation",1],["Docker empaquette l'application avec ses dépendances",1],["Kubernetes sert à écrire le code de l'application",0]]}]},
{n:"Systèmes embarqués et IoT",ic:"📡",qs:[
{t:"Lesquels sont des objets connectés (IoT) ?",o:[["Un capteur de température connecté",1],["Une montre connectée",1],["Un câble HDMI",0],["Une clé USB",0]]},
{t:"Lesquels sont liés à l'IoT ?",o:[["Arduino",1],["ESP32",1],["MQTT",1],["Excel",0]]},
{t:"Pourquoi MQTT est-il adapté à l'IoT ?",o:[["Il est léger et consomme peu de bande passante",1],["Il repose sur un modèle publication/abonnement via un broker",1],["Il exige une connexion filaire",0],["Il sert à stocker des vidéos HD",0]]}]},
{n:"Data Engineering",ic:"🏗️",qs:[
{t:"Que fait un Data Engineer ?",o:[["Construit les pipelines de données",1],["Prépare et stocke des données fiables",1],["Dessine les écrans de l'application",0],["Installe les câbles du réseau",0]]},
{t:"À propos de ETL et ELT, quelles affirmations sont vraies ?",o:[["ETL : on extrait, transforme, puis charge",1],["ELT : on charge d'abord, puis on transforme dans l'entrepôt",1],["ETL : on charge avant d'extraire",0],["Les deux servent à dessiner des dashboards",0]]},
{t:"Quelles affirmations sont vraies ?",o:[["Le batch traite les données par lots périodiques",1],["Le streaming traite les données en continu",1],["Un entrepôt stocke des données structurées prêtes pour l'analyse",1],["Un data lake exige un schéma strict avant toute ingestion",0]]}]},
{n:"Data Analytics",ic:"📊",qs:[
{t:"Que fait un Data Analyst ?",o:[["Analyse les données pour aider à décider",1],["Crée des tableaux de bord",1],["Construit les routeurs du réseau",0],["Développe des jeux vidéo",0]]},
{t:"Lesquels sont des outils d'analyse ou de BI ?",o:[["Metabase",1],["Looker",1],["Google Sheets",1],["Arduino",0]]},
{t:"Quelles affirmations sont vraies ?",o:[["Une courbe montre bien l'évolution dans le temps",1],["Un KPI doit être relié à un objectif ou une décision",1],["Une moyenne seule peut masquer des valeurs extrêmes",1],["Un diagramme circulaire convient pour comparer des dizaines de catégories",0]]}]},
{n:"Data Science",ic:"🔬",qs:[
{t:"Que fait la Data Science ?",o:[["Extraire des connaissances et des prédictions des données",1],["Utiliser statistiques et programmation",1],["Réparer des ordinateurs",0],["Dessiner des maquettes d'écrans",0]]},
{t:"Lesquels sont des outils de Data Science ?",o:[["Python",1],["scikit-learn",1],["Jupyter",1],["Wireshark",0]]},
{t:"À propos du surapprentissage (overfitting), quelles affirmations sont vraies ?",o:[["Le modèle est excellent à l'entraînement mais mauvais sur de nouvelles données",1],["On le détecte avec un jeu de test séparé",1],["Davantage de données variées peut aider",1],["On le règle en entraînant sur les données de test",0]]}]},
{n:"Intelligence Artificielle",ic:"🤖",qs:[
{t:"Quelles affirmations sont vraies ?",o:[["Le machine learning est un sous-domaine de l'IA",1],["Le deep learning utilise des réseaux de neurones",1],["L'IA est un sous-domaine du deep learning",0],["Le machine learning n'utilise jamais de données",0]]},
{t:"Lesquels sont des outils de l'IA ?",o:[["PyTorch",1],["Hugging Face",1],["LangChain",1],["Arduino",0]]},
{t:"Quelles sont des limites des IA génératives ?",o:[["Elles peuvent produire des réponses fausses mais convaincantes",1],["Elles peuvent reproduire les biais de leurs données",1],["Elles vérifient toujours leurs sources",0],["Elles comprennent le monde avec une conscience humaine",0]]}]}
];
module.exports=DOMAINS;
