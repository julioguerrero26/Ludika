import {
  Category,
  CheckAnswerResponse,
  Lesson,
  Quiz,
  QuizReviewItem,
  SubmitQuizResponse,
  UserProgress,
} from '../types';
import type { Language } from './translations';

/**
 * Diccionario de traducción Español -> Inglés para todo el contenido dinámico
 * (categorías, lecciones, cuestionarios, preguntas, opciones, explicaciones e insignias),
 * cubriendo tanto los datos de respaldo (`fallbackData.ts`) como el `seed.ts` del backend.
 */
const ES_TO_EN_CONTENT: Record<string, string> = {
  // ── Categorías ──────────────────────────────────────────────────────────────
  'Historia de México': 'Mexican History',
  'Desde Mesoamérica, la Independencia de 1810 y la Revolución hasta la época moderna.':
    'From Mesoamerica, the 1810 Independence, and the Revolution to the modern era.',
  'Tradiciones Mexicanas': 'Mexican Traditions',
  'Día de Muertos, Guelaguetza, fiestas patronales y la rica herencia inmaterial de los pueblos.':
    'Day of the Dead, Guelaguetza, patron saint festivals, and the rich intangible heritage of Mexican communities.',
  'Gastronomía Mexicana': 'Mexican Gastronomy',
  'Patrimonio de la Humanidad: nixtamalización, moles regionales, cacao y saberes culinarios.':
    'UNESCO Heritage: nixtamalization, regional moles, cacao, and culinary knowledge.',
  'Arte Mexicano': 'Mexican Art',
  'Muralismo, alebrijes, cerámica de Talavera, literatura, mariachi y artes visuales.':
    'Muralism, alebrijes, Talavera pottery, literature, mariachi, and visual arts.',
  'Programación y Software': 'Programming & Software',
  'Exclusivo Admin: Algoritmos, complejidad Big-O, principios SOLID y arquitectura web.':
    'Admin Exclusive: Algorithms, Big-O complexity, SOLID principles, and web architecture.',
  'Inglés Avanzado': 'Advanced English',
  'Exclusivo Admin: Gramática avanzada C1/C2, subjuntivo, condicionales invertidas y modismos.':
    'Admin Exclusive: Advanced C1/C2 grammar, subjunctive mood, inverted conditionals, and idioms.',
  'Teología e Historia Religiosa': 'Theology & Religious History',
  'Exclusivo Admin: Lenguas bíblicas, primeros concilios ecuménicos y teología escolástica.':
    'Admin Exclusive: Biblical languages, early ecumenical councils, and scholastic theology.',
  'Medicina y Ciencias Clínicas': 'Medicine & Clinical Sciences',
  'Exclusivo Admin: Fisiología, farmacología clínica, neuroanatomía y equilibrio ácido-base.':
    'Admin Exclusive: Physiology, clinical pharmacology, neuroanatomy, and acid-base balance.',
  'Medicina y Ciencias de la Salud': 'Medicine & Health Sciences',

  // ── Insignias (Badges) ──────────────────────────────────────────────────────
  'Primer Paso': 'First Step',
  'Completaste tu primer cuestionario cultural.': 'You completed your first cultural quiz.',
  'Completar 1 cuestionario': 'Complete 1 quiz',
  'Explorador Cultural': 'Cultural Explorer',
  'Completaste cuestionarios en las 4 áreas temáticas.': 'You completed quizzes across all 4 thematic areas.',
  'Completar al menos 1 quiz de cada área cultural': 'Complete at least 1 quiz in each cultural area',
  'Racha de Conocimiento': 'Knowledge Streak',
  'Mantuviste una racha de estudio constante.': 'You maintained a consistent study streak.',
  'Mantener una racha activa': 'Maintain an active streak',
  'Maestro de la Trivia': 'Trivia Master',
  'Obtuviste puntaje perfecto (100%) en cuestionarios de prueba.': 'You achieved a perfect score (100%) on quizzes.',
  'Puntaje de 100% en cuestionario': 'Score 100% on a quiz',

  // ── Lecciones: Títulos y Resúmenes ──────────────────────────────────────────
  'La Independencia de México (1810-1821)': 'Mexican Independence (1810–1821)',
  'Del Grito de Dolores a la entrada triunfal del Ejército Trigarante.':
    'From the Cry of Dolores to the triumphal entry of the Army of the Three Guarantees.',

  'Las Grandes Civilizaciones Mesoamericanas': 'The Great Mesoamerican Civilizations',
  'Olmecas, Teotihuacanos, Mayas y Mexicas: arquitectura, calendario y cosmovisión.':
    'Olmecs, Teotihuacans, Mayas, and Mexicas: architecture, calendar, and worldview.',

  'La Revolución Mexicana de 1910': 'The Mexican Revolution of 1910',
  'La caída de Porfirio Díaz, las demandas agraristas y la Constitución de 1917.':
    'The fall of Porfirio Díaz, agrarian demands, and the Constitution of 1917.',

  'El Día de Muertos: Memoria y Ritual Ancestral': 'Day of the Dead: Memory and Ancestral Ritual',
  'Significado de los altares de ofrenda, cempasúchil, copal y cosmovisión.':
    'Meaning of offering altars, marigolds (cempasúchil), copal incense, and worldview.',

  'La Guelaguetza y los Lunes del Cerro': 'Guelaguetza and Mondays on the Hill',
  'La gran fiesta de hermandad y compartencia de las 8 regiones de Oaxaca.':
    'The grand festival of brotherhood and sharing from the 8 regions of Oaxaca.',

  'La Nixtamalización: La Ciencia Milenaria del Maíz': 'Nixtamalization: The Millenary Science of Corn',
  'El proceso alcalino con cal que transformó la nutrición mesoamericana.':
    'The alkaline lime process that transformed Mesoamerican nutrition.',

  'El Mole y los Chiles en Nogada: Joyas Culinarias': 'Mole and Chiles en Nogada: Culinary Jewels',
  'El mestizaje perfecto entre ingredientes prehispánicos y técnicas novohispanas.':
    'The perfect blend of pre-Hispanic ingredients and New Spain culinary techniques.',

  'El Muralismo Mexicano: Arte para el Pueblo': 'Mexican Muralism: Art for the People',
  'Rivera, Orozco y Siqueiros convirtieron los muros públicos en lecciones de identidad.':
    'Rivera, Orozco, and Siqueiros turned public walls into lessons of identity.',

  'Alebrijes y Talavera: Maestría Artesanal Mexicana': 'Alebrijes & Talavera: Mexican Craft Mastery',
  'La fantasía onírica de la cartonería y la cerámica virreinal con denominación de origen.':
    'The dreamlike fantasy of papier-mâché and viceregal pottery with designation of origin.',

  'Arquitectura de Software, Algoritmos y Código Limpio': 'Software Architecture, Algorithms & Clean Code',
  'Módulo Exclusivo Admin: Principios SOLID, complejidad algorítmica y patrones de diseño.':
    'Admin Exclusive Module: SOLID principles, algorithmic complexity, and design patterns.',
  'Principios de Arquitectura de Software y Código Limpio': 'Principles of Software Architecture & Clean Code',
  'Módulo Admin: Principios SOLID, complejidad algorítmica y patrones de diseño.':
    'Admin Module: SOLID principles, algorithmic complexity, and design patterns.',

  'Módulo Exclusivo Admin: Inverted conditionals, the subjunctive mood, and leadership idioms.':
    'Admin Exclusive Module: Inverted conditionals, the subjunctive mood, and leadership idioms.',
  'Módulo Admin: Conditional structures, subjunctive mood, and high-frequency idioms.':
    'Admin Module: Conditional structures, subjunctive mood, and high-frequency idioms.',

  'Historia Bíblica, Concilios y Teología Sistemática': 'Biblical History, Councils & Systematic Theology',
  'Módulo Exclusivo Admin: Manuscritos originales, lenguas bíblicas y debates escolásticos.':
    'Admin Exclusive Module: Original manuscripts, biblical languages, and scholastic debates.',
  'Fundamentos de Teología Histórica y Textos Bíblicos': 'Foundations of Historical Theology & Biblical Texts',
  'Módulo Admin: Manuscritos antiguos, lenguas bíblicas y concilios fundacionales.':
    'Admin Module: Ancient manuscripts, biblical languages, and foundational councils.',

  'Fisiología Cardiovascular, Farmacología y Neuroanatomía':
    'Cardiovascular Physiology, Pharmacology & Neuroanatomy',
  'Módulo Exclusivo Admin: Conducción cardíaca, farmacocinética, pares craneales y equilibrio ácido-base.':
    'Admin Exclusive Module: Cardiac conduction, pharmacokinetics, cranial nerves, and acid-base balance.',
  'Módulo Admin: Conducción cardíaca, farmacocinética, pares craneales y equilibrio ácido-base.':
    'Admin Module: Cardiac conduction, pharmacokinetics, cranial nerves, and acid-base balance.',

  // ── Lecciones: Contenidos completos ─────────────────────────────────────────
  [`### Antecedentes y Comienzo
En la madrugada del 16 de septiembre de 1810, el cura Miguel Hidalgo y Costilla hizo repicar las campanas de la parroquia de Dolores (Guanajuato) llamando a la rebelión popular contra el dominio virreinal español.

### Fases del Movimiento
1. Iniciación (1810-1811): Encabezada por Miguel Hidalgo e Ignacio Allende. Tras las batallas del Monte de las Cruces y el Puente de Calderón, los caudillos fueron capturados y fusilados en Chihuahua.
2. Organización (1811-1815): Liderada por José María Morelos y Pavón, quien proclamó los Sentimientos de la Nación y organizó el Congreso de Chilpancingo.
3. Resistencia (1815-1820): Guerra de guerrillas sostenida por Vicente Guerrero y Guadalupe Victoria en el sur del país.
4. Consumación (1821): El pacto entre Vicente Guerrero y Agustín de Iturbide (Abrazo de Acatempan) derivó en el Plan de Iguala. El 27 de septiembre de 1821, el Ejército Trigarante entró triunfalmente a la Ciudad de México.`]: `### Background and Beginning
In the early morning of September 16, 1810, priest Miguel Hidalgo y Costilla rang the bells of the parish of Dolores (Guanajuato), calling for a popular uprising against Spanish viceregal rule.

### Phases of the Movement
1. Initiation (1810–1811): Led by Miguel Hidalgo and Ignacio Allende. After the battles of Monte de las Cruces and Puente de Calderón, the leaders were captured and executed in Chihuahua.
2. Organization (1811–1815): Led by José María Morelos y Pavón, who proclaimed the Sentiments of the Nation and organized the Congress of Chilpancingo.
3. Resistance (1815–1820): Guerrilla warfare sustained by Vicente Guerrero and Guadalupe Victoria in the southern region of the country.
4. Consummation (1821): The pact between Vicente Guerrero and Agustín de Iturbide (Embrace of Acatempan) led to the Plan of Iguala. On September 27, 1821, the Army of the Three Guarantees entered Mexico City in triumph.`,

  [`### La Cultura Madre: Los Olmecas
Desarrollada en la región costera del Golfo de México (sur de Veracruz y Tabasco) entre el 1500 a.C. y el 400 a.C., la cultura Olmeca introdujo las cabezas colosales de basalto, los sistemas iniciales de escritura y el juego de pelota ritual.

### Teotihuacán: La Ciudad de los Dioses
Situada en el Altiplano Central, Teotihuacán fue una de las mayores urbes del mundo antiguo. Destacan la Pirámide del Sol, la Pirámide de la Luna y la Calzada de los Muertos, ejes de una sociedad multiétnica y comercial.

### Los Mayas y los Mexicas
- Los Mayas: Desarrollaron el calendario más preciso de la antigüedad, el concepto matemático del cero y admirables ciudades-estado como Palenque, Calakmul, Chichén Itzá y Tikal.
- Los Mexicas (Aztecas): Fundaron en 1325 México-Tenochtitlan sobre el lago de Texcoco, convirtiéndose en el imperio militar dominante hasta la llegada de Hernán Cortés en 1519.`]: `### The Mother Culture: The Olmecs
Developed along the Gulf of Mexico coast (southern Veracruz and Tabasco) between 1500 BCE and 400 BCE, the Olmec culture introduced colossal basalt heads, early writing systems, and the ritual ballgame.

### Teotihuacán: The City of the Gods
Located in the Central Highlands, Teotihuacán was one of the largest cities of the ancient world. Notable monuments include the Pyramid of the Sun, the Pyramid of the Moon, and the Avenue of the Dead, centers of a multi-ethnic and commercial society.

### The Maya and the Mexica
- The Maya: Developed the most accurate calendar of antiquity, the mathematical concept of zero, and remarkable city-states such as Palenque, Calakmul, Chichén Itzá, and Tikal.
- The Mexica (Aztecs): Founded Mexico-Tenochtitlan in 1325 on Lake Texcoco, becoming the dominant military empire until the arrival of Hernán Cortés in 1519.`,

  [`### El Llamado a las Armas
Bajo el lema "Sufragio efectivo, no reelección", Francisco I. Madero convocó en el Plan de San Luis a iniciar el levantamiento armado el 20 de noviembre de 1910 para poner fin a más de 30 años de dictadura porfirista.

### Corrientes Revolucionarias
- Emiliano Zapata: Caudillo del sur que abanderó el agrarismo campesino con el Plan de Ayala ("La tierra es de quien la trabaja").
- Francisco Villa: Comandante de la legendaria División del Norte en Chihuahua y Durango.
- Venustiano Carranza: Líder constitucionalista que convocó al Congreso de Querétaro.

### Consecuencia Histórica
La Revolución culminó institucionalmente con la promulgación de la Constitución Política de 1917, pionera mundial en plasmar garantías sociales (educación pública art. 3°, propiedad comunal de tierras art. 27° y derechos laborales art. 123°).`]: `### The Call to Arms
Under the motto "Effective suffrage, no reelection," Francisco I. Madero issued the Plan of San Luis calling for an armed uprising on November 20, 1910, to end more than 30 years of Porfirio Díaz's dictatorship.

### Revolutionary Currents
- Emiliano Zapata: Southern leader who championed peasant agrarianism with the Plan of Ayala ("The land belongs to those who work it").
- Francisco Villa: Commander of the legendary Division of the North in Chihuahua and Durango.
- Venustiano Carranza: Constitutionalist leader who convened the Congress of Querétaro.

### Historical Outcome
The Revolution culminated institutionally with the promulgation of the 1917 Political Constitution, a world pioneer in enshrining social guarantees (public education Art. 3, communal land ownership Art. 27, and labor rights Art. 123).`,

  [`### Un Encuentro entre Dos Mundos
Celebrado anualmente el 1 y 2 de noviembre, el Día de Muertos combina raíces prehispánicas (la conmemoración a Mictecacíhuatl) con las festividades católicas de Todos los Santos y Fieles Difuntos. En 2008 fue inscrito como Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO.

### Elementos Fundamentales de la Ofrenda
- Flor de Cempasúchil: Su color anaranjado encendido y aroma guían a las almas desde el inframundo hasta su antiguo hogar.
- Sal y Agua: La sal purifica el alma en su viaje y el agua calma la sed del difunto.
- Copal e Incienso: Limpia el espacio de malos espíritus para permitir la visita sagrada.
- Pan de Muerto: Con su forma circular que representa el ciclo de la vida y relieves que simulan huesitos.
- Fotografía y Platillos Favoritos: Para recordar y agasajar a los seres queridos ausentes.`]: `### An Encounter Between Two Worlds
Celebrated annually on November 1 and 2, the Day of the Dead blends pre-Hispanic roots (honoring Mictecacíhuatl) with the Catholic feasts of All Saints and All Souls. In 2008, it was inscribed by UNESCO as Intangible Cultural Heritage of Humanity.

### Essential Elements of the Offering Altar
- Marigold Flower (Cempasúchil): Its bright orange color and scent guide souls from the underworld back to their former home.
- Salt and Water: Salt purifies the soul on its journey and water quenches the thirst of the deceased.
- Copal and Incense: Cleanses the space of evil spirits to allow the sacred visit.
- Pan de Muerto: Circular bread representing the cycle of life with bone-shaped reliefs.
- Photographs and Favorite Dishes: To remember and honor departed loved ones.`,

  [`### Significado Zapoteco
La palabra Guelaguetza proviene del vocablo zapoteco guendalezaa, que significa "ofrenda, presente o cumplimiento"; encarna la práctica comunitaria de ayudarse mutuamente en momentos importantes.

### La Celebración en el Cerro del Fortín
Se lleva a cabo durante los dos lunes siguientes al 16 de julio. Las delegaciones de las 8 regiones de Oaxaca (Cañada, Costa, Istmo, Mixteca, Papaloapan, Sierra Sur, Sierra Norte y Valles Centrales) presentan:
- La Danza de la Pluma (conquista y cosmovisión indígena).
- El Baile Flor de Piña (representativo del Papaloapan y Tuxtepec).
- Los sones y chilenas de la Costa y los alegres sones istmeños acompañados de la Sandunga.`]: `### Zapotec Meaning
The word Guelaguetza comes from the Zapotec term guendalezaa, meaning "offering, gift, or fulfillment"; it embodies the communal practice of mutual aid during important moments.

### Celebration on Cerro del Fortín
Held on the two Mondays following July 16, delegations from the 8 regions of Oaxaca (Cañada, Costa, Istmo, Mixteca, Papaloapan, Sierra Sur, Sierra Norte, and Valles Centrales) perform:
- The Feather Dance (Danza de la Pluma), depicting the conquest and indigenous worldview.
- The Flor de Piña Dance, representative of Papaloapan and Tuxtepec.
- Coastal sones and chilenas, and lively Isthmus melodies accompanied by La Sandunga.`,

  [`### El Milagro Alimentario Mesoamericano
La nixtamalización (del náhuatl nextli, ceniza, y tamalli, masa de maíz) consiste en cocinar los granos secos de maíz en agua con hidróxido de calcio (cal viva) y dejarlos reposar.

### Beneficios Nutricionales y Tecnológicos
1. Desprende el hollejo (pericarpio): Facilita que el grano se pueda moler finamente para formar masa elástica.
2. Libera la niacina (Vitamina B3): En el grano crudo la niacina está ligada e inaccesible; la cal la bio-disponibiliza, previniendo enfermedades como la pelagra.
3. Aporte de calcio: Multiplica por más de 20 el contenido de calcio absorbible en la tortilla y derivados.
4. Base de la cocina nacional: Sin la nixtamalización no existirían la tortilla, los tlacoyos, sopes, huaraches, totopos ni tamales.`]: `### The Mesoamerican Food Miracle
Nixtamalization (from Nahuatl nextli, ashes, and tamalli, corn dough) consists of cooking dried corn kernels in water with calcium hydroxide (slaked lime) and letting them steep.

### Nutritional and Technological Benefits
1. Removes the pericarp (hull): Makes it easy to finely grind the kernel into elastic masa.
2. Releases niacin (Vitamin B3): In raw corn, niacin is chemically bound; lime makes it bioavailable, preventing deficiency diseases like pellagra.
3. Calcium boost: Increases absorbable calcium in tortillas and corn products by more than 20 times.
4. Foundation of national cuisine: Without nixtamalization, tortillas, tlacoyos, sopes, huaraches, totopos, and tamales would not exist.`,

  [`### El Mole: Sinfonía de Sabores
Con más de 50 variedades documentadas, el mole es el clímax del sincretismo mexicano. El Mole Poblano y los 7 Moles de Oaxaca (negro, rojo, coloradito, amarillo, verde, chichilo y manchamanteles) combinan chiles secos (ancho, pasilla, mulato), semillas tostadas, chocolate amargo, plátano macho y especias finas.

### Chiles en Nogada: El Orgullo Tricolor
Creados tradicionalmente en 1821 por las monjas agustinas del Convento de Santa Mónica en Puebla para celebrar el cumpleaños de Agustín de Iturbide y los Tratados de Córdoba.
- Verde: Chile poblano relleno de carne picada con frutos de temporada (manzana panochera, pera lechera, durazno criollo).
- Blanco: Salsa de nuez de Castilla fresca (nogada) y queso de cabra.
- Rojo: Granos de granada fresca y hojas de perejil, simulando los tres colores de la bandera trigarante.`]: `### Mole: A Symphony of Flavors
With more than 50 documented varieties, mole is the climax of Mexican culinary syncretism. Mole Poblano and the 7 Moles of Oaxaca (black, red, coloradito, yellow, green, chichilo, and manchamanteles) blend dried chilies (ancho, pasilla, mulato), toasted seeds, dark chocolate, plantain, and fine spices.

### Chiles en Nogada: Tricolor Pride
Traditionally created in 1821 by the Augustinian nuns of the Convent of Santa Mónica in Puebla to celebrate Agustín de Iturbide's birthday and the Treaties of Córdoba.
- Green: Poblano pepper stuffed with minced meat and seasonal fruits (panochera apple, lechera pear, criollo peach).
- White: Fresh walnut sauce (nogada) with goat cheese.
- Red: Fresh pomegranate seeds and parsley leaves, representing the three colors of the Army of the Three Guarantees flag.`,

  [`### El Movimiento Plástico Posrevolucionario
Tras la Revolución Mexicana, el Ministro de Educación José Vasconcelos comisionó a jóvenes artistas para que plasmaran en los muros de edificios públicos la historia, luchas y dignidad de los pueblos originarios y obreros.

### "Los Tres Grandes"
1. Diego Rivera: Maestro del detalle narrativo y la epopeya histórica. Sus murales en el Palacio Nacional y la Secretaría de Educación Pública retratan la evolución social de México.
2. José Clemente Orozco: Con un estilo expresionista, dramático y desgarrador. Su obra cumbre, El Hombre en Llamas, corona la cúpula del Hospicio Cabañas en Guadalajara.
3. David Alfaro Siqueiros: Pionero técnico y revolucionario político radical. Empleó perspectivas aceleradas, pistolas de aire y resinas sintéticas (Polyforum Cultural Siqueiros).`]: `### The Post-Revolutionary Visual Movement
After the Mexican Revolution, Minister of Education José Vasconcelos commissioned young artists to paint the history, struggles, and dignity of Indigenous peoples and workers on the walls of public buildings.

### "The Big Three"
1. Diego Rivera: Master of narrative detail and historical epic. His murals at the National Palace and the Ministry of Public Education portray Mexico's social evolution.
2. José Clemente Orozco: Known for an expressionist, dramatic, and poignant style. His masterpiece, The Man of Fire, crowns the dome of Hospicio Cabañas in Guadalajara.
3. David Alfaro Siqueiros: Technical pioneer and radical political revolutionary. He used foreshortened perspectives, airbrushes, and synthetic resins (Polyforum Cultural Siqueiros).`,

  [`### Los Alebrijes: Delirio y Cartonería
Nacieron en la década de 1930 en la Ciudad de México creados por el cartonero Pedro Linares López. Durante una grave enfermedad con fiebre alta, soñó con un bosque donde animales fantásticos (un burro con alas de mariposa, un gallo con cuernos de toro) gritaban al unísono: "¡Alebrijes, alebrijes!". En Oaxaca, los artesanos de San Martín Tilcajete y Arrazola adaptaron la idea tallando figuras similares en madera de copal.

### La Cerámica de Talavera
Traída de España a la ciudad de Puebla en el siglo XVI, la Talavera poblana cuenta con Denominación de Origen. Requiere arcillas locales de la región, un vidriado estannífero elaborado con estaño y plomo, y decorado artesanal a mano únicamente con pigmentos minerales tradicionales: azul cobalto, amarillo, verde, naranja y negro.`]: `### Alebrijes: Dreamlike Papier-Mâché
Born in the 1930s in Mexico City, created by papier-mâché artisan Pedro Linares López. During a severe illness with high fever, he dreamed of a forest where fantastic creatures (a donkey with butterfly wings, a rooster with bull horns) shouted in unison: "Alebrijes, alebrijes!". In Oaxaca, artisans from San Martín Tilcajete and Arrazola adapted the idea by carving similar figures out of copal wood.

### Talavera Pottery
Brought from Spain to the city of Puebla in the 16th century, Pueblan Talavera holds a Designation of Origin. It requires local regional clays, a tin-lead glaze, and hand-painted decoration using only traditional mineral pigments: cobalt blue, yellow, green, orange, and black.`,

  [`### Principios SOLID en Desarrollo Moderno
1. Single Responsibility (SRP): Una clase o módulo debe tener un único motivo de cambio.
2. Open/Closed (OCP): Abierto a extensión, cerrado a modificación.
3. Liskov Substitution (LSP): Las subclases deben poder sustituir a sus clases base sin romper el programa.
4. Interface Segregation (ISP): Diseñar interfaces pequeñas y especializadas.
5. Dependency Inversion (DIP): Invertir las dependencias hacia abstracciones, no implementaciones concretas.

### Análisis Asintótico y Notación Big-O
- O(1): Tiempo constante (lookup en HashMap / Diccionario).
- O(log n): Búsqueda binaria sobre arreglos ordenados.
- O(n): Recorrido lineal.
- O(n log n): Algoritmos de ordenamiento como Mergesort o Quicksort promedio.`]: `### SOLID Principles in Modern Development
1. Single Responsibility (SRP): A class or module should have only one reason to change.
2. Open/Closed (OCP): Open for extension, closed for modification.
3. Liskov Substitution (LSP): Subclasses must be substitutable for their base classes without breaking the program.
4. Interface Segregation (ISP): Design small, specialized interfaces.
5. Dependency Inversion (DIP): Depend on abstractions rather than concrete implementations.

### Asymptotic Analysis & Big-O Notation
- O(1): Constant time (HashMap / Dictionary lookup).
- O(log n): Binary search on sorted arrays.
- O(n): Linear traversal.
- O(n log n): Sorting algorithms such as Mergesort or average-case Quicksort.`,

  'Principios SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation y Dependency Inversion. Complejidad algorítmica Big-O: O(1) acceso directo, O(log n) búsqueda binaria, O(n) iteración simple y O(n log n) ordenamiento eficiente.':
    'SOLID Principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. Big-O Algorithmic Complexity: O(1) direct access, O(log n) binary search, O(n) simple iteration, and O(n log n) efficient sorting.',

  [`### Lenguas Bíblicas Originales
- Antiguo Testamento: Hebreo bíblico clásico con pasajes en arameo (Daniel y Esdras).
- Nuevo Testamento: Griego koiné helenístico.

### Primeros Concilios Ecuménicos
1. Nicea I (325 d.C.): Afirmó la consustancialidad (homoousios) del Hijo con el Padre contra el arrianismo.
2. Calcedonia (451 d.C.): Formuló la doctrina de la unión hipostática (plena divinidad y plena humanidad sin mezcla).

### Escolástica Medieval
Santo Tomás de Aquino integró la filosofía aristotélica con la doctrina cristiana en la célebre Summa Theologiae.`]: `### Original Biblical Languages
- Old Testament: Classical Biblical Hebrew with passages in Aramaic (Daniel and Ezra).
- New Testament: Hellenistic Koine Greek.

### Early Ecumenical Councils
1. Nicaea I (325 CE): Affirmed the consubstantiality (homoousios) of the Son with the Father against Arianism.
2. Chalcedon (451 CE): Formulated the doctrine of the hypostatic union (full divinity and full humanity without mixture).

### Medieval Scholasticism
Saint Thomas Aquinas integrated Aristotelian philosophy with Christian doctrine in the renowned Summa Theologiae.`,

  'Lenguas Bíblicas: Antiguo Testamento en hebreo clásico y fragmentos en arameo; Nuevo Testamento en griego koiné. Concilios Ecuménicos: Nicea I (325 d.C.) y Calcedonia (451 d.C.). Teología Escolástica: Santo Tomás de Aquino y la Summa Theologiae.':
    'Biblical Languages: Old Testament in classical Hebrew with Aramaic fragments; New Testament in Koine Greek. Ecumenical Councils: Nicaea I (325 CE) and Chalcedon (451 CE). Scholastic Theology: Saint Thomas Aquinas and the Summa Theologiae.',

  [`### Fisiología Cardíaca y Automatismo
El nodo sinoauricular (nodo SA) actúa como el marcapasos primario del corazón gracias a su rápida despolarización espontánea diastólica mediante los canales de corriente "funny" (If).

### Principios de Farmacocinética Clínica
- Vida Media de Eliminación (t1/2): Tiempo que toma reducir al 50% la concentración plasmática.
- Volumen de Distribución (Vd): Grado de dispersión del fármaco en los compartimentos orgánicos.
- Estado Estacionario (Steady State): Se alcanza habitualmente tras 4 a 5 vidas medias de dosificación constante.

### Neuroanatomía y Regulación Parasimpática
El nervio vago (X par craneal) rige la principal inervación parasimpática de las vísceras torácicas (disminución de la frecuencia cardíaca, broncoconstricción) y de la mayor parte del tracto digestivo.

### Regulación del Equilibrio Ácido-Base
El tampón bicarbonato/ácido carbónico y la regulación respiratoria (pCO2) junto con la renal (HCO3-) preservan el pH arterial dentro del rango fisiológico normal de 7.35 a 7.45.`]: `### Cardiac Physiology & Automaticity
The sinoatrial node (SA node) acts as the heart's primary pacemaker thanks to its rapid spontaneous diastolic depolarization via "funny" (If) current channels.

### Principles of Clinical Pharmacokinetics
- Elimination Half-Life (t1/2): Time required for plasma concentration to decrease by 50%.
- Volume of Distribution (Vd): Extent of drug distribution across body compartments.
- Steady State: Typically reached after 4 to 5 half-lives of constant dosing.

### Neuroanatomy & Parasympathetic Regulation
The vagus nerve (cranial nerve X) provides the primary parasympathetic innervation to thoracic viscera (decreasing heart rate, bronchoconstriction) and most of the digestive tract.

### Acid-Base Balance Regulation
The bicarbonate/carbonic acid buffer along with respiratory (pCO2) and renal (HCO3-) regulation keeps arterial pH within the normal physiological range of 7.35 to 7.45.`,

  'Fisiología Cardíaca: El nodo sinoauricular (SA) inicia el potencial de acción cardíaco. Farmacocinética: La vida media (t1/2) determina el intervalo de dosificación. Neuroanatomía: El nervio vago (X par) rige la inervación parasimpática toracoabdominal. Equilibrio Ácido-Base: El bicarbonato y la pCO2 regulan el pH sanguíneo.':
    'Cardiac Physiology: The sinoatrial (SA) node initiates the cardiac action potential. Pharmacokinetics: Half-life (t1/2) determines the dosing interval. Neuroanatomy: The vagus nerve (CN X) governs thoracoabdominal parasympathetic innervation. Acid-Base Balance: Bicarbonate and pCO2 regulate blood pH.',

  // ── Cuestionarios: Títulos y Descripciones ──────────────────────────────────
  'Trivia: Ruta de la Independencia de México': 'Trivia: Route of Mexican Independence',
  'Pon a prueba tus conocimientos sobre los sucesos y personajes clave de 1810 a 1821.':
    'Test your knowledge about the key events and figures from 1810 to 1821.',

  'Trivia: Mesoamérica y Grandes Ciudades Prehispánicas': 'Trivia: Mesoamerica & Great Pre-Hispanic Cities',
  'Demuestra cuánto sabes sobre las civilizaciones originarias de nuestro territorio.':
    'Show how much you know about the ancient civilizations of Mexico.',

  'Trivia: Día de Muertos y Ofrendas Tradicionales': 'Trivia: Day of the Dead & Traditional Altars',
  'Símbolos, flores, aromas y el significado del retorno anual de nuestros antepasados.':
    'Symbols, flowers, scents, and the meaning behind the annual return of our ancestors.',

  'Trivia: Sabores y Herencia de la Cocina Mexicana': 'Trivia: Flavors & Heritage of Mexican Cuisine',
  'Patrimonio de la Humanidad, ingredientes ancestrales y secretos de la nixtamalización.':
    'World Heritage, ancestral ingredients, and secrets of nixtamalization.',

  'Trivia: Grandes Maestros del Muralismo y Arte Popular': 'Trivia: Great Masters of Muralism & Folk Art',
  'Diego Rivera, Siqueiros, Orozco, alebrijes y la cerámica poblana.':
    'Diego Rivera, Siqueiros, Orozco, alebrijes, and Pueblan pottery.',

  'Trivia Exclusiva Admin: Fundamentos de Programación y Software':
    'Admin Exclusive Trivia: Programming & Software Fundamentals',
  'Exclusivo Administradores: Algoritmos, complejidad Big-O, principios SOLID y bases de datos.':
    'Admin Exclusive: Algorithms, Big-O complexity, SOLID principles, and databases.',

  'Trivia Exclusiva Admin: Advanced English & Idiomatic Mastery':
    'Admin Exclusive Trivia: Advanced English & Idiomatic Mastery',
  'Exclusivo Administradores: Gramática de nivel C1/C2, subjuntivo y expresiones idiomáticas.':
    'Admin Exclusive: C1/C2 grammar, subjunctive mood, and idiomatic expressions.',

  'Trivia Exclusiva Admin: Teología, Historia Bíblica y Filosofía':
    'Admin Exclusive Trivia: Theology, Biblical History & Philosophy',
  'Exclusivo Administradores: Lenguas bíblicas, concilios ecuménicos y teología sistemática.':
    'Admin Exclusive: Biblical languages, ecumenical councils, and systematic theology.',

  'Trivia Exclusiva Admin: Medicina, Farmacología y Ciencias Clínicas':
    'Admin Exclusive Trivia: Medicine, Pharmacology & Clinical Sciences',
  'Evaluación exclusiva para administradores de 5 preguntas sobre fisiología, farmacología clínica y neuroanatomía.':
    'Admin-exclusive 5-question assessment on physiology, clinical pharmacology, and neuroanatomy.',
  'Evaluación de 5 preguntas sobre fisiología cardiovascular, farmacocinética y neuroanatomía.':
    '5-question assessment on cardiovascular physiology, pharmacokinetics, and neuroanatomy.',

  // ── Preguntas, Opciones y Explicaciones ─────────────────────────────────────
  // Independencia
  '¿En qué fecha y lugar inició el cura Miguel Hidalgo el movimiento independentista?':
    'On what date and in what place did priest Miguel Hidalgo begin the independence movement?',
  'El 16 de septiembre de 1810 en Dolores, Guanajuato, convocando al pueblo con las campanas parroquiales.':
    'On September 16, 1810 in Dolores, Guanajuato, calling the people together with the parish bells.',
  '16 de septiembre de 1810 en Dolores, Guanajuato': 'September 16, 1810 in Dolores, Guanajuato',
  '20 de noviembre de 1910 en San Luis Potosí': 'November 20, 1910 in San Luis Potosí',
  '5 de mayo de 1862 en Puebla': 'May 5, 1862 in Puebla',
  '27 de septiembre de 1821 en la Ciudad de México': 'September 27, 1821 in Mexico City',

  '¿Quién escribió el célebre documento ideológico "Sentimientos de la Nación"?':
    'Who wrote the famous ideological document "Sentiments of the Nation"?',
  'José María Morelos y Pavón lo presentó en 1813 ante el Congreso de Chilpancingo.':
    'José María Morelos y Pavón presented it in 1813 before the Congress of Chilpancingo.',
  'José María Morelos y Pavón': 'José María Morelos y Pavón',
  'Agustín de Iturbide': 'Agustín de Iturbide',
  'Benito Juárez': 'Benito Juárez',
  'Ignacio Allende': 'Ignacio Allende',

  '¿Qué acontecimiento militar selló la consumación de la Independencia en 1821?':
    'What military event sealed the consummation of Independence in 1821?',
  'La entrada del Ejército Trigarante a la Ciudad de México el 27 de septiembre de 1821.':
    'The entry of the Army of the Three Guarantees into Mexico City on September 27, 1821.',
  'La entrada triunfal del Ejército Trigarante a la capital':
    'The triumphal entry of the Army of the Three Guarantees into the capital',
  'La batalla del Castillo de Chapultepec': 'The Battle of Chapultepec Castle',
  'La promulgación de la Constitución de Apatzingán': 'The promulgation of the Constitution of Apatzingán',
  'El fusilamiento de Maximiliano de Habsburgo': 'The execution of Maximilian of Habsburg',

  "¿Qué documento oficial reconoció formalmente la independencia por parte del Virrey Juan O'Donojú?":
    "Which official document formally recognized independence by Viceroy Juan O'Donojú?",
  'Los Tratados de Córdoba': 'The Treaties of Córdoba',
  'El Plan de Iguala': 'The Plan of Iguala',
  'El Tratado de Guadalupe Hidalgo': 'The Treaty of Guadalupe Hidalgo',
  'Las Leyes de Reforma': 'The Reform Laws',

  // Mesoamérica (seed.ts)
  '¿Cuál civilización es conocida tradicionalmente como la "Cultura Madre" de Mesoamérica?':
    'Which civilization is traditionally known as the "Mother Culture" of Mesoamerica?',
  'Los Olmecas, establecidos en Veracruz y Tabasco hacia el 1500 a.C.':
    'The Olmecs, established in Veracruz and Tabasco around 1500 BCE.',
  'Cultura Olmeca': 'Olmec Culture',
  'Cultura Mexica': 'Mexica Culture',
  'Cultura Tolteca': 'Toltec Culture',
  'Cultura Purépecha': 'Purépecha Culture',

  '¿En qué año se fundó la gran México-Tenochtitlan según las crónicas históricas?':
    'In what year was the great city of Mexico-Tenochtitlan founded according to historical chronicles?',
  'En el año 1325 (2 Casa en el calendario mexica), sobre un islote del lago de Texcoco.':
    'In the year 1325 (2 House in the Mexica calendar), on an islet in Lake Texcoco.',
  '1325 d.C.': '1325 CE',
  '1492 d.C.': '1492 CE',
  '900 a.C.': '900 BCE',
  '1521 d.C.': '1521 CE',

  '¿Qué civilización mesoamericana utilizó de manera formal el concepto matemático del cero?':
    'Which Mesoamerican civilization formally used the mathematical concept of zero?',
  'Los Mayas contaban con un sistema vigesimal posicional que incluía el cero representado por un caracol.':
    'The Maya had a positional vigesimal system that included zero represented by a shell.',
  'La civilización Maya': 'The Maya civilization',
  'Los Teotihuacanos': 'The Teotihuacans',
  'Los Zapotecas': 'The Zapotecs',
  'Los Chichimecas': 'The Chichimecs',

  // Tradiciones
  '¿Qué papel cumple la flor de cempasúchil en la tradición de las ofrendas?':
    'What role does the marigold flower (cempasúchil) play in the tradition of offering altars?',
  'Su color vibrante y fragancia marcan el sendero que guía a las almas hasta su altar.':
    'Its vibrant color and fragrance mark the path that guides souls to their altar.',
  'Guiar a los espíritus con su color y aroma': 'Guide spirits with its color and aroma',
  'Espantar a los malos espíritus': 'Scare away evil spirits',
  'Servir exclusivamente como adorno estético': 'Serve solely as an aesthetic ornament',
  'Representar la riqueza material': 'Represent material wealth',

  '¿Qué elemento del altar de muertos simboliza la purificación del alma?':
    'Which element of the Day of the Dead altar symbolizes the purification of the soul?',
  'La sal es el elemento purificador para que el cuerpo no se corrompa en el viaje.':
    'Salt is the purifying element so the soul and body are protected on their journey.',
  'La sal': 'Salt',
  'El agua': 'Water',
  'El cempasúchil': 'Marigold (cempasúchil)',
  'El pan de muerto': 'Pan de muerto',

  '¿De qué estado de la República es originaria la máxima fiesta de la Guelaguetza?':
    'Which Mexican state is the origin of the grand Guelaguetza festival?',
  'Oaxaca, celebrada cada mes de julio en los Lunes del Cerro.':
    'Oaxaca, celebrated every July during Mondays on the Hill.',
  'Oaxaca': 'Oaxaca',
  'Yucatán': 'Yucatán',
  'Michoacán': 'Michoacán',
  'Jalisco': 'Jalisco',

  '¿Qué representan los relieves en cruz que adornan el tradicional pan de muerto?':
    'What do the cross-shaped reliefs decorating traditional pan de muerto represent?',
  'Simulan los huesos del difunto y las lágrimas derramadas por los que partieron.':
    'They symbolize the bones of the deceased and the tears shed for those who passed away.',
  'Los huesos del difunto y las lágrimas derramadas': 'The bones of the deceased and tears shed',
  'Las 4 estaciones del año': 'The 4 seasons of the year',
  'Los cuatro puntos cardinales prehispánicos': 'The four pre-Hispanic cardinal directions',
  'Espigas de trigo colonial': 'Colonial wheat stalks',

  // Gastronomía
  '¿En qué año fue reconocida la Gastronomía Tradicional Mexicana como Patrimonio Cultural Inmaterial por la UNESCO?':
    'In what year was Traditional Mexican Gastronomy recognized as Intangible Cultural Heritage by UNESCO?',
  'En noviembre de 2010 en Nairobi, Kenia, destacando el paradigma de Michoacán.':
    'In November 2010 in Nairobi, Kenya, highlighting the Michoacán paradigm.',

  '¿Qué ingrediente alcalino se añade al agua durante la nixtamalización del maíz?':
    'Which alkaline ingredient is added to water during corn nixtamalization?',
  'Hidróxido de calcio (cal viva apagada o ceniza de leña), que ablanda el grano y libera la niacina.':
    'Calcium hydroxide (slaked lime or wood ash), which softens the kernel and releases niacin.',
  'Cal viva / hidróxido de calcio': 'Slaked lime / calcium hydroxide',
  'Bicarbonato de sodio': 'Sodium bicarbonate',
  'Sal de mar molida': 'Ground sea salt',
  'Vinagre de caña': 'Cane vinegar',

  // Arte
  '¿Quiénes integran la célebre tríada conocida como "Los Tres Grandes" del muralismo mexicano?':
    'Who make up the famous triad known as "The Big Three" of Mexican muralism?',
  'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros.':
    'Diego Rivera, José Clemente Orozco, and David Alfaro Siqueiros.',
  'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros':
    'Diego Rivera, José Clemente Orozco, and David Alfaro Siqueiros',
  'Rufino Tamayo, Frida Kahlo y Saturnino Herrán': 'Rufino Tamayo, Frida Kahlo, and Saturnino Herrán',
  'Dr. Atl, José María Velasco y Joaquín Clausell': 'Dr. Atl, José María Velasco, and Joaquín Clausell',
  'José Luis Cuevas, Manuel Felguérez y Vicente Rojo': 'José Luis Cuevas, Manuel Felguérez, and Vicente Rojo',

  '¿Quién fue el artesano cartonero que soñó y bautizó por primera vez a los "Alebrijes"?':
    'Who was the papier-mâché artisan who first dreamed up and named the "Alebrijes"?',
  'Pedro Linares López en la Ciudad de México hacia finales de la década de 1930.':
    'Pedro Linares López in Mexico City in the late 1930s.',

  // Programación
  '¿Cuál es la complejidad temporal en el peor caso de una búsqueda binaria sobre un array ordenado?':
    'What is the worst-case time complexity of a binary search on a sorted array?',
  'La búsqueda binaria divide el espacio a la mitad en cada iteración, resultando en O(log n).':
    'Binary search halves the search space on each iteration, resulting in O(log n).',

  '¿Qué principio de SOLID dicta que las clases deben estar abiertas para extensión pero cerradas para modificación?':
    'Which SOLID principle states that classes should be open for extension but closed for modification?',
  'Open/Closed Principle (OCP) permite agregar nueva funcionalidad sin alterar el código existente.':
    'The Open/Closed Principle (OCP) allows adding new functionality without modifying existing code.',
  'Principio Open/Closed (OCP)': 'Open/Closed Principle (OCP)',
  'Principio de Responsabilidad Única (SRP)': 'Single Responsibility Principle (SRP)',
  'Segregación de Interfaces (ISP)': 'Interface Segregation Principle (ISP)',
  'Inversión de Dependencias (DIP)': 'Dependency Inversion Principle (DIP)',

  'En bases de datos relacionales, ¿qué propiedad de ACID garantiza el principio de "todo o nada" en una transacción?':
    'In relational databases, which ACID property guarantees the "all-or-nothing" principle in a transaction?',
  'La Atomicidad asegura que todas las operaciones de la transacción se apliquen o ninguna lo haga.':
    'Atomicity ensures that either all operations in the transaction are applied or none of them are.',
  'Atomicidad (Atomicity)': 'Atomicity',
  'Consistencia (Consistency)': 'Consistency',
  'Aislamiento (Isolation)': 'Isolation',
  'Durabilidad (Durability)': 'Durability',

  // Teología
  '¿En qué idiomas originales fueron redactados los textos canónicos bíblicos?':
    'In which original languages were the canonical biblical texts written?',
  'El Antiguo Testamento en hebreo clásico con partes en arameo; el Nuevo Testamento en griego koiné.':
    'The Old Testament in classical Hebrew with parts in Aramaic; the New Testament in Koine Greek.',
  'Hebreo y Arameo (Antiguo) y Griego Koiné (Nuevo)': 'Hebrew and Aramaic (Old) and Koine Greek (New)',
  'Latín clásico (Antiguo) y Griego ático (Nuevo)': 'Classical Latin (Old) and Attic Greek (New)',
  'Siríaco (Antiguo) y Copto antiguo (Nuevo)': 'Syriac (Old) and Old Coptic (New)',
  'Latín de la Vulgata en ambos testamentos': 'Vulgate Latin in both testaments',

  '¿Qué concilio ecuménico convocado en el año 325 d.C. definió la doctrina de la consustancialidad (homoousios)?':
    'Which ecumenical council convened in 325 CE defined the doctrine of consubstantiality (homoousios)?',
  'El Primer Concilio de Nicea, convocado bajo el mandato del emperador Constantino I.':
    'The First Council of Nicaea, convened under Emperor Constantine I.',
  'Primer Concilio de Nicea (325 d.C.)': 'First Council of Nicaea (325 CE)',
  'Concilio de Calcedonia (451 d.C.)': 'Council of Chalcedon (451 CE)',
  'Concilio de Éfeso (431 d.C.)': 'Council of Ephesus (431 CE)',
  'Concilio de Trento (1545 d.C.)': 'Council of Trent (1545 CE)',
  'Segundo Concilio de Constantinopla (553 d.C.)': 'Second Council of Constantinople (553 CE)',

  '¿Quién fue el célebre teólogo escolástico del siglo XIII autor de la monumental "Summa Theologiae"?':
    'Who was the renowned 13th-century scholastic theologian who authored the monumental "Summa Theologiae"?',
  '¿Quién fue el insigne teólogo y filósofo del siglo XIII autor de la obra magna "Summa Theologiae"?':
    'Who was the distinguished 13th-century theologian and philosopher who authored the magnum opus "Summa Theologiae"?',
  'Santo Tomás de Aquino, Doctor Angélico de la Iglesia.':
    'Saint Thomas Aquinas, Angelic Doctor of the Church.',
  'Santo Tomás de Aquino, Doctor Angélico y máximo exponente de la teología escolástica.':
    'Saint Thomas Aquinas, Angelic Doctor and foremost exponent of scholastic theology.',
  'Santo Tomás de Aquino': 'Saint Thomas Aquinas',
  'San Agustín de Hipona': 'Saint Augustine of Hippo',
  'San Anselmo de Canterbury': 'Saint Anselm of Canterbury',
  'Guillermo de Ockham': 'William of Ockham',
  'Juan Duns Escoto': 'John Duns Scotus',

  'En la Reforma Protestante del siglo XVI, ¿cuál de las "Cinco Solas" postula que las Escrituras son la única norma infalible de fe y conducta?':
    'In the 16th-century Protestant Reformation, which of the "Five Solas" states that Scripture is the sole infallible rule of faith and practice?',
  'Sola Scriptura afirma la autoridad primordial y suficiente de la Biblia.':
    'Sola Scriptura affirms the supreme and sufficient authority of the Bible.',

  // Medicina
  '¿Cuál es el marcapasos fisiológico natural del corazón humano responsable de originar el impulso eléctrico cardíaco?':
    'What is the natural physiological pacemaker of the human heart responsible for originating the cardiac electrical impulse?',
  'El nodo sinoauricular (nodo SA), ubicado en la pared de la aurícula derecha, posee la mayor frecuencia intrínseca de despolarización.':
    'The sinoatrial node (SA node), located in the wall of the right atrium, has the highest intrinsic depolarization rate.',
  'Nodo Sinoauricular (Nodo SA)': 'Sinoatrial Node (SA Node)',
  'Nodo Auriculoventricular (Nodo AV)': 'Atrioventricular Node (AV Node)',
  'Haz de His': 'Bundle of His',
  'Fibras de Purkinje': 'Purkinje Fibers',

  'En farmacología clínica, ¿qué parámetro describe el tiempo necesario para que la concentración plasmática de un fármaco disminuya en un 50%?':
    'In clinical pharmacology, which parameter describes the time required for the plasma concentration of a drug to decrease by 50%?',
  'La vida media de eliminación (t1/2) es fundamental para determinar el intervalo de dosificación y el tiempo para alcanzar el estado de equilibrio estacionario.':
    'Elimination half-life (t1/2) is essential for determining the dosing interval and the time to reach steady state.',
  'Vida media de eliminación (t1/2)': 'Elimination half-life (t1/2)',
  'Biodisponibilidad (F)': 'Bioavailability (F)',
  'Volumen de distribución (Vd)': 'Volume of distribution (Vd)',
  'Aclaramiento renal (Cl)': 'Renal clearance (Cl)',

  '¿Cuál de los siguientes pares craneales provee la inervación parasimpática principal a las vísceras torácicas y a la mayor parte del tracto digestivo?':
    'Which of the following cranial nerves provides the primary parasympathetic innervation to the thoracic viscera and most of the digestive tract?',
  'El nervio vago (X par craneal) es el principal componente del sistema nervioso parasimpático que inerva corazón, pulmones y tracto digestivo.':
    'The vagus nerve (cranial nerve X) is the main component of the parasympathetic nervous system innervating the heart, lungs, and digestive tract.',
  'El nervio vago (X par craneal) es el principal componente del sistema nervioso parasimpático que inerva corazón, pulmones y tracto digestivo hasta el colon transverso.':
    'The vagus nerve (cranial nerve X) is the main component of the parasympathetic nervous system innervating the heart, lungs, and digestive tract up to the transverse colon.',
  'Nervio Vago (Par Craneal X)': 'Vagus Nerve (Cranial Nerve X)',
  'Nervio Glosofaríngeo (Par Craneal IX)': 'Glossopharyngeal Nerve (Cranial Nerve IX)',
  'Nervio Trigémino (Par Craneal V)': 'Trigeminal Nerve (Cranial Nerve V)',
  'Nervio Hipogloso (Par Craneal XII)': 'Hypoglossal Nerve (Cranial Nerve XII)',

  'En gasometría arterial, ¿qué alteración del equilibrio ácido-base se caracteriza primariamente por una disminución del bicarbonato plasmático (HCO3-) con pH bajo?':
    'In arterial blood gas analysis, which acid-base disorder is primarily characterized by decreased plasma bicarbonate (HCO3-) with a low pH?',
  'La acidosis metabólica se define por una concentración de HCO3- sérico disminuida (< 22 mEq/L) y un pH arterial bajo (< 7.35).':
    'Metabolic acidosis is defined by a decreased serum HCO3- concentration (< 22 mEq/L) and a low arterial pH (< 7.35).',
  'Acidosis metabólica': 'Metabolic acidosis',
  'Acidosis respiratoria': 'Respiratory acidosis',
  'Alcalosis metabólica': 'Metabolic alkalosis',
  'Alcalosis respiratoria': 'Respiratory alkalosis',

  '¿Cuál es la proteína plasmática más abundante sintetizada por el hígado, responsable de mantener la presión oncótica coloidosmótica intravascular?':
    'What is the most abundant plasma protein synthesized by the liver, responsible for maintaining intravascular colloid osmotic (oncotic) pressure?',
  'La albúmina representa aproximadamente el 50-60% de las proteínas plasmáticas totales y es la principal responsable del mantenimiento de la presión oncótica.':
    'Albumin accounts for approximately 50–60% of total plasma proteins and is primarily responsible for maintaining oncotic pressure.',
  // ── Categorías (variantes de BD) ────────────────────────────────────────────
  'Aprende sobre los eventos más importantes de la historia mexicana, desde la época prehispánica hasta la actualidad.':
    'Learn about the most important events in Mexican history, from the pre-Hispanic era to the present day.',
  'Descubre las ricas tradiciones y costumbres del pueblo mexicano a lo largo del territorio nacional.':
    'Discover the rich traditions and customs of the Mexican people across the country.',
  'Conoce las expresiones artísticas de México: muralismo, artesanías, música, danza y más.':
    'Explore Mexico’s artistic expressions: muralism, crafts, music, dance, and more.',
  'Explora la deliciosa y variada gastronomía de México, Patrimonio Cultural Inmaterial de la Humanidad.':
    'Explore the delicious and diverse gastronomy of Mexico, UNESCO Intangible Cultural Heritage.',
  'Módulo exclusivo Admin: Algoritmos, arquitecturas, principios SOLID y desarrollo web.':
    'Admin Exclusive Module: Algorithms, architectures, SOLID principles, and web development.',
  'Módulo exclusivo Admin: Gramática avanzada, modismos idiomáticos y vocabulario técnico.':
    'Admin Exclusive Module: Advanced grammar, idioms, and technical vocabulary.',
  'Módulo exclusivo Admin: Historia bíblica, concilios ecuménicos, teología sistemática y filosofía.':
    'Admin Exclusive Module: Biblical history, ecumenical councils, systematic theology, and philosophy.',
  'Módulo exclusivo Admin: Fisiología, farmacología clínica, anatomía y medicina interna.':
    'Admin Exclusive Module: Physiology, clinical pharmacology, anatomy, and internal medicine.',

  // ── Insignias (variantes de BD) ─────────────────────────────────────────────
  'Completaste tu primer cuestionario': 'You completed your first quiz',
  'Maestro Trivia': 'Trivia Master',
  'Obtuviste 100% en 5 cuestionarios': 'You scored 100% on 5 quizzes',
  'Completaste cuestionarios de las 4 áreas culturales': 'You completed quizzes across all 4 cultural areas',
  'Racha de 7 días': '7-Day Streak',
  'Usaste la plataforma 7 días seguidos': 'You used the platform 7 days in a row',

  // ── Lecciones (variantes de BD) ─────────────────────────────────────────────
  'La Independencia de México': 'Mexican Independence',
  'Conoce cómo México logró su independencia de España entre 1810 y 1821.':
    'Learn how Mexico achieved its independence from Spain between 1810 and 1821.',
  [`La Guerra de Independencia de México fue un conflicto armado que se desarrolló de 1810 a 1821...
      
El movimiento inició el 16 de septiembre de 1810 con el llamado "Grito de Independencia" del cura Miguel Hidalgo y Costilla en la ciudad de Dolores, Guanajuato.

Los principales líderes del movimiento fueron Miguel Hidalgo, José María Morelos, Ignacio Allende y Vicente Guerrero, entre otros.

Finalmente, el 27 de septiembre de 1821, el Ejército Trigarante, comandado por Agustín de Iturbide, entró triunfante a la Ciudad de México, consumando la independencia.`]: `The Mexican War of Independence was an armed conflict that took place from 1810 to 1821.

The movement began on September 16, 1810, with the "Cry of Independence" by priest Miguel Hidalgo y Costilla in the town of Dolores, Guanajuato.

The main leaders of the movement were Miguel Hidalgo, José María Morelos, Ignacio Allende, and Vicente Guerrero, among others.

Finally, on September 27, 1821, the Army of the Three Guarantees, commanded by Agustín de Iturbide, entered Mexico City in triumph, consummating independence.`,

  'El Mole: Joya de la Gastronomía Mexicana': 'Mole: Jewel of Mexican Gastronomy',
  'Descubre la historia y variedades del mole, uno de los platillos más emblemáticos de México.':
    'Discover the history and varieties of mole, one of Mexico’s most iconic dishes.',
  [`El mole es uno de los platillos más representativos de la gastronomía mexicana...

Existen más de 300 variedades de mole en México, siendo los más conocidos el mole negro de Oaxaca y el mole poblano.

El mole poblano, según la tradición, fue creado en el Convento de Santa Catalina de Siena en Puebla durante el siglo XVII.

Sus ingredientes principales incluyen chiles secos, chocolate, especias, ajonjolí y otros elementos que se tuestan y muelen juntos.`]: `Mole is one of the most representative dishes of Mexican gastronomy.

There are more than 300 varieties of mole in Mexico, with Oaxacan black mole and mole poblano being the best known.

According to tradition, mole poblano was created at the Convent of Santa Catalina de Siena in Puebla during the 17th century.

Its main ingredients include dried chilies, chocolate, spices, sesame seeds, and other elements that are toasted and ground together.`,

  // ── Cuestionarios, Preguntas, Opciones y Explicaciones (variantes de BD) ────
  'Historia de la Independencia de México': 'History of Mexican Independence',
  'Pon a prueba tus conocimientos sobre la Guerra de Independencia de México.':
    'Test your knowledge about the Mexican War of Independence.',
  'Los Tratados de Córdoba, firmados el 24 de agosto de 1821 en Veracruz.':
    'The Treaties of Córdoba, signed on August 24, 1821 in Veracruz.',

  '¿Qué platillo poblano tradicional fue servido a Agustín de Iturbide para conmemorar los colores de la bandera?':
    'Which traditional Pueblan dish was served to Agustín de Iturbide to commemorate the colors of the flag?',
  'Los Chiles en Nogada, creados por monjas agustinas poblanas con perejil, nogada y granada.':
    'Chiles en Nogada, created by Pueblan Augustinian nuns with parsley, walnut sauce (nogada), and pomegranate.',
  'Los Chiles en Nogada': 'Chiles en Nogada',
  'El Pozole verde': 'Green Pozole',
  'Las Enchiladas suizas': 'Swiss Enchiladas',
  'El Pipián rojo': 'Red Pipián',

  '¿Cuántos moles emblemáticos se conocen tradicionalmente en el estado de Oaxaca?':
    'How many emblematic moles are traditionally known in the state of Oaxaca?',
  'Los famosos "7 moles de Oaxaca": negro, amarillo, coloradito, verde, rojo, chichilo y manchamanteles.':
    'The famous "7 moles of Oaxaca": black, yellow, coloradito, green, red, chichilo, and manchamanteles.',
  '7 moles': '7 moles',
  '3 moles': '3 moles',
  '12 moles': '12 moles',
  '5 moles': '5 moles',

  '¿En qué icónico edificio de Guadalajara se encuentra el mural "El Hombre en Llamas" de Orozco?':
    'In which iconic building in Guadalajara is Orozco’s mural "The Man of Fire" located?',
  'En la cúpula central de la capilla mayor del Hospicio Cabañas (Patrimonio UNESCO).':
    'In the central dome of the main chapel at Hospicio Cabañas (UNESCO World Heritage).',
  'Teatro Degollado': 'Degollado Theater',
  'Palacio de Bellas Artes': 'Palace of Fine Arts',
  'Museo Nacional de Antropología': 'National Museum of Anthropology',

  '¿Qué tipo de cerámica mexicana cuenta con Denominación de Origen en Puebla y Tlaxcala?':
    'Which type of Mexican pottery holds a Designation of Origin in Puebla and Tlaxcala?',
  'La Talavera, producida bajo estrictas normas artesanales de tradición novohispana.':
    'Talavera, produced under strict artisanal standards from New Spain tradition.',
  'Barro negro': 'Black clay (barro negro)',
  'Barro canelo': 'Cinnamon clay (barro canelo)',
  'Mayólica guanajuatense': 'Guanajuato majolica',

  'Cuestionario de nivel avanzado exclusivo para administradores sobre desarrollo, algoritmos y buenas prácticas.':
    'Admin-exclusive advanced quiz on software development, algorithms, and best practices.',
  'La búsqueda binaria divide el espacio de búsqueda a la mitad en cada paso, resultando en O(log n).':
    'Binary search halves the search space at each step, resulting in O(log n).',
  '¿Qué principio de SOLID establece que los módulos de alto nivel no deben depender de módulos de bajo nivel, sino de abstracciones?':
    'Which SOLID principle states that high-level modules should not depend on low-level modules, but on abstractions?',
  'El Principio de Inversión de Dependencias (Dependency Inversion Principle - DIP).':
    'The Dependency Inversion Principle (DIP).',
  'Sustitución de Liskov (LSP)': 'Liskov Substitution (LSP)',
  'La Atomicidad (Atomicity) garantiza el principio de todo o nada en una transacción.':
    'Atomicity guarantees the all-or-nothing principle in a transaction.',
  'En JavaScript moderno, ¿cuál es la diferencia clave entre let y const frente a var en cuanto a su ámbito (scope)?':
    'In modern JavaScript, what is the key difference between let/const and var regarding scope?',
  'let y const tienen ámbito de bloque ({ }), mientras que var tiene ámbito de función o global.':
    'let and const are block-scoped ({ }), whereas var is function-scoped or global-scoped.',
  'let y const tienen ámbito de bloque, mientras que var tiene ámbito de función':
    'let and const are block-scoped, whereas var is function-scoped',
  'var no sufre de hoisting mientras que let y const sí': 'var is not hoisted whereas let and const are',
  'const permite reasignar tipos primitivos pero no arrays': 'const allows reassigning primitives but not arrays',
  'No existe ninguna diferencia en runtime moderno': 'There is no difference in modern runtimes',

  'Evaluación exclusiva para administradores sobre gramática de nivel C1/C2 y expresiones idiomáticas.':
    'Admin-exclusive assessment on C1/C2 grammar and idiomatic expressions.',
  'Cuestionario exclusivo para administradores sobre lenguas bíblicas, concilios ecuménicos y teología sistemática.':
    'Admin-exclusive quiz on biblical languages, ecumenical councils, and systematic theology.',
  '¿En qué idiomas originales se escribieron predominantemente los libros canónicos del Antiguo y Nuevo Testamento?':
    'In which original languages were the canonical books of the Old and New Testaments predominantly written?',
  'El Antiguo Testamento en hebreo clásico (con fragmentos en arameo) y el Nuevo Testamento en griego koiné.':
    'The Old Testament in classical Hebrew (with Aramaic fragments) and the New Testament in Koine Greek.',
  'Solo en Latín Vulgata': 'Only in Vulgate Latin',
  'El Primer Concilio de Nicea, convocado bajo el emperador Constantino I.':
    'The First Council of Nicaea, convened under Emperor Constantine I.',

  [`### Significado Zapoteco
La palabra Guelaguetza proviene del vocablo zapoteco guendalezaa, que significa "ofrenda, presente o cumplimiento"; encarna la práctica comunitaria de ayudarse mutuamente en momentos importantes.

### La Celebración en el Cerro del Fortín
Se lleva a cabo durante los dos lunes siguientes al 16 de julio (excepto si coincide con el 18 de julio, aniversario luctuoso de Benito Juárez). Las delegaciones de las 8 regiones de Oaxaca (Cañada, Costa, Istmo, Mixteca, Papaloapan, Sierra Sur, Sierra Norte y Valles Centrales) presentan:
- La Danza de la Pluma (conquista y cosmovisión indígena).
- El Baile Flor de Piña (representativo del Papaloapan y Tuxtepec).
- Los sones y chilenas de la Costa y los alegres sones istmeños acompañados de la Sandunga.`]: `### Zapotec Meaning
The word Guelaguetza comes from the Zapotec term guendalezaa, meaning "offering, gift, or fulfillment"; it embodies the communal practice of mutual aid during important moments.

### Celebration on Cerro del Fortín
Held on the two Mondays following July 16 (unless it coincides with July 18, the anniversary of Benito Juárez's passing), delegations from the 8 regions of Oaxaca (Cañada, Costa, Istmo, Mixteca, Papaloapan, Sierra Sur, Sierra Norte, and Valles Centrales) perform:
- The Feather Dance (Danza de la Pluma), depicting the conquest and indigenous worldview.
- The Flor de Piña Dance, representative of Papaloapan and Tuxtepec.
- Coastal sones and chilenas, and lively Isthmus melodies accompanied by La Sandunga.`,

  // ── Fin de traducciones ─────────────────────────────────────────────────────
  'Albúmina sérica': 'Serum albumin',
  'Fibrinógeno': 'Fibrinogen',
  'Inmunoglobulina G (IgG)': 'Immunoglobulin G (IgG)',
  'Transferrina': 'Transferrin',
};

