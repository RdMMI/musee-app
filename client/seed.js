import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDCyCFAf3YlL0d1WpiMruSZpT90raY7K6E",
  authDomain: "artdex-musee.firebaseapp.com",
  projectId: "artdex-musee",
  storageBucket: "artdex-musee.firebasestorage.app",
  messagingSenderId: "635728781410",
  appId: "1:635728781410:web:e707367f54b889ed36713b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const artworks = [
  {
    id: "raboteurs-parquet",
    title: "Les Raboteurs de parquet",
    artist: "Gustave Caillebotte",
    year: "1875",
    description:
      "Approchez-vous et observez bien l'angle de ce tableau : on a presque l'impression d'être debout dans la pièce avec eux, non ? Ce n'est pas un hasard. Pour nous plonger directement dans la scène, l'artiste a choisi un cadrage radical en vue plongeante, allant même jusqu'à déformer légèrement la perspective pour nous forcer à fixer le sol. Ici, oubliez les dieux ou les nymphes qui remplissaient les musées à l'époque : Caillebotte a décidé de peindre la réalité brute. Il nous montre des ouvriers torse nu, à genoux et en sueur, en plein effort. Il n'a rien camouflé : on retrouve la poussière, les copeaux de bois qui volent et, si vous jetez un œil tout à droite, vous repérerez même leur petit remontant. Pas d'eau à l'horizon, mais une bouteille de vin rouge bon marché. Bref, la vraie vie !",
    anecdote:
      "Le plus savoureux dans cette histoire, c'est le lieu de la scène : on est tout simplement chez l'artiste ! Caillebotte était un homme très fortuné qui habitait rue de Miromesnil. Il a fait venir ces ouvriers pour refaire le parquet de son salon, et il les a peints sur le vif pendant qu'ils travaillaient. Mais lorsqu'il présente son œuvre au prestigieux Salon de Paris en 1875, c'est la douche froide : le jury la rejette avec dégoût, la trouvant « vulgaire ». Montrer des travailleurs en plein effort choquait terriblement la bourgeoisie de l'époque. Quelle revanche aujourd'hui : ce tableau boudé est devenu l'un des plus grands trésors du musée d'Orsay. Comme quoi, la sueur vaut bien l'or !",
    hint: "J'ai acheté cet appartement pas cher, mais j'ai plein de travaux à faire.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTckOGyINUU4k1Mt0uhDlLIwT1gWa_ZB3Yf9jmueEXLjA&s=10"
  },
  {
    id: "coquelicots",
    title: "Les Coquelicots",
    artist: "Claude Monet",
    year: "1873",
    description:
      "Prenez une seconde pour regarder ce tableau : au premier coup d'œil, on dirait juste une balade d'été toute simple dans un champ, pas vrai ? Pas de grande scène dramatique ni de héros historiques ici, juste la douceur d'un après-midi au soleil. Pourtant, si vous vous approchez un peu, vous allez voir que Monet nous joue un super tour de magie visuelle. Il n'a même pas pris la peine de dessiner de vrais contours. À la place, il coupe le paysage en deux grandes zones de couleurs : un rouge vibrant à gauche et un vert bleuté à droite. Regardez les coquelicots tout devant : ce sont carrément de grosses taches de peinture posées à la va-vite, bien plus grandes que dans la réalité, juste pour que votre œil ressente tout de suite l'éclat des fleurs et l'envie de descendre la pente. Au premier plan, la femme à l'ombrelle et le petit garçon sont très probablement Camille, l'épouse du peintre, et leur fils Jean, alors âgé de six ans. Et si vous levez les yeux tout en haut de la colline, vous verrez un deuxième duo mère-enfant qui leur ressemble étrangement : certains s'amusent même à y voir les mêmes personnes, comme si Monet avait capturé deux instants de leur descente sur une seule toile.",
    anecdote:
      "Ce décor a l'air d'une campagne sauvage et préservée, mais c'est un petit trompe-l'œil : Monet a peint cette scène près d'Argenteuil, où il habitait, et la jolie colline fleurie que descendent les promeneurs était en réalité un simple remblai laissé par des travaux urbains ! S'il a pu peindre tout ça directement dehors, sous les nuages qui passaient, c'est grâce à une invention toute neuve pour l'époque : la peinture en tube d'étain, qui permettait enfin aux artistes de sortir de leur atelier. En 1874, Monet présente ce tableau lors de la toute première exposition impressionniste, organisée dans l'atelier du photographe Nadar. À l'époque, cette manière rapide de peindre par petites touches faisait rire les critiques — le mot « impressionnisme » est d'ailleurs né d'une moquerie lors de cette même exposition. Aujourd'hui, cette promenade ensoleillée est devenue l'une des toiles les plus célèbres et aimées du musée d'Orsay.",
    hint: "Fleurs rouges",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_ZhQwsWXUL7UpTRbHce0ilMfB2W79EOPOaJtEUL__ew&s=10"
  },
  {
    id: "cathedrale-rouen",
    title: "La Cathédrale de Rouen (série)",
    artist: "Claude Monet",
    year: "1892 – 1894",
    description:
      "Si vous regardez ces tableaux côte à côte, vous allez vous demander pourquoi Monet a peint exactement le même bâtiment des dizaines de fois. Eh bien, c'est tout le génie du projet : ici, la vraie star, ce n'est pas la cathédrale, c'est la lumière ! Le monument est cadré tellement serré qu'on ne voit presque ni le ciel, ni le sol. La pierre devient une sorte d'écran géant sur lequel la météo et l'heure de la journée viennent projeter leurs couleurs. Au fil des toiles, cette immense façade gothique se transforme complètement : elle passe d'un gris-bleu glacial dans le brouillard du matin à un ocre brûlant et doré en plein soleil, avant de virer au rose et au violet au coucher du jour. Si vous vous approchez, vous verrez que la peinture est posée en couches très épaisses, presque croûteuses, qui donnent l'impression de pouvoir toucher la pierre rugueuse. Monet a réussi à prouver qu'un bâtiment figé depuis des siècles change en réalité de visage toutes les dix minutes.",
    anecdote:
      "Pour réaliser cette série d'une trentaine de toiles, Monet s'est lancé dans un vrai marathon de fou. Il a loué une chambre juste en face de la cathédrale, au-dessus d'une boutique de lingerie, et y a installé une dizaine de chevalets alignés devant la fenêtre ! Dès que le soleil bougeait un peu ou qu'un nuage passait, il lâchait une toile pour passer à la suivante, parfois toutes les quinze minutes. Cette obsession l'a tellement épuisé qu'il en faisait littéralement des cauchemars. Dans une lettre à sa femme Alice, il raconte même qu'il rêvait la nuit que la cathédrale lui tombait dessus et qu'elle lui apparaissait tantôt toute bleue, tantôt rose, tantôt jaune ! Mais sa persévérance a payé : lorsqu'il expose vingt de ces cathédrales à Paris en 1895, c'est un triomphe absolu. Aujourd'hui, le musée d'Orsay en conserve cinq, qui permettent de suivre la course du soleil en un seul coup d'œil.",
    hint: "J'ai été peint 30 fois, parfois en même temps",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/39/Claude_Monet_-_Rouen_Cathedral_-_The_Portal_%28Sunlight%29.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "origine-monde",
    title: "L'Origine du monde",
    artist: "Gustave Courbet",
    year: "1866",
    description:
      "Difficile de passer devant ce tableau sans s'arrêter net, n'est-ce pas ? C'est sans doute l'une des toiles les plus célèbres — et les plus provocantes — de toute l'histoire de l'art. Ici, Courbet ne prend aucun détour : il cadre en très gros plan le bas-ventre et le sexe d'une femme nue allongée sur des draps blancs. Pas de visage, pas de bras, pas de décor superflu : juste le corps, point final. Pour comprendre le choc que ça a représenté en 1866, il faut imaginer les nus de l'époque. On acceptait de montrer des femmes nues, mais uniquement si elles étaient déguisées en déesses grecques, avec une peau lisse comme du marbre et aucun poil qui dépasse. Courbet, lui, balance tout ça par la fenêtre. Il peint la réalité brute, sans filtre, avec une lumière douce et une maîtrise technique bluffante. Un cadrage tellement direct et moderne qu'on dirait presque une photo prise sur le vif.",
    anecdote:
      "Ce tableau a eu une vie digne d'un roman d'espionnage, puisqu'il est resté caché du grand public pendant plus d'un siècle ! Il a été commandé en secret par Khalil-Bey, un riche diplomate turco-égyptien vivant à Paris et grand collectionneur d'art érotique. Chez lui, la toile était dissimulée derrière un rideau vert dans son cabinet de toilette, et il ne la dévoilait qu'à ses invités privilégiés, en fin de soirée. Après sa ruine, le tableau disparaît dans des collections privées jusqu'en 1955, où il est racheté par le célèbre psychanalyste français Jacques Lacan. Pour ne pas choquer ses visiteurs dans sa maison de campagne, Lacan fait fabriquer un cadre à double fond : un panneau coulissant recouvert d'un tableau abstrait cachait l'œuvre ! Il suffisait de faire glisser le panneau pour la révéler. L'œuvre n'a finalement fait son entrée officielle au musée d'Orsay qu'en 1995, où elle continue d'ailleurs de faire parler d'elle — elle a même valu un célèbre procès à Facebook pour censure il y a quelques années. Et quant à l'identité du modèle, restée un mystère pendant 150 ans, un historien a fini par la percer en 2018 : il s'agirait de Constance Quéniaux, une ancienne danseuse de l'Opéra de Paris.",
    hint: "Attendez les cours de SVT avant de le voir !",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Origin-of-the-World.jpg/960px-Origin-of-the-World.jpg?utm_source=fr.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
  },
  {
    id: "enterrement-ornans",
    title: "Un enterrement à Ornans",
    artist: "Gustave Courbet",
    year: "1849 – 1850",
    description:
      "La première chose qui frappe devant ce tableau, c'est sa taille gigantesque : plus de 3 mètres de haut sur près de 7 mètres de large ! À l'époque, ce format XXL était strictement réservé aux grandes batailles, aux rois ou aux scènes religieuses épiques. Mais regardez ce que Courbet a osé peindre à la place : un simple enterrement de village, dans sa ville natale d'Ornans, en Franche-Comté. Tout le monde est représenté grandeur nature, aligné devant nous sous un ciel gris : le curé, les enfants de chœur, les notables du coin, les femmes en deuil qui pleurent… et même un chien qui passe au premier plan, l'air un peu perdu. Regardez tout en bas, au centre : la fosse fraîchement creusée coupe le bord du tableau, avec un crâne posé juste à côté. On a presque l'impression d'être debout au bord du trou avec les habitants. Pas d'anges dans le ciel, pas de lumière divine, pas de drame héroïque : juste la réalité toute simple et un peu froide de la mort à la campagne.",
    anecdote:
      "Pour réaliser cette fresque géante, Courbet a fait poser de vrais habitants de son village — près d'une cinquantaine de personnes au total ! Il y a glissé son propre père, sa mère, ses trois sœurs en train de pleurer sur la droite, le maire, le fossoyeur et même des amis d'enfance. Le plus fou, c'est qu'il a peint cette toile de presque 7 mètres dans un petit grenier d'Ornans tellement étroit qu'il ne pouvait même pas prendre de recul pour voir son tableau en entier ! Lorsqu'il l'expose au Salon de Paris en 1850, c'est un scandale monumental. Les critiques trouvent les visages laids, vulgaires, presque caricaturaux, et ne supportent pas qu'on accorde autant de place à des gens ordinaires. Courbet, jamais avare en provocation, répondra plus tard que ce tableau était en fait « l'enterrement du romantisme ». Sans le savoir, il venait de lancer un nouveau mouvement majeur : le réalisme. Aujourd'hui, cette toile est l'une des pièces maîtresses les plus impressionnantes du musée d'Orsay.",
    hint: "Grand tableau pour accueillir beaucoup de monde",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2TJX762E3wLB7emdmwCrLf7NIMJeSbGjuaeTbT70MoA&s=10"
  },
  {
    id: "atelier-peintre",
    title: "L'Atelier du peintre",
    artist: "Gustave Courbet",
    year: "1855",
    description:
      "Préparez-vous à un autre format géant de près de 6 mètres de large ! Avec ce tableau, Courbet nous ouvre les portes de son atelier, mais ne vous y trompez pas : ce n'est pas une simple photo de groupe, c'est toute sa vie et sa vision de la société qu'il met en scène en une seule toile. Tout est découpé en trois zones très claires. Au centre, la star, c'est Courbet lui-même, pinceau à la main, en train de peindre un paysage de sa région natale. Juste derrière lui, une femme nue représente la Vérité (qui le guide dans son art), tandis qu'un petit garçon et un chat blanc jouent à ses pieds, symboles de l'innocence. À gauche, il a rassemblé « le monde de la vie banale » et de la misère : un braconnier avec ses chiens, un prêtre, un marchand, une pauvre femme qui allaite… bref, la société qu'il observe. Et à droite, ce sont ses potes, ses soutiens et les intellectuels de l'époque ! Si vous cherchez tout au bord droit, plongé dans un livre, vous reconnaîtrez même le célèbre poète Charles Baudelaire.",
    anecdote:
      "Ce tableau est à l'origine d'un des plus beaux coups de gueule de l'histoire de l'art ! Courbet a peint cette immense toile en un temps record — à peine quelques semaines — spécialement pour l'Exposition universelle de 1855 à Paris. Mais le jury officiel, encore traumatisé par ses provocations, refuse son chef-d'œuvre. Est-ce que Courbet s'est laissé faire ? Pas du tout ! Furieux, il a loué un terrain juste en face de l'exposition officielle, fait construire son propre baraquement en bois à ses frais et y a accroché une grande pancarte : « Le Réalisme ». Il venait tout simplement d'inventer la toute première exposition indépendante de l'histoire, avec entrée payante à 1 franc. Et petit détail amusant si vous observez bien le mur derrière Baudelaire : à l'origine, Courbet y avait peint Jeanne Duval, la compagne du poète. Quand le couple s'est séparé, Baudelaire lui a demandé de l'effacer… Courbet a recouvert son visage de peinture, mais avec le temps, la couche s'est affinée et sa silhouette fantomatique réapparaît légèrement aujourd'hui !",
    hint: "Peint un peintre qui peint.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Courbet_LAtelier_du_peintre.jpg/1280px-Courbet_LAtelier_du_peintre.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
  },
  {
    id: "des-glaneuses",
    title: "Des glaneuses",
    artist: "Jean-François Millet",
    year: "1857",
    description:
      "Au premier coup d'œil, on dirait une scène de campagne toute calme, baignée d'une jolie lumière dorée de fin d'été. Mais regardez d'un peu plus près : ce tableau est en fait une vraie claque sociale. Au premier plan, trois femmes pauvres ont le dos cassé en deux pour ramasser un par un les rares épis de blé oubliés par terre. C'est ce qu'on appelait le « glanage », un droit réservé aux plus démunis une fois que la vraie récolte était terminée. Tout le génie de Millet, c'est le contraste qu'il crée dans l'image. Juste derrière ces trois femmes plongées dans l'ombre et la poussière, tout au fond dans la lumière, c'est l'abondance totale : d'immenses meules de foin, des charrettes pleines à craquer, des dizaines d'ouvriers et même un contremaître à cheval qui surveille le tout. Remarquez aussi la ligne d'horizon : elle passe juste au-dessus du dos des deux femmes les plus courbées, comme pour les plaquer visuellement au sol. Pourtant, malgré leurs mains abîmées et leurs vêtements rapiécés, Millet les peint avec une telle force et une telle dignité qu'elles ont presque l'allure de statues antiques.",
    anecdote:
      "Aujourd'hui, ce tableau nous paraît super paisible, presque attendrissant. Mais quand Millet l'a présenté au Salon de Paris en 1857, la bourgeoisie a littéralement paniqué ! On était juste après les révolutions de 1848, et voir la pauvreté affichée en si grand, sans aucun filtre, a fait craindre une nouvelle révolte. Un critique de l'époque, complètement affolé, a même écrit que ces trois pauvres paysannes étaient « les trois Parques de la misère » et qu'il voyait déjà derrière elles « les piques des émeutes populaires » ! L'ironie de l'histoire, c'est la valeur de la toile : Millet, qui a vécu dans la galère financière presque toute sa vie, a dû la vendre à contrecœur pour 3 000 francs de l'époque. Une trentaine d'années plus tard, bien après sa mort, la richissime veuve Pommery (celle du célèbre champagne !) l'a rachetée pour la somme astronomique de 300 000 francs… avant de l'offrir à l'État français. C'est grâce à elle qu'on peut l'admirer aujourd'hui au musée d'Orsay.",
    hint: "La bourgeoisie de 1857 n'aime pas voir les paysans.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8g5no-OfwWPlVHg7--lgXELG6eKhxmOvbWjVRJirCqg&s=10"
  },
  {
    id: "angelus",
    title: "L'Angélus",
    artist: "Jean-François Millet",
    year: "1857 – 1859",
    description:
      "Chut… écoutez bien. Si vous regardez ce tableau quelques secondes, vous allez presque entendre les cloches sonner ! Nous sommes à la fin de la journée, dans un grand champ de pommes de terre. Un couple de paysans vient de tout lâcher : la fourche est plantée dans la terre, la brouette attend derrière, le panier est posé au sol. La femme joint les mains, l'homme retire sa casquette et baisse la tête. Pourquoi ? Regardez tout au fond, sur l'horizon à droite : on distingue le tout petit clocher d'une église. C'est l'heure de l'Angélus, la prière du soir. Ce qui rend cette scène si forte, c'est le jeu de lumière. Millet place ses personnages en plein contre-jour devant un ciel jaune et rosé magnifique. Résultat : leurs visages disparaissent dans l'ombre. On ne sait pas qui ils sont, et c'est voulu — ils deviennent des silhouettes presque monumentales, symboles du travail et du recueillement. Pas besoin d'être croyant pour ressentir le calme absolu et la fatigue douce qui se dégagent de cette fin de journée.",
    anecdote:
      "Ce tableau est devenu tellement populaire à la fin du XIXe siècle qu'on le retrouvait absolument partout : sur des calendriers, des assiettes, des boîtes à biscuits… Mais son plus grand fan était aussi le plus fou : le célèbre peintre Salvador Dalí ! Obsédé par L'Angélus depuis son enfance, Dalí était persuadé que cette scène cachait un drame terrible. Selon lui, les deux paysans ne priaient pas devant un panier de pommes de terre, mais devant… le petit cercueil de leur enfant mort ! Tout le monde le prenait pour un illuminé, jusqu'à ce qu'il insiste tellement que le musée du Louvre accepte, en 1963, de passer le tableau aux rayons X. Et là, stupéfaction totale : sous le panier de pommes de terre, la radiographie a bel et bien révélé une forme sombre et rectangulaire repeinte par Millet, qui ressemblait étrangement à un petit cercueil ! Même si les historiens pensent plutôt que Millet a simplement changé d'avis sur la composition de son tableau, cette découverte a rendu Dalí fou de joie et continue de donner des frissons aux visiteurs du musée d'Orsay.",
    hint: "L'heure de la prière ou un deuil pour Dalí.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYeKTNQiCBGo7zUPEi0puNIl_dB4BYKAeScLXuNzehtA&s=10"
  },
  {
    id: "olympia",
    title: "Olympia",
    artist: "Édouard Manet",
    year: "1863",
    description:
      "Oubliez les déesses timides qui baissent les yeux : ici, c'est elle qui vous regarde droit dans les yeux, avec un aplomb incroyable ! Allongée sur un lit défait, cette jeune femme nue ne cherche pas du tout à jouer les Vénus mythologiques. Manet nous met face à une femme bien réelle, une courtisane parisienne de son époque. Tous les indices sont là : le petit ruban noir autour du cou, l'orchidée dans les cheveux, les mules aux pieds, et même le prénom « Olympia », très courant dans le milieu de la prostitution au XIXe siècle. À côté d'elle, sa servante (qui s'appelait Laure) lui apporte un énorme bouquet de fleurs emballé dans du papier, envoyé par un client. Et regardez tout au bout du lit, à droite : un chat noir qui fait le gros dos, les yeux grands ouverts. C'est un clin d'œil malicieux de Manet aux tableaux anciens, où l'on peignait d'habitude un petit chien endormi pour symboliser la fidélité. Ici, pas de chien fidèle, juste un chat indépendant et provocateur ! Même sa façon de peindre casse les codes : une lumière crue, presque comme un flash photo, qui aplatit les volumes et tranche net avec les ombres douces de l'époque.",
    anecdote:
      "Quand Manet expose Olympia au Salon de Paris en 1865, c'est le plus gros scandale de sa carrière — une vraie émeute ! Ce qui a rendu le public fou de rage, ce n'est pas qu'elle soit nue (il y avait des dizaines de nus au Salon), c'est qu'elle assume complètement qui elle est et qu'elle fixe les spectateurs sans aucune gêne. Les critiques se sont déchaînés : on l'a traitée de « gorille femelle », on a dit que sa peau avait l'air sale ou cadavérique, et des foules venaient juste pour se moquer devant la toile. La colère était telle que les organisateurs ont dû placer deux gardiens en permanence devant le tableau pour empêcher les visiteurs furieux de le frapper à coups de canne et de parapluie ! Ils ont même fini par le décrocher pour le suspendre tout en haut d'un mur, près du plafond, hors de portée de la foule. Quelle ironie : ce tableau qu'on voulait détruire est aujourd'hui considéré comme l'un des actes de naissance de l'art moderne et l'une des grandes stars du musée d'Orsay.",
    hint: "Mon titre est une salle de spectacle de Paris.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Edouard_Manet_-_Olympia_-_Google_Art_Project_3.jpg/500px-Edouard_Manet_-_Olympia_-_Google_Art_Project_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=parser&utm_content=thumbnail"
  },
  {
    id: "nuit-etoilee",
    title: "La Nuit étoilée (sur le Rhône)",
    artist: "Vincent van Gogh",
    year: "1888",
    description:
      "Attention à ne pas la confondre avec sa célèbre « petite sœur » aux tourbillons géants qui se trouve à New York ! Celle-ci, c'est la première Nuit étoilée de Van Gogh, peinte quelques mois plus tôt au bord du Rhône, à Arles. Regardez l'ambiance : on a l'impression de sentir la fraîcheur d'une soirée d'automne dans le Sud. Le ciel est d'un bleu profond, parsemé d'étoiles qui brillent comme des petits éclats d'or — si vous levez les yeux, vous reconnaîtrez même la Grande Ourse en plein milieu. Mais le vrai spectacle se passe dans l'eau. À l'époque, Arles venait tout juste d'installer l'éclairage au gaz le long des quais. Van Gogh a été fasciné par ces lumières artificielles toutes neuves : il peint leurs longs reflets jaune-orangé qui dansent et vibrent sur le fleuve grâce à des coups de pinceau épais et nerveux. Et si vous baissez le regard tout en bas à droite, près des barques amarrées, vous repérerez un petit couple d'amoureux en train de se promener tranquillement dans la pénombre.",
    anecdote:
      "À l'époque, peindre une vraie scène de nuit dehors était un casse-tête presque impossible : il faisait trop noir pour distinguer les couleurs sur sa palette ! La légende raconte que Van Gogh aurait planté des bougies tout autour du bord de son chapeau de paille pour s'éclairer en peignant. En réalité, il s'est probablement installé juste sous l'un des fameux réverbères au gaz du quai pour profiter de sa lumière. Et petit secret d'astronome : Van Gogh a légèrement triché avec la réalité ! À l'endroit exact où il a posé son chevalet, il regardait vers le sud-ouest… alors que la Grande Ourse se trouve au nord. Il a tout simplement déplacé la constellation dans son ciel parce qu'il trouvait sa forme trop belle pour s'en passer. Bonne nouvelle pour lui : ce tableau fait partie des très rares œuvres qu'il a eu la chance de voir exposées de son vivant, au Salon des Indépendants de Paris en 1889. Aujourd'hui, c'est l'un des plus beaux joyaux du musée d'Orsay.",
    hint: "La Grande Ourse.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1FNZlGZsgnt46Xd47YIkT2TDrlxJXSykX-ERLDhSL1w&s=10"
  },
  {
    id: "gare-saint-lazare",
    title: "La Gare Saint-Lazare",
    artist: "Claude Monet",
    year: "1877",
    description:
      "Oubliez les champs de fleurs et les balades à la campagne : ici, Monet nous embarque en plein cœur du Paris moderne, dans le bruit, l'odeur du charbon et l'agitation d'une grande gare. Regardez bien la scène : on est sous l'immense verrière de fer et de verre de la gare Saint-Lazare, alors que les locomotives crachent d'épais nuages de vapeur. Ce qui est fascinant, c'est que les trains et les voyageurs ne sont finalement que des silhouettes sombres et floues. Les vraies stars du tableau, ce sont la fumée et la lumière ! Monet a passé son temps à observer comment le soleil traversait la verrière et venait colorer la vapeur en bleu, en rose, en violet ou en gris. Si vous regardez au fond, les immeubles haussmanniens du quartier disparaissent presque dans ce brouillard industriel. Il a réussi un pari fou : transformer un lieu bruyant, sale et ultra-moderne en un décor presque poétique.",
    anecdote:
      "Pour peindre cette série — car Monet a réalisé douze tableaux de cette gare en quelques mois —, le peintre n'a pas hésité à faire un énorme coup de bluff ! Selon son ami Renoir, Monet, qui n'avait pourtant pas un sou à l'époque, a enfilé son plus beau costume, des manchettes en dentelle et pris une canne à pommeau d'or pour aller voir le directeur de la gare. Il s'est présenté avec un aplomb royal : « Je suis le peintre Claude Monet ». Complètement impressionné par son allure de grand bourgeois, le directeur lui a donné carte blanche. Résultat ? On a retardé des départs de trains, dégagé les quais et demandé aux mécaniciens de bourrer les locomotives de charbon… tout ça uniquement pour que Monet ait les plus beaux nuages de fumée possibles pour son tableau ! Une vraie mise en scène de cinéma avant l'heure.",
    hint: "Je sers de lieu pour partir en Bretagne.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6aa8zF-U20B8iB8ilL3JxIz1P9JLH6JZMMIHoa6gXwQ&s=10"
  },
  {
    id: "autoportrait",
    title: "Autoportrait (dit de Saint-Rémy)",
    artist: "Vincent van Gogh",
    year: "1889",
    description:
      "Impossible de détacher son regard de ce tableau, pas vrai ? On a presque le vertige rien qu'en regardant le fond : tout l'arrière-plan n'est qu'un immense tourbillon de vagues bleu-vert, comme une tempête silencieuse qui s'agite juste derrière sa tête. Au milieu de ce cyclone, Van Gogh se tient droit, figé, dans une veste bleu pâle qui se fond presque dans le décor. La seule chose qui vient casser tout ce bleu froid, c'est le feu de sa barbe et de ses cheveux roux. Regardez son visage : il est amaigri, tendu, avec les traits tirés. Ses yeux perçants nous fixent droit dans les yeux — enfin, en réalité, il se fixe lui-même dans un miroir. On ressent tout à la fois une immense fragilité et une volonté de fer de garder le contrôle malgré la tempête qui fait rage dans sa tête.",
    anecdote:
      "Ce tableau, c'est un peu le « bilan de santé » de Van Gogh. Il l'a peint en septembre 1889 à l'asile de Saint-Rémy-de-Provence, juste après une crise mentale terrible qui l'avait empêché de toucher un pinceau pendant plus d'un mois. En réalisant cet autoportrait, il voulait se prouver à lui-même — et rassurer son frère Théo — qu'il était toujours lucide et maître de son art. Détail malin : si vous observez bien l'angle de sa tête, vous remarquerez qu'il cache soigneusement son oreille mutilée (qu'il s'était coupée quelques mois plus tôt à Arles) pour ne montrer que son côté intact grâce au jeu du miroir. Van Gogh offrira finalement cette toile au docteur Paul Gachet, le médecin qui s'est occupé de lui à la fin de sa vie. C'est grâce au fils du docteur, qui en a fait don à l'État français, que ce regard inoubliable accueille aujourd'hui les visiteurs du musée d'Orsay.",
    hint: "Je ne veux pas que l'on voit mon oreille gauche.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "la-chambre",
    title: "La Chambre de Van Gogh à Arles (3ᵉ version)",
    artist: "Vincent van Gogh",
    year: "1889",
    description:
      "Bienvenue dans l'intimité de Van Gogh ! Voici sa chambre dans la célèbre « Maison Jaune » d'Arles, où il a emménagé en 1888. Si vous regardez bien la pièce, quelque chose cloche un peu, non ? Le sol semble pencher vers nous, les murs partent de travers et les meubles ont l'air légèrement bancals. En réalité, la vraie pièce de la maison n'était pas tout à fait rectangulaire, mais Van Gogh exagère volontairement cet effet de perspective. Regardez aussi les couleurs : un bleu éclatant aux murs, un lit jaune vif, une couverture rouge sang, une fenêtre verte… C'est un vrai feu d'artifice ! Pourtant, il manque un détail essentiel : il n'y a quasiment aucune ombre. Van Gogh a volontairement supprimé les ombres pour donner à sa toile l'aspect plat et lumineux des estampes japonaises qu'il adorait. Dernier petit détail touchant : presque tout va par paire — deux chaises, deux oreillers, deux portes, deux tableaux au mur — comme pour créer une impression d'équilibre et de confort dans ce lieu très modeste.",
    anecdote:
      "Ce tableau cache une double surprise ! D'abord, il faut savoir que Van Gogh voulait que cette toile inspire le « repos absolu » et donne envie de dormir rien qu'en la regardant. Avouons-le : avec ces couleurs électriques et ce sol qui tangue, l'effet est plutôt l'inverse aujourd'hui — on a presque l'impression que la pièce vibre d'énergie ! Ensuite, pourquoi parle-t-on de « 3ᵉ version » ? Parce que Van Gogh tenait tellement à ce tableau qu'il l'a peint trois fois ! La toute première version (aujourd'hui à Amsterdam) ayant été abîmée par l'humidité lors d'une inondation pendant qu'il était à l'hôpital, son frère Théo lui a conseillé d'en faire une copie. Depuis son asile de Saint-Rémy-de-Provence, Van Gogh a alors peint une deuxième version de même taille (à Chicago), puis cette troisième version, un peu plus petite, spécialement pour l'offrir à sa mère et à sa sœur afin qu'elles puissent voir où il avait vécu. Si vous regardez bien les deux petits cadres accrochés au mur à droite, il y a même glissé un mini autoportrait de lui-même !",
    hint: "Range ta chambre !",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/La_Chambre_%C3%A0_Arles%2C_by_Vincent_van_Gogh%2C_from_C2RMF.jpg/960px-La_Chambre_%C3%A0_Arles%2C_by_Vincent_van_Gogh%2C_from_C2RMF.jpg?utm_source=fr.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
  },
  {
    id: "eglise-auvers",
    title: "L'Église d'Auvers-sur-Oise",
    artist: "Vincent van Gogh",
    year: "1890",
    description:
      "Regardez cette église quelques secondes : on a presque l'impression qu'elle est en train de fondre ou de vaciller sous nos yeux, non ? Chez Van Gogh, rien n'est jamais droit ni figé. Les murs ondulent, le toit semble prêt à s'envoler et les chemins se séparent brusquement devant nous comme deux bras qui encerclent le bâtiment. L'église a carrément l'air d'être vivante, un peu comme une créature mystérieuse posée au milieu du village. Observez aussi le jeu de lumière, qui est complètement étrange : le sol et l'herbe au premier plan sont baignés d'un soleil éclatant, mais l'église, elle, est plongée dans sa propre ombre. Ses vitraux ne laissent passer aucune lumière, ils sont d'un bleu sombre presque inquiétant, et le ciel derrière est d'un bleu nuit lourd et électrique, sans le moindre nuage. Tout à gauche, une petite silhouette de paysanne s'éloigne en nous tournant le dos, comme pour accentuer le silence et la solitude de la scène.",
    anecdote:
      "Ce tableau a une histoire particulièrement émouvante, car c'est l'un des tout derniers chefs-d'œuvre de Van Gogh. Il l'a peint en juin 1890, alors qu'il venait de s'installer dans le petit village d'Auvers-sur-Oise, près de Paris, pour être suivi par le docteur Paul Gachet. À ce moment-là, il peint dans une sorte d'urgence absolue : en à peine 70 jours, il va réaliser plus de 70 tableaux — soit quasiment un par jour ! Quelques semaines seulement après avoir posé son chevalet devant cette église, Vincent van Gogh met fin à ses jours. Et le plus poignant, c'est que si vous allez aujourd'hui à Auvers-sur-Oise, l'église est toujours exactement là… et il suffit de faire quelques pas juste derrière elle pour arriver au petit cimetière où reposent Vincent et son frère Théo, côte à côte. Comme son Autoportrait, cette toile a été conservée par le docteur Gachet avant d'être offerte à la France par son fils, pour devenir l'une des pièces incontournables du musée d'Orsay.",
    hint: "Mon bâtiment a l'air de bouger.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2lmUyeA0FOxxs4h0JnXcXrNaiH_ug3xQZ5dtX80HKzw&s=10"
  },
  {
    id: "meridienne",
    title: "La Méridienne (ou La Sieste, d'après Millet)",
    artist: "Vincent van Gogh",
    year: "1889 – 1890",
    description:
      "Rien qu'en regardant ce tableau, on a presque envie de s'allonger et de fermer les yeux, pas vrai ? C'est l'heure la plus chaude de l'après-midi, celle où le soleil tape tellement fort qu'il est impossible de continuer à travailler aux champs. Un couple de paysans s'est donc effondré à l'ombre d'une immense meule de foin pour faire la sieste. L'homme a enlevé ses sabots — posés juste devant nous —, les faucilles traînent par terre et, à l'arrière-plan, les deux bœufs attelés à la charrette attendent tranquillement que la pause se termine. Tout le génie de Van Gogh éclate dans le choix des couleurs. Pour nous faire ressentir la chaleur étouffante de l'été et la fraîcheur de l'ombre, il joue à fond sur le contraste entre deux couleurs opposées : le jaune-orangé brûlant de la paille au soleil, et le bleu-violet intense des vêtements et des ombres. Ses coups de pinceau épais et tourbillonnants donnent l'impression que la paille crépite littéralement sous le soleil.",
    anecdote:
      "Avez-vous remarqué le « d'après Millet » dans le titre ? Ce tableau est en fait un superbe hommage — et une sorte de « remix » avant l'heure ! À cette période, Van Gogh est interné à l'asile de Saint-Rémy-de-Provence. Comme il n'a pas de modèles sous la main et qu'il ne peut pas toujours sortir, son frère Théo lui envoie des gravures en noir et blanc de Jean-François Millet, le peintre que Vincent admire plus que tout. Van Gogh décide alors de reprendre la composition exacte de Millet, mais d'en inventer toutes les couleurs. Il expliquait d'ailleurs à son frère qu'il ne faisait pas une simple copie, mais qu'il agissait comme un musicien qui interprète la partition d'un autre compositeur à sa façon. Et le détail le plus amusant ? Alors que cette toile respire la canicule d'un mois d'août, Van Gogh l'a en réalité peinte… en plein cœur de l'hiver, entre décembre et janvier, bien au froid dans sa chambre d'asile !",
    hint: "Nous nous sentons fatigués.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Van_Gogh_-_la_M%C3%A9ridienne.jpg?utm_source=fr.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled"
  },
  {
    id: "dejeuner-herbe",
    title: "Le Déjeuner sur l'herbe",
    artist: "Édouard Manet",
    year: "1863",
    description:
      "Avouez-le : au premier coup d'œil, cette scène de pique-nique a quand même quelque chose de franchement bizarre ! On est dans un sous-bois tranquille, deux jeunes hommes habillés en parfaits petits bourgeois parisiens de l'époque discutent calmement… à côté d'une femme complètement nue, assise dans l'herbe, qui nous fixe droit dans les yeux avec un petit sourire tranquille. Pas gênée pour un sou ! Ses vêtements — une robe bleue et un chapeau de paille — sont posés juste à côté d'elle, près d'un panier renversé rempli de cerises, de figues et de pain. À l'arrière-plan, une deuxième femme en chemise légère se rafraîchit dans un petit ruisseau. Et si vous observez bien l'ensemble, vous remarquerez que Manet s'amuse aussi avec les règles de la peinture : la lumière est crue, presque sans ombres douces, et la femme au fond paraît un peu trop grande par rapport à la distance, comme si le décor était un fond de théâtre. C'est voulu : Manet ne cherche pas à faire une photo réaliste, il veut bousculer notre regard.",
    anecdote:
      "Ce tableau a déclenché l'un des plus gros scandales de l'histoire de l'art ! En 1863, le jury du Salon officiel de Paris le rejette immédiatement. Mais cette année-là, les refus sont tellement nombreux que l'empereur Napoléon III décide d'ouvrir une exposition parallèle pour calmer les artistes : le célèbre « Salon des Refusés ». C'est là que Le Déjeuner sur l'herbe devient l'attraction numéro un… pour le pire ! Les visiteurs s'amassent devant pour rire, siffler et s'indigner. Ce qui choquait autant le public, ce n'était pas la nudité (les musées en étaient pleins), mais le fait que cette femme soit nue à côté d'hommes modernes habillés en costume, sans aucun prétexte mythologique. Le plus drôle dans l'histoire ? Manet avait en fait glissé un énorme clin d'œil que personne n'a remarqué sur le coup : la pose exacte des trois personnages du premier plan est directement copiée sur une gravure très sérieuse de la Renaissance inspirée de Raphaël ! Un pied de nez brillant qui a fait de cette toile l'un des manifestes de la peinture moderne, aujourd'hui star incontournable du musée d'Orsay.",
    hint: "Pique-nique.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/%C3%89douard_Manet_-_Le_D%C3%A9jeuner_sur_l%27herbe.jpg/1280px-%C3%89douard_Manet_-_Le_D%C3%A9jeuner_sur_l%27herbe.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
  },
  {
    id: "moulin-galette",
    title: "Bal du moulin de la Galette",
    artist: "Pierre-Auguste Renoir",
    year: "1876",
    description:
      "Tendez l'oreille devant ce tableau : on entendrait presque la musique de l'orchestre, les éclats de rire et les verres qui trinquent ! Renoir nous emmène un dimanche après-midi à Montmartre, dans la cour d'une célèbre guinguette en plein air où les jeunes Parisiens du quartier — ouvriers, couturières et artistes — venaient décompresser après leur semaine de travail. Tout le monde a sorti ses plus beaux habits : canotiers, robes à rayures et vestes sombres. On danse, on flirte, on discute autour d'une table… c'est la joie de vivre à l'état pur. Mais regardez surtout le vrai coup de génie de Renoir : la lumière ! Le soleil passe à travers les feuilles des acacias au-dessus de leurs têtes et vient projeter des dizaines de petites taches lumineuses partout — sur le sol, sur les visages, et même sur le dos des vestes bleues. Il n'y a quasiment aucun contour net, tout vibre et bouge comme dans une vraie fête. On n'a pas l'impression d'observer la scène de loin, mais d'être carrément assis à la table d'à côté.",
    anecdote:
      "Pour capturer cette ambiance sur le vif, Renoir a voulu peindre directement sur place, au milieu des danseurs ! Petit problème : la toile est immense (plus d'1,30 mètre sur 1,75 mètre). Chaque jour, ses amis devaient donc l'aider à transporter ce tableau géant à bout de bras dans les rues en pente de Montmartre, en priant pour qu'un coup de vent ne l'emporte pas comme un cerf-volant ! D'ailleurs, presque tous les visages que vous voyez au premier plan sont ceux de ses vrais potes — des peintres, des écrivains et des jeunes filles du quartier qu'il payait parfois simplement avec un chapeau neuf ou un verre à boire. Quand le tableau a été exposé en 1877, certains critiques n'ont absolument rien compris à son jeu de lumière : ils ont trouvé que les petites taches de soleil sur les vestes donnaient l'impression que les vêtements étaient sales ou tachés de peinture ! Aujourd'hui, cette fête ensoleillée est l'une des toiles les plus joyeuses et célèbres du musée d'Orsay — et Renoir en a même peint une version plus petite qui, en 1990, a été vendue aux enchères pour la somme folle de 78 millions de dollars.",
    hint: "Une danse à Montmartre.",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Renoir%2C_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette%2C_1876.jpg/1280px-Renoir%2C_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette%2C_1876.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
  },
  {
    id: "petite-danseuse",
    title: "La Petite Danseuse de quatorze ans",
    artist: "Edgar Degas",
    year: "1879 – 1881 (fondue en bronze vers 1922)",
    description:
      "Approchez-vous de cette vitrine et faites le tour de cette jeune fille d'environ un mètre de haut. Ce qui surprend tout de suite, c'est ce mélange de matières complètement fou : le corps est en bronze, mais son tutu est en vrai tulle et elle porte un véritable ruban de satin dans les cheveux ! À l'époque, c'était du jamais-vu en sculpture, où l'on ne jurait que par le marbre blanc ou le bronze pur. Regardez bien sa posture : elle n'est pas en train de faire une pirouette gracieuse, mais attend simplement son tour, au repos. Les pieds en quatrième position, les mains croisées dans le dos, le menton fièrement relevé et les yeux mi-clos… On sent à la fois la fatigue de l'entraînement et un petit air de défi, presque insolent. Degas ne cherche pas à en faire une princesse de conte de fées : il nous montre la réalité d'un « petit rat de l'Opéra », ces jeunes filles issues de milieux très pauvres qui travaillaient dur pour espérer percer dans la danse.",
    anecdote:
      "Cette sculpture est la seule et unique que Degas ait jamais osé exposer de son vivant… et elle a déclenché un tollé absolu ! Quand il la présente en 1881, lors de la sixième exposition impressionniste, elle n'est même pas encore en bronze : l'originale est en cire couleur chair, avec de vrais chaussons de danse, un vrai corset et… une perruque faite de vrais cheveux humains ! En plus, Degas l'avait enfermée dans une vitrine en verre, comme un spécimen de musée d'histoire naturelle. Le public et les critiques ont été horrifiés. Ils la trouvaient tellement réaliste qu'elle leur faisait peur, et certains sont même allés jusqu'à la comparer à un singe ou à une criminelle à cause de ses traits jugés « pas assez jolis ». Échaudé par ce scandale, Degas a rangé sa petite danseuse dans son atelier et ne l'a plus jamais montrée. Ce n'est qu'après sa mort, en 1917, que ses héritiers ont retrouvé cette fragile statue de cire et ont décidé d'en faire couler une trentaine d'exemplaires en bronze — dont celui que vous admirez aujourd'hui au musée d'Orsay. Quant au vrai modèle, elle s'appelait Marie van Goethem : une jeune Belge de 14 ans qui, malheureusement, a fini par être renvoyée de l'Opéra peu de temps après pour avoir manqué trop de cours… et dont on a ensuite perdu la trace.",
    hint: "Je porte de vrais vêtements.",
    imageUrl: "https://histoire-image.org/sites/default/files/2021-11/asa07_degas_003f.jpg"
  },
  {
    id: "la-danse",
    title: "La Danse",
    artist: "Jean-Baptiste Carpeaux",
    year: "1865 – 1869",
    description:
      "Oubliez les statues figées et un peu sages qu'on croise d'habitude dans les musées : ici, la pierre a littéralement l'air de tourner sur elle-même ! Haute de plus de quatre mètres, cette sculpture est un pur concentré d'énergie et de bonne humeur. Au centre, le Génie de la Danse — un jeune homme ailé au sourire éclatant — fait un bond en l'air en brandissant un tambourin au-dessus de sa tête. Autour de lui, une farandole de femmes nues s'élance dans un tourbillon joyeux. Regardez leurs visages et leurs corps : elles rient à gorge déployée, leurs cheveux volent dans tous les sens, on sent presque le rythme de la musique ! Carpeaux a complètement cassé les codes rigides de son époque. Au lieu de sculpter des déesses lisses et sans expression, il a donné à la pierre la chaleur, les courbes et la folie d'une vraie fête.",
    anecdote:
      "Si cette sculpture est aujourd'hui bien au chaud au musée d'Orsay, elle n'a pas toujours été là : à l'origine, elle a été créée pour décorer la façade extérieure de l'Opéra Garnier, à Paris. Et quand on a retiré les échafaudages pour la dévoiler au public en 1869, ça a été un scandale monumental ! La bourgeoisie parisienne a été horrifiée de voir ces femmes nues, hilares et très réalistes en plein milieu de la rue. On a crié à l'orgie et à l'indécence. La colère est même allée jusqu'au vandalisme : une nuit d'août 1869, un passant furieux a balancé une bouteille d'encre noire en plein sur la statue ! Les chimistes ont réussi à nettoyer le gros des dégâts, mais l'État a quand même fini par céder à la pression et a commandé une sculpture plus « sage » pour la remplacer. Ce qui a sauvé La Danse ? La guerre de 1870 ! Avec le conflit, tout le monde a eu d'autres chats à fouetter et on a oublié de la retirer. Elle est finalement restée sur la façade de l'Opéra pendant près d'un siècle, avant d'être mise à l'abri de la pollution au musée en 1964 — celle que vous voyez aujourd'hui sur l'Opéra Garnier n'est en fait qu'une copie !",
    hint: "Nous dansons heureux !",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Jean-baptiste_carpeaux%2C_la_danse%2C_1869%2C_01.JPG?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "porte-enfer",
    title: "La Porte de l'Enfer",
    artist: "Auguste Rodin",
    year: "1880 – 1917",
    description:
      "Levez bien la tête : vous faites face à un monstre de plus de 6 mètres de haut et 4 mètres de large ! Oubliez l'idée d'une porte classique avec des petits panneaux bien rangés. Ici, Rodin a sculpté un véritable chaos : près de 200 corps humains s'entremêlent, s'accrochent, tombent et se tordent dans tous les sens. Pour imaginer ce tourbillon de passions et de tourments, l'artiste s'est inspiré de La Divine Comédie de Dante — un grand voyage littéraire au cœur des Enfers — mais aussi des poèmes sombres de Charles Baudelaire. Prenez quelques secondes pour jouer à « Où est Charlie ? » version chef-d'œuvre : tout en haut, trois hommes identiques (appelés Les Trois Ombres) penchent la tête et pointent du doigt l'abîme sous leurs pieds. Et juste en dessous d'eux, assis au centre, vous allez forcément reconnaître une silhouette ultra-célèbre : c'est Le Penseur ! À l'origine, il représentait tout simplement Dante lui-même, en train d'observer en silence le spectacle des âmes damnées qui s'agitent sous ses yeux.",
    anecdote:
      "L'histoire de cette porte est complètement folle : c'est le chantier d'une vie… qui n'a jamais servi à ce pour quoi il avait été commandé ! En 1880, l'État français demande à Rodin de créer une porte monumentale en bronze pour l'entrée d'un futur musée des Arts décoratifs à Paris. Rodin se lance à corps perdu dans le projet, mais il est tellement perfectionniste qu'il y travaille pendant 37 ans — jusqu'à sa mort — en ajoutant, enlevant et déplaçant sans cesse ses petits personnages. Entre-temps, le projet du musée est abandonné, et la porte ne sera jamais coulée en bronze de son vivant ! Le plus génial, c'est que cette œuvre inachevée est devenue le véritable laboratoire de Rodin : c'est de cette porte que sont nées la plupart de ses sculptures les plus célèbres, comme Le Penseur ou encore Le Baiser (qu'il a finalement décidé de retirer de la porte, trouvant ce couple d'amoureux bien trop tendre et heureux pour l'Enfer). Et ce que vous admirez aujourd'hui au musée d'Orsay, c'est le gigantesque modèle original en plâtre, tel que Rodin l'a laissé dans son atelier.",
    hint: "Tu passeras par moi si tu n'as fait que du mal dans ta vie.",
    imageUrl: "https://cdn.mediatheque.epmoo.fr/link/3c9igq/zwc1bxdoeiqobj4.jpg"
  },
  {
    id: "age-airain",
    title: "L'Âge d'airain",
    artist: "Auguste Rodin",
    year: "1877",
    description:
      "Faites le tour de cette statue grandeur nature et essayez de deviner ce que fait ce jeune homme. Il a la tête renversée en arrière, les yeux fermés, une main posée sur le crâne et l'autre bras levé dans le vide… On a l'impression qu'il est en train de s'étirer après un très long sommeil, comme s'il s'éveillait tout juste à la vie — un peu à l'image de l'humanité qui se réveille. À l'origine, Rodin lui avait mis une lance dans la main gauche pour en faire un guerrier blessé. Finalement, il a eu une idée de génie : il a retiré la lance ! Sans accessoire, le geste devient totalement mystérieux et chacun peut y voir ce qu'il veut : de la douleur, de la fatigue ou un simple réveil. Mais ce qui saute vraiment aux yeux ici, c'est le réalisme bluffant du corps. Pas de muscles gonflés à la façon des héros grecs : chaque côte, chaque tendon et chaque pli de peau est d'une vérité presque troublante.",
    anecdote:
      "Ce réalisme incroyable a failli ruiner la carrière de Rodin avant même qu'elle ne commence ! Lorsqu'il expose L'Âge d'airain pour la première fois en 1877, la sculpture est tellement parfaite et fidèle aux proportions humaines que les critiques et les autres sculpteurs refusent de croire qu'il l'a façonnée de ses mains. Le scandale éclate : on l'accuse ouvertement d'avoir triché en faisant un « surmoulage », c'est-à-dire en coulant du plâtre directement sur le corps d'un homme vivant ! Furieux et humilié, Rodin — qui avait pourtant fait poser un jeune soldat belge nommé Auguste Neyt pendant dix-huit mois — a dû se battre pour prouver son innocence. Il a envoyé des photos de son modèle au jury et a même dû sculpter devant des témoins pour montrer qu'il avait vraiment ce talent fou. Finalement blanchi, Rodin a vu ce scandale se retourner en sa faveur : tout Paris s'est mis à parler de lui, l'État français a racheté la sculpture et sa carrière de légende était officiellement lancée !",
    hint: "La statue la plus réaliste anatomiquement.",
    imageUrl: "https://cdn.mediatheque.epmoo.fr/link/3c9igq/xgv1butscu235sw.jpg"
  }
];

async function seed() {
  for (const art of artworks) {
    const { id, ...data } = art;
    await setDoc(doc(db, "artworks", id), data);
    console.log(`✅ Ajouté : ${art.title}`);
  }
  console.log("Import terminé (21 œuvres) !");
  process.exit(0);
}

seed().catch(console.error);