export function translateContentText(text: string | null | undefined, language: Language): string {
  if (!text) return '';
  if (language !== 'en') return text;
  if (ES_TO_EN_CONTENT[text]) return ES_TO_EN_CONTENT[text];
  const trimmed = text.trim();
  if (ES_TO_EN_CONTENT[trimmed]) return ES_TO_EN_CONTENT[trimmed];
  const withoutBold = trimmed.replace(/\*\*/g, '');
  if (ES_TO_EN_CONTENT[withoutBold]) return ES_TO_EN_CONTENT[withoutBold];
  const withoutMarkdownEmphasis = trimmed.replace(/\*/g, '');
  if (ES_TO_EN_CONTENT[withoutMarkdownEmphasis]) return ES_TO_EN_CONTENT[withoutMarkdownEmphasis];
  return text;
}

export function localizeCategory(category: Category, language: Language): Category {
  if (language !== 'en') return category;
  return {
    ...category,
    name: translateContentText(category.name, language),
    description: translateContentText(category.description, language),
  };
}

export function localizeLesson(lesson: Lesson, language: Language): Lesson {
  if (language !== 'en') return lesson;
  return {
    ...lesson,
    title: translateContentText(lesson.title, language),
    summary: lesson.summary ? translateContentText(lesson.summary, language) : lesson.summary,
    content: translateContentText(lesson.content, language),
    category: lesson.category
      ? {
          ...lesson.category,
          name: translateContentText(lesson.category.name, language),
        }
      : lesson.category,
  };
}

export function localizeQuiz(quiz: Quiz, language: Language): Quiz {
  if (language !== 'en') return quiz;
  return {
    ...quiz,
    title: translateContentText(quiz.title, language),
    description: translateContentText(quiz.description, language),
    category: quiz.category
      ? {
          ...quiz.category,
          name: translateContentText(quiz.category.name, language),
        }
      : quiz.category,
    questions: quiz.questions?.map((q) => ({
      ...q,
      text: translateContentText(q.text, language),
      explanation: q.explanation ? translateContentText(q.explanation, language) : q.explanation,
      options: q.options.map((o) => ({
        ...o,
        text: translateContentText(o.text, language),
      })),
    })),
  };
}

export function localizeCheckAnswer(res: CheckAnswerResponse, language: Language): CheckAnswerResponse {
  if (language !== 'en') return res;
  return {
    ...res,
    explanation: res.explanation ? translateContentText(res.explanation, language) : res.explanation,
  };
}

export function localizeSubmitQuizResponse(
  res: SubmitQuizResponse,
  language: Language,
): SubmitQuizResponse {
  if (language !== 'en') return res;
  return {
    ...res,
    review: res.review?.map((item: QuizReviewItem) => ({
      ...item,
      questionText: translateContentText(item.questionText, language),
      selectedAnswer: item.selectedAnswer ? translateContentText(item.selectedAnswer, language) : null,
      correctAnswer: item.correctAnswer ? translateContentText(item.correctAnswer, language) : null,
      explanation: item.explanation ? translateContentText(item.explanation, language) : null,
    })),
  };
}

export function localizeProgress(progress: UserProgress, language: Language): UserProgress {
  if (language !== 'en') return progress;
  return {
    ...progress,
    badges: progress.badges?.map((b) => ({
      ...b,
      badge: {
        ...b.badge,
        name: translateContentText(b.badge.name, language),
        description: translateContentText(b.badge.description, language),
      },
    })),
  };
}
