export function initPortalApp() {
/* =====================================================================
       CURRICULUM & 3D MODEL METADATA (merged from Vibhi Smart Lab folder)
       ===================================================================== */
    const SUBJECT_SUBITEMS = [
      { id: 'Physics',   key: 'phys', label: 'Physics',   icon: 'atom'  },
      { id: 'Chemistry', key: 'chem', label: 'Chemistry', icon: 'flask' },
      { id: 'Biology',   key: 'bio',  label: 'Biology',   icon: 'leaf'  },
      { id: 'Math Lab',  key: 'math', label: 'Math Lab',  icon: 'math'  },
      { id: 'Geography', key: 'geo',  label: 'Geography', icon: 'globe' },
    ];

    const SUBJ_TO_KEY = {
      'Physics': 'phys',
      'Chemistry': 'chem',
      'Biology': 'bio',
      'Math Lab': 'math',
      'Geography': 'geo'
    };

    const KEY_TO_SUBJ = {
      phys: 'Physics',
      chem: 'Chemistry',
      bio: 'Biology',
      math: 'Math Lab',
      geo: 'Geography'
    };

    const NAV_ITEMS = [
      { id: 'Home', label: 'Home', icon: 'home' },
      { id: 'ClassHierarchy', label: 'Class', icon: 'class', expandable: true },
      { id: '3D Lab', label: '3D Lab', icon: 'cube' },
      { id: 'AI Tutor', label: 'AI Tutor', icon: 'chat' },
      { id: 'Quizzes', label: 'Quizzes', icon: 'check' },
      { id: 'My Progress', label: 'My Progress', icon: 'progress' },
      { id: 'Bookmarks', label: 'Bookmarks', icon: 'bookmark' },
      { id: 'Achievements', label: 'Achievements', icon: 'trophy' },
    ];

    const DIRECT_PAGE_LINKS = [
      { id: 'home', hash: '#home', config: { activeNav: 'Home', classMenuOpen: false, classSelectedInMenu: false, subjectsMenuOpen: false, selectedClass: 10, selectedSubject: 'Physics', viewStep: 'home' } },
      { id: 'class-names', hash: '#class-names', config: { activeNav: 'Home', classMenuOpen: true, classSelectedInMenu: false, subjectsMenuOpen: false, selectedClass: 10, selectedSubject: 'Physics', viewStep: 'class-list' } },
      { id: 'class-options', hash: '#class-options', config: { activeNav: 'Home', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: false, selectedClass: 10, selectedSubject: 'Physics', viewStep: 'class-options' } },
      { id: 'subject-names', hash: '#subject-names', config: { activeNav: 'Home', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: true, selectedClass: 10, selectedSubject: 'Physics', viewStep: 'subject-names' } },
      { id: 'physics', hash: '#physics', config: { activeNav: 'Physics', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: true, selectedClass: 10, selectedSubject: 'Physics', viewStep: 'subject-diagrams' } },
      { id: 'chemistry', hash: '#chemistry', config: { activeNav: 'Chemistry', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: true, selectedClass: 10, selectedSubject: 'Chemistry', viewStep: 'subject-diagrams' } },
      { id: 'biology', hash: '#biology', config: { activeNav: 'Biology', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: true, selectedClass: 10, selectedSubject: 'Biology', viewStep: 'subject-diagrams' } },
      { id: 'math-lab', hash: '#math-lab', config: { activeNav: 'Math Lab', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: true, selectedClass: 10, selectedSubject: 'Math Lab', viewStep: 'subject-diagrams' } },
      { id: 'geography', hash: '#geography', config: { activeNav: 'Geography', classMenuOpen: true, classSelectedInMenu: true, subjectsMenuOpen: true, selectedClass: 10, selectedSubject: 'Geography', viewStep: 'subject-diagrams' } },
      { id: '3d-lab', hash: '#3d-lab', config: { activeNav: '3D Lab', classMenuOpen: false, classSelectedInMenu: false, subjectsMenuOpen: false, selectedClass: 10, selectedSubject: 'Biology', viewStep: 'nav-option' } },
      { id: 'quizzes', hash: '#quizzes', config: { activeNav: 'Quizzes', classMenuOpen: false, classSelectedInMenu: false, subjectsMenuOpen: false, selectedClass: 10, selectedSubject: 'Physics', viewStep: 'nav-option' } },
    ];

    const CLASSES = [
      { num: 6,  label: 'Class 6',  sub: '5 subjects', iconBg: 'bg-orange-50',  iconColor: 'text-orange-500',  iconType: 'book' },
      { num: 7,  label: 'Class 7',  sub: '5 subjects', iconBg: 'bg-teal-50',    iconColor: 'text-teal-500',    iconType: 'flask' },
      { num: 8,  label: 'Class 8',  sub: '5 subjects', iconBg: 'bg-rose-50',    iconColor: 'text-rose-500',    iconType: 'magnet' },
      { num: 9,  label: 'Class 9',  sub: '5 subjects', iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600', iconType: 'telescope' },
      { num: 10, label: 'Class 10', sub: '5 subjects', iconBg: 'bg-amber-50',   iconColor: 'text-amber-500',   iconType: 'trophy' },
    ];

    /* 3D module cards per subject (each maps to a real 3D snapshot & preset in the Three.js engine) */
    const SUBJECT_MODULES = {
      'Physics': [
        { title: 'Projectile Motion (45°)', subtitle: 'Maximum horizontal range & parabola', preset: '45', badge: '3D Lab' },
        { title: '30° vs 60° Trajectories', subtitle: 'Complementary angles share range', preset: 'compare', badge: 'Compare' },
        { title: 'Grid Range & Height Lab', subtitle: 'Measure height, range & flight time', preset: 'overhead', badge: 'Practical' },
      ],
      'Chemistry': [
        { title: 'Water Molecule (H₂O)', subtitle: 'Bent shape · Bond angle 104.5°', preset: 'water', badge: '3D Model' },
        { title: 'Methane Molecule (CH₄)', subtitle: 'Tetrahedral · Bond angle 109.5°', preset: 'methane', badge: '3D Model' },
        { title: 'Carbon Dioxide (CO₂)', subtitle: 'Linear 180° · Space-fill atomic view', preset: 'co2_space', badge: 'Space-Fill' },
      ],
      'Biology': [
        { title: 'Animal Cell Structure', subtitle: 'Membrane, nucleus & all organelles', preset: 'whole', badge: '3D Model' },
        { title: 'Cell Cut-Open View', subtitle: 'Slice inside to inspect nucleus & ER', preset: 'cut', badge: 'Cut-Open' },
        { title: 'Organelles Close-Up', subtitle: 'Mitochondria, Golgi & lysosomes', preset: 'close', badge: 'Detail' },
      ],
      'Math Lab': [
        { title: '3D Cube & Edges', subtitle: '6 faces, 12 edges, 8 vertices · 6a²', preset: 'cube', badge: 'Solid' },
        { title: 'Cone & Cylinder Volumes', subtitle: 'Cone = ⅓ cylinder volume · πr²h', preset: 'cone', badge: '3D Model' },
        { title: 'Square Pyramid Wireframe', subtitle: 'Inspect edges & slant geometry', preset: 'pyr_wire', badge: 'Wireframe' },
      ],
      'Geography': [
        { title: 'Tilted Earth Globe (23.5°)', subtitle: 'Equator, latitudes & longitudes', preset: 'globe', badge: '3D Globe' },
        { title: 'India & Tropic of Cancer', subtitle: '23.5°N passes through 8 states', preset: 'india', badge: 'Focus' },
        { title: 'Prime Meridian & Poles', subtitle: '0° longitude & hemisphere axis', preset: 'meridian', badge: 'Axis View' },
      ],
    };

    /* Rich chapter content from Vibhi Smart Lab data.js */
    const CURRICULUM = {
      'Biology': {
        chapterTitle: 'Cell: The Fundamental Unit',
        chapterMeta: 'NCERT/SCERT • Animal & Plant Cell',
        notes: [
          ['h', 'What is a cell?'],
          ['p', 'The cell is the basic structural and functional unit of life. Robert Hooke first saw cells in a thin slice of cork in 1665.'],
          ['ul', [
            'Leeuwenhoek first saw free-living cells in pond water (1674).',
            'Robert Brown discovered the nucleus (1831).',
            'Schleiden and Schwann proposed the cell theory (1838–1839).',
            'Virchow added that all cells arise from pre-existing cells (1855).'
          ]],
          ['key', 'Cell theory: all living things are made of cells, the cell is the basic unit of life, and new cells come only from existing cells.'],
          ['h', 'Parts of an animal cell (see the 3D model)'],
          ['ul', [
            'Cell membrane: a thin, flexible boundary that controls what enters and leaves the cell.',
            'Nucleus: the control centre. It holds the DNA and has a nucleolus inside.',
            'Mitochondria: the powerhouse. They release energy (ATP) from food.',
            'Endoplasmic reticulum (ER): folded membranes that make and carry proteins and fats.',
            'Golgi body: packs and sends out materials made in the cell.',
            'Lysosomes: small bags of enzymes that digest waste and worn-out parts.',
            'Vacuole: a storage bag. It is small in animal cells and large in plant cells.'
          ]],
          ['h', 'Plant cell and animal cell'],
          ['p', 'A plant cell has three extra parts: a cell wall made of cellulose, plastids (such as chloroplasts), and a large central vacuole.']
        ],
        practical: {
          title: 'Observe cells in an onion peel',
          aim: 'To prepare a temporary slide of onion peel and observe its cells under a microscope.',
          apparatus: ['Onion', 'Forceps', 'Glass slide & cover slip', 'Water', 'Dilute safranin or iodine', 'Compound microscope', 'Dropper'],
          steps: [
            'Take a small piece of onion and peel off the thin transparent skin from the inner side with forceps.',
            'Place the peel in a drop of water on a clean slide.',
            'Add one drop of safranin stain and wait for one minute.',
            'Lower a cover slip gently with a needle so that no air bubbles are trapped.',
            'Place the slide under the microscope. Start with low power and then use high power.',
            'Draw what you see and fill the observation table.'
          ],
          cols: ['Feature', 'What I observed'],
          rows: [
            ['Shape of the cells', ''],
            ['Is a cell wall visible?', ''],
            ['Is the nucleus visible? Where is it?', ''],
            ['Are the cells joined or separate?', '']
          ],
          expect: 'Cells are rectangular and joined side by side. A thick cell wall is visible around each cell. One round nucleus is seen in each cell, usually near the wall.'
        },
        test: [
          { q: 'Who first saw cells in a thin slice of cork?', o: ['Robert Brown', 'Robert Hooke', 'Virchow', 'Schwann'], a: 1, e: 'Robert Hooke saw the cork cells in 1665.' },
          { q: 'Which part of the cell is called the powerhouse?', o: ['Golgi body', 'Lysosome', 'Mitochondria', 'Vacuole'], a: 2, e: 'Mitochondria release energy (ATP) from food.' },
          { q: 'Which of these is present in a plant cell but not in an animal cell?', o: ['Nucleus', 'Cell wall', 'Mitochondria', 'Cell membrane'], a: 1, e: 'Only plant cells have a cell wall, plastids and a large central vacuole.' },
          { q: 'Why are lysosomes called suicide bags?', o: ['They store food', 'They make proteins', 'They can digest the cell itself if damaged', 'They carry oxygen'], a: 2, e: 'Lysosomes hold digestive enzymes. If the cell is damaged they burst and digest it.' }
        ]
      },
      'Chemistry': {
        chapterTitle: 'Atoms and Molecules',
        chapterMeta: 'NCERT/SCERT • 3D Molecular Shapes',
        notes: [
          ['h', 'Laws of chemical combination'],
          ['ul', [
            'Law of conservation of mass (Lavoisier): mass is neither created nor destroyed in a chemical reaction.',
            'Law of constant proportions (Proust): in water, hydrogen and oxygen are always in the ratio 1 : 8 by mass.'
          ]],
          ['h', 'Atoms and molecules'],
          ['p', 'Dalton’s atomic theory (1808) says all matter is made of atoms, atoms of one element are alike, and atoms combine in small whole-number ratios to form compounds.'],
          ['key', 'Atomicity is the number of atoms in one molecule. Examples: H₂ has 2, O₃ has 3, P₄ has 4 and S₈ has 8.'],
          ['h', 'Mass and the mole'],
          ['ul', [
            'Atomic masses: H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5 u.',
            'Molecular mass of water (H₂O) = 2 × 1 + 16 = 18 u.',
            'Molecular mass of carbon dioxide (CO₂) = 12 + 2 × 16 = 44 u.',
            'Molecular mass of methane (CH₄) = 12 + 4 × 1 = 16 u.',
            'One mole has 6.022 × 10²³ particles (Avogadro number).'
          ]]
        ],
        practical: {
          title: 'Verify the law of conservation of mass',
          aim: 'To show that the total mass stays the same before and after a chemical reaction.',
          apparatus: ['Barium chloride solution', 'Sodium sulphate solution', 'Conical flask', 'Small test tube', 'Thread', 'Cork', 'Weighing balance'],
          steps: [
            'Pour sodium sulphate solution into the conical flask.',
            'Hang a small test tube of barium chloride solution inside the flask with a thread, without mixing them. Close with the cork.',
            'Weigh the whole flask with its contents. Write this as mass before.',
            'Tilt the flask so the two solutions mix. A white precipitate forms.',
            'Weigh the flask again. Write this as mass after.',
            'Compare the two readings.'
          ],
          cols: ['Reading', 'Mass (g)'],
          rows: [
            ['Mass of flask with contents before mixing', ''],
            ['Mass of flask with contents after mixing', ''],
            ['Difference', '']
          ],
          expect: 'The mass before and after mixing is the same, so the difference is zero. A white precipitate of barium sulphate forms, verifying the law of conservation of mass.'
        },
        test: [
          { q: 'Who gave the law of conservation of mass?', o: ['Dalton', 'Proust', 'Lavoisier', 'Avogadro'], a: 2, e: 'Lavoisier showed that mass is conserved in chemical reactions.' },
          { q: 'What is the molecular mass of water (H = 1 u, O = 16 u)?', o: ['16 u', '17 u', '18 u', '20 u'], a: 2, e: '2 × 1 + 16 = 18 u.' },
          { q: 'What is the atomicity of an ozone (O₃) molecule?', o: ['1', '2', '3', '4'], a: 2, e: 'One ozone molecule has three oxygen atoms.' },
          { q: 'How many particles are in one mole of a substance?', o: ['6.022 × 10²¹', '6.022 × 10²³', '6.022 × 10²⁶', '3.011 × 10²³'], a: 1, e: 'This is the Avogadro number, 6.022 × 10²³.' }
        ]
      },
      'Physics': {
        chapterTitle: 'Motion & Projectile Trajectories',
        chapterMeta: 'NCERT/SCERT • Kinematics & Launch Angles',
        notes: [
          ['h', 'Describing motion'],
          ['ul', [
            'Distance is the length of the path travelled (scalar, unit: metre).',
            'Displacement is the shortest straight-line distance from start to end with direction (vector).',
            'Speed = distance / time. Velocity = displacement / time.',
            'Average speed = total distance / total time.'
          ]],
          ['h', 'Acceleration'],
          ['p', 'Acceleration is the change in velocity per unit time: a = (v − u) / t. Its SI unit is m/s². Negative acceleration is called retardation.'],
          ['key', 'Equations of motion: v = u + at,  s = ut + ½at²,  v² = u² + 2as.'],
          ['h', 'Projectile motion (see the 3D model)'],
          ['p', 'A ball thrown at an angle follows a curved parabolic path. Ignoring air resistance, range is greatest at 45°, and complementary angles (30° and 60°) give the exact same range.']
        ],
        practical: {
          title: 'Find the average speed of a ball rolling down a slope',
          aim: 'To measure the time a ball takes to roll down a slope and find its average speed.',
          apparatus: ['Wooden plank', 'Books to make a slope', 'Steel ball or marble', 'Stopwatch', 'Metre scale'],
          steps: [
            'Make a slope by lifting one end of the plank on a pile of books.',
            'Mark the start line and measure a distance of 1 metre along the plank.',
            'Release the ball at the start line and start the stopwatch.',
            'Stop the watch when the ball reaches the 1 metre mark. Note the time.',
            'Repeat three times and find the average time.',
            'Calculate average speed = distance / average time.'
          ],
          cols: ['Trial', 'Time taken (s)'],
          rows: [
            ['Trial 1', ''],
            ['Trial 2', ''],
            ['Trial 3', ''],
            ['Average speed (m/s)', '']
          ],
          expect: 'The times will be close to each other. A steeper slope gives a shorter time and a higher average speed because the acceleration is larger.'
        },
        test: [
          { q: 'What is the SI unit of acceleration?', o: ['m/s', 'm/s²', 'm', 'kg·m/s'], a: 1, e: 'Acceleration is change of velocity per second, so its unit is m/s².' },
          { q: 'A body covers 20 m in 4 s at a uniform speed. What is its speed?', o: ['4 m/s', '5 m/s', '16 m/s', '80 m/s'], a: 1, e: 'Speed = 20 / 4 = 5 m/s.' },
          { q: 'A car starts from rest with acceleration 2 m/s². What is its velocity after 5 s?', o: ['2.5 m/s', '7 m/s', '10 m/s', '25 m/s'], a: 2, e: 'v = u + at = 0 + 2 × 5 = 10 m/s.' },
          { q: 'Which of these is a vector quantity?', o: ['Distance', 'Speed', 'Time', 'Displacement'], a: 3, e: 'Displacement has both magnitude and direction.' }
        ]
      },
      'Math Lab': {
        chapterTitle: 'Surface Areas and Volumes',
        chapterMeta: 'NCERT/SCERT • 3D Geometric Solids',
        notes: [
          ['h', 'Cuboid and cube'],
          ['ul', [
            'Cuboid (l, b, h): total surface area = 2(lb + bh + hl), volume = lbh.',
            'Cube (edge a): total surface area = 6a², lateral area = 4a², volume = a³.'
          ]],
          ['h', 'Cylinder and cone'],
          ['ul', [
            'Cylinder: curved surface area = 2πrh, total surface area = 2πr(r + h), volume = πr²h.',
            'Cone: slant height l = √(r² + h²), curved area = πrl, volume = ⅓πr²h.'
          ]],
          ['h', 'Sphere and hemisphere'],
          ['ul', [
            'Sphere: surface area = 4πr², volume = 4⁄3 πr³.',
            'Hemisphere: curved area = 2πr², total area = 3πr², volume = 2⁄3 πr³.'
          ]],
          ['key', 'A cone has one third of the volume of a cylinder with the same base and height. Use π = 22/7 when radius is a multiple of 7.']
        ],
        practical: {
          title: 'Compare the volume of a cone and a cylinder',
          aim: 'To show that a cone holds one third of a cylinder with the same base and height.',
          apparatus: ['Hollow cone & cylinder of equal radius and height', 'Dry sand or rice', 'Tray'],
          steps: [
            'Fill the cone to the brim with sand.',
            'Pour the sand from the cone into the cylinder.',
            'Count how many cones of sand are needed to fill the cylinder.',
            'Repeat once more to verify.',
            'Write the ratio of the volume of a cone to the cylinder.'
          ],
          cols: ['Observation', 'Value'],
          rows: [
            ['Number of cones needed to fill the cylinder', ''],
            ['Ratio of volume of cone to cylinder', '']
          ],
          expect: 'Three cones of sand fill the cylinder exactly. So the volume of a cone = ⅓ of the volume of the cylinder = ⅓πr²h.'
        },
        test: [
          { q: 'What is the curved surface area of a cylinder of radius r and height h?', o: ['πr²h', '2πrh', '2πr(r + h)', 'πrl'], a: 1, e: 'Curved surface area = 2πrh. Total area adds both circular ends.' },
          { q: 'Volume of a cone with r = 3 cm and h = 7 cm (π = 22/7)?', o: ['22 cm³', '66 cm³', '132 cm³', '198 cm³'], a: 1, e: '(1/3) × (22/7) × 9 × 7 = 66 cm³.' },
          { q: 'Surface area of a sphere of radius 7 cm (π = 22/7)?', o: ['154 cm²', '308 cm²', '616 cm²', '1,436 cm²'], a: 2, e: '4 × (22/7) × 49 = 616 cm².' },
          { q: 'Total surface area of a cube of edge 5 cm?', o: ['100 cm²', '125 cm²', '150 cm²', '200 cm²'], a: 2, e: '6 × 5 × 5 = 150 cm².' }
        ]
      },
      'Geography': {
        chapterTitle: 'India: Size and Location',
        chapterMeta: 'NCERT/SCERT • Globe, Tropics & IST',
        notes: [
          ['h', 'Location'],
          ['ul', [
            'India lies in the northern and eastern hemispheres.',
            'Mainland extends from 8°4′N to 37°6′N, and from 68°7′E to 97°25′E.',
            'The Tropic of Cancer (23°30′N) passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura & Mizoram.'
          ]],
          ['h', 'Size & Standard Time'],
          ['p', 'India covers about 3.28 million sq km (2.4% of world area, 7th largest). The 82°30′E meridian near Mirzapur is India’s standard meridian (IST = GMT + 5:30).'],
          ['key', 'Earth turns 15° of longitude per hour (4 minutes per degree). Gujarat and Arunachal Pradesh differ by ~2 hours in local time.'],
          ['h', 'Boundaries'],
          ['ul', [
            'Land boundary: ~15,200 km. Coastline with islands: 7,516.6 km.',
            'Suez Canal (1869) shortened the sea route from India to Europe by ~7,000 km.'
          ]]
        ],
        practical: {
          title: 'Find local time from longitude',
          aim: 'To calculate how much a place’s local time differs from Indian Standard Time using longitude.',
          apparatus: ['Map of India with longitudes', 'Pencil', 'Calculator'],
          steps: [
            'India’s standard meridian is 82.5°E.',
            'Find the difference in degrees between the place’s longitude and 82.5°.',
            'Multiply by 4 to get the time difference in minutes.',
            'Places east of 82.5° are ahead of IST; west are behind.',
            'Fill the observation table.'
          ],
          cols: ['Place (approx. longitude)', 'Difference (°)', 'Time vs IST (min)'],
          rows: [
            ['Dwarka, Gujarat (69°E)', '', ''],
            ['Kolkata (88°E)', '', ''],
            ['Kibithu, Arunachal Pradesh (97°E)', '', '']
          ],
          expect: 'Dwarka: ~54 min behind IST. Kolkata: ~22 min ahead. Kibithu: ~58 min ahead. The sun rises earlier in the east.'
        },
        test: [
          { q: 'Which meridian is the standard meridian of India?', o: ['68°7′E', '82°30′E', '97°25′E', '0°'], a: 1, e: 'IST is based on 82°30′E.' },
          { q: 'Through how many Indian states does the Tropic of Cancer pass?', o: ['6', '7', '8', '9'], a: 2, e: 'Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura & Mizoram.' },
          { q: 'Length of India’s coastline including the islands?', o: ['5,000 km', '6,100 km', '7,516.6 km', '15,200 km'], a: 2, e: 'The coastline is 7,516.6 km; land boundary is ~15,200 km.' },
          { q: 'Indian Standard Time is ahead of GMT by:', o: ['4 hrs 30 min', '5 hrs', '5 hrs 30 min', '6 hrs'], a: 2, e: 'IST = GMT + 5:30.' }
        ]
      }
    };

    const POPULAR_EXPERIMENTS = [
      { subject: 'Physics',   title: 'Projectile Motion (30°–60°)', idx: 0, preset: '45' },
      { subject: 'Chemistry', title: 'Water Molecule H₂O (104.5°)', idx: 0, preset: 'water' },
      { subject: 'Biology',   title: 'Animal Cell Cut-Open 3D',     idx: 1, preset: 'cut' },
      { subject: 'Math Lab',  title: 'Cone vs Cylinder 3D Solids',  idx: 1, preset: 'cone' },
    ];

    /* Persistent lightweight state (safe if storage blocked) */
    const loadStore = (k, def) => {
      try { const v = localStorage.getItem('vsl_portal_' + k); return v ? JSON.parse(v) : def; } catch { return def; }
    };
    const saveStore = (k, v) => {
      try { localStorage.setItem('vsl_portal_' + k, JSON.stringify(v)); } catch {}
    };

    const state = {
      appView: 'portfolio',
      pfSubject: 'bio',
      activeNav: 'Home',
      classMenuOpen: false,
      classSelectedInMenu: false,
      subjectsMenuOpen: false,
      selectedSubject: 'Physics',
      selectedClass: 10,
      studentMode: true,
      viewStep: 'home',
      schoolName: loadStore('schoolName', ''),
      schoolLogo: loadStore('schoolLogo', ''),
      schoolCode: loadStore('schoolCode', ''),
      schoolBoard: loadStore('schoolBoard', 'AP SCERT'),
      schoolPlan: loadStore('schoolPlan', 'Standard Plan'),
      bookmarks: loadStore('bookmarks', ['Biology', 'Chemistry']),
      explored: loadStore('explored', []),
      quizScores: loadStore('quizScores', {}),
      tutorHistory: [
        { role: 'ai', text: 'Hi! Ask me about Animal Cell, Water/Methane/CO₂ molecules, Projectile Motion, Surface Areas & Volumes, or India’s Tropic of Cancer.' }
      ]
    };

    /* Snapshot cache: key -> array of 3 dataURL PNG images rendered from real Three.js 3D models */
    const SNAPSHOTS = {};
    let currentModalSubject = 'Physics';
    let currentModalPreset = null;
    let currentModalTab = '3d';
    let modalQuizIdx = 0;
    let modalQuizScore = 0;
    let modalQuizAnswered = false;
    let pageQuizSubject = 'Physics';
    let pageQuizIdx = 0;
    let pageQuizScore = 0;

    function escHtml(s) {
      return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    }

    function getNavIcon(type, isActive) {
      const cls = isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-800';
      const icons = {
        home: `<svg class="w-[18px] h-[18px] ${cls}" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>`,
        class: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>`,
        subjects: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
        atom: `<svg class="w-4 h-4 ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" stroke-width="1.8"/></svg>`,
        flask: `<svg class="w-4 h-4 ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 3h6m-5 0v5.172a2 2 0 01-.586 1.414l-4.828 4.828A2 2 0 004 15.828V18a3 3 0 003 3h10a3 3 0 003-3v-2.172a2 2 0 00-.586-1.414l-4.828-4.828A2 2 0 0114 8.172V3"/></svg>`,
        leaf: `<svg class="w-4 h-4 ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 21c.5-4.5 2.5-8 7-10 3-1.333 6-2 7-5-1 5-3 9-8 11-2.5 1-4.5 2-6 4z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 17c2-2 4.5-3.5 8-5"/></svg>`,
        math: `<svg class="w-4 h-4 ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5h14M9 5v14M15 5v11c0 1.657 1.343 3 3 3h1"/></svg>`,
        globe: `<svg class="w-4 h-4 ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke-width="1.8"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M3 12h18M12 3a13.5 13.5 0 000 18M12 3a13.5 13.5 0 010 18"/></svg>`,
        cube: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>`,
        chat: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>`,
        check: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`,
        progress: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
        bookmark: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>`,
        trophy: `<svg class="w-[18px] h-[18px] ${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 21h8m-4-4v4m-4.5-9.5A4.5 4.5 0 013 7V5a1 1 0 011-1h3m9 7.5A4.5 4.5 0 0021 7V5a1 1 0 00-1-1h-3M7 4h10v6a5 5 0 01-10 0V4z"/></svg>`
      };
      return icons[type] || icons.atom;
    }

    function getClassIcon(type, colorClass) {
      const svgs = {
        book: `<svg class="w-6 h-6 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
        flask: `<svg class="w-6 h-6 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 3h6m-5 0v5.172a2 2 0 01-.586 1.414l-4.828 4.828A2 2 0 004 15.828V18a3 3 0 003 3h10a3 3 0 003-3v-2.172a2 2 0 00-.586-1.414l-4.828-4.828A2 2 0 0114 8.172V3"/></svg>`,
        magnet: `<svg class="w-6 h-6 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 4v7a6 6 0 0012 0V4M4 4h4M16 4h4M4 8h4M16 8h4"/></svg>`,
        telescope: `<svg class="w-6 h-6 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 7l-9 5-6-3-3 2 6 4 11-5-1-3zM12 12l-3 9M12 12l4 9"/></svg>`,
        trophy: `<svg class="w-6 h-6 ${colorClass}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 21h8m-4-4v4m-4.5-9.5A4.5 4.5 0 013 7V5a1 1 0 011-1h3m9 7.5A4.5 4.5 0 0021 7V5a1 1 0 00-1-1h-3M7 4h10v6a5 5 0 01-10 0V4z"/></svg>`
      };
      return svgs[type] || svgs.book;
    }

    /* Animated SVG fallbacks directly adapted from Vibhi Smart Lab Website folder */
    function getFolderFallbackSVG(subjectKey) {
      if (subjectKey === 'bio') {
        return `<svg viewBox="0 0 240 130" class="w-full h-full" style="background:#DDF3EC" preserveAspectRatio="xMidYMid meet">
          <g transform="rotate(-10 120 65)"><g class="an-dna">
            <line x1="20" y1="46" x2="20" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="40" y1="38" x2="40" y2="92" stroke="#1AA6A0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="60" y1="46" x2="60" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="80" y1="65" x2="80" y2="65" stroke="#1AA6A0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="100" y1="46" x2="100" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="120" y1="38" x2="120" y2="92" stroke="#1AA6A0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="140" y1="46" x2="140" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="160" y1="65" x2="160" y2="65" stroke="#1AA6A0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="180" y1="46" x2="180" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="200" y1="38" x2="200" y2="92" stroke="#1AA6A0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="220" y1="46" x2="220" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="240" y1="65" x2="240" y2="65" stroke="#1AA6A0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="260" y1="46" x2="260" y2="84" stroke="#FF5E1A" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M0 65 Q 20 20, 40 38 T 80 65 T 120 38 T 160 65 T 200 38 T 240 65 T 280 38" fill="none" stroke="#0F5243" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M0 65 Q 20 110, 40 92 T 80 65 T 120 92 T 160 65 T 200 92 T 240 65 T 280 92" fill="none" stroke="#12304F" stroke-width="4.5" stroke-linecap="round"/>
          </g></g>
          <g class="an-float"><circle cx="34" cy="30" r="10" fill="#fff" opacity=".8" stroke="#0F5243" stroke-width="2"/><circle cx="36" cy="28" r="3.5" fill="#0F5243"/></g>
          <g class="an-float" style="animation-delay:-1.5s"><circle cx="206" cy="100" r="9" fill="#fff" opacity=".8" stroke="#1AA6A0" stroke-width="2"/><circle cx="208" cy="98" r="3" fill="#1AA6A0"/></g>
        </svg>`;
      }
      if (subjectKey === 'chem') {
        return `<svg viewBox="0 0 240 130" class="w-full h-full" style="background:#D6EFF0" preserveAspectRatio="xMidYMid meet">
          <g class="an-float" opacity=".5"><polygon points="40,40 52,33 64,40 64,54 52,61 40,54" fill="none" stroke="#1AA6A0" stroke-width="2.5"/></g>
          <g class="an-float" style="animation-delay:-2s" opacity=".5"><polygon points="188,80 200,73 212,80 212,94 200,101 188,94" fill="none" stroke="#0F5243" stroke-width="2.5"/></g>
          <g class="an-rock">
            <line x1="120" y1="56" x2="86" y2="86" stroke="#9ED9CB" stroke-width="9" stroke-linecap="round"/>
            <line x1="120" y1="56" x2="154" y2="86" stroke="#9ED9CB" stroke-width="9" stroke-linecap="round"/>
            <circle cx="120" cy="54" r="21" fill="#FF5E1A"/><ellipse cx="113" cy="46" rx="7" ry="5" fill="#fff" opacity=".35"/>
            <circle class="an-pulse" cx="84" cy="88" r="12" fill="#fff" stroke="#12304F" stroke-width="2.5"/>
            <circle class="an-pulse" style="animation-delay:-.8s" cx="156" cy="88" r="12" fill="#fff" stroke="#12304F" stroke-width="2.5"/>
          </g>
          <text x="120" y="121" text-anchor="middle" font-weight="800" font-size="13" fill="#0F5243">H₂O</text>
        </svg>`;
      }
      if (subjectKey === 'phys') {
        return `<svg viewBox="0 0 240 130" class="w-full h-full" style="background:#FFF3E8" preserveAspectRatio="xMidYMid meet">
          <ellipse cx="120" cy="118" rx="84" ry="5" fill="#0B2B26" opacity=".1"/>
          <path d="M50 116V22M190 116V22" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <rect x="44" y="16" width="152" height="8" rx="4" fill="#1E293B"/>
          <rect x="40" y="112" width="160" height="7" rx="3.5" fill="#1E293B"/>
          <g class="nc1"><line x1="80" y1="24" x2="80" y2="86" stroke="#1E293B" stroke-width="1.6" opacity=".7"/><circle cx="80" cy="96" r="10" fill="#FF5E1A"/><ellipse cx="77" cy="92" rx="3" ry="2" fill="#fff" opacity=".45"/></g>
          <line x1="100" y1="24" x2="100" y2="86" stroke="#1E293B" stroke-width="1.6" opacity=".7"/><circle cx="100" cy="96" r="10" fill="#0F5243"/>
          <line x1="120" y1="24" x2="120" y2="86" stroke="#1E293B" stroke-width="1.6" opacity=".7"/><circle cx="120" cy="96" r="10" fill="#0F5243"/>
          <line x1="140" y1="24" x2="140" y2="86" stroke="#1E293B" stroke-width="1.6" opacity=".7"/><circle cx="140" cy="96" r="10" fill="#0F5243"/>
          <g class="nc5"><line x1="160" y1="24" x2="160" y2="86" stroke="#1E293B" stroke-width="1.6" opacity=".7"/><circle cx="160" cy="96" r="10" fill="#FF5E1A"/><ellipse cx="157" cy="92" rx="3" ry="2" fill="#fff" opacity=".45"/></g>
        </svg>`;
      }
      if (subjectKey === 'geo') {
        return `<svg viewBox="0 0 240 130" class="w-full h-full" style="background:#DCE6F2" preserveAspectRatio="xMidYMid meet">
          <circle cx="198" cy="28" r="12" fill="#FF5E1A"/>
          <ellipse cx="120" cy="116" rx="44" ry="5" fill="#0B2B26" opacity=".12"/>
          <circle cx="120" cy="65" r="46" fill="#1AA6A0"/>
          <g fill="#FFE3CC" opacity=".9">
            <path d="M84 52q10 -12 24 -7q12 4 9 16q-4 11 -16 11q-10 -2 -17 -20z"/>
            <path d="M126 76q11 -7 22 2q9 9 -2 20q-12 5 -20 -5q-5 -9 0 -17z"/>
          </g>
          <g fill="none" stroke="#fff" stroke-width="1.4" opacity=".55">
            <ellipse cx="120" cy="65" rx="46" ry="15"/><ellipse cx="120" cy="65" rx="46" ry="30"/><line x1="74" y1="65" x2="166" y2="65"/>
          </g>
          <circle cx="120" cy="65" r="46" fill="none" stroke="#0F5243" stroke-width="3"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 240 130" class="w-full h-full" style="background:#E3F1EA" preserveAspectRatio="xMidYMid meet">
        <g stroke="#0F5243" stroke-width="2" stroke-linecap="round" opacity=".55"><line x1="60" y1="24" x2="60" y2="112"/><line x1="46" y1="84" x2="216" y2="84"/></g>
        <path d="M62 84 Q 95 28, 128 84 T 194 84" fill="none" stroke="#FF5E1A" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="128" cy="84" r="6" fill="#0F5243" stroke="#fff" stroke-width="2"/>
        <g class="an-spin"><polygon points="34,36 50,36 42,22" fill="#0F5243"/></g>
        <g class="an-float"><text x="155" y="36" font-weight="800" font-size="24" fill="#12304F">π</text></g>
      </svg>`;
    }

    function renderCardPreview(subject, idx) {
      const key = SUBJ_TO_KEY[subject] || 'phys';
      const url = SNAPSHOTS[key] && SNAPSHOTS[key][idx];
      if (url) {
        return `<img src="${url}" alt="${escHtml(subject)} 3D preview" class="w-full h-full object-contain stage-bg p-1" />`;
      }
      return `<div class="w-full h-full" data-snap-key="${key}" data-snap-idx="${idx}">${getFolderFallbackSVG(key)}</div>`;
    }

    /* Update any visible preview slots as soon as offscreen 3D PNG snapshots finish rendering */
    function hydrateSnapshotSlots() {
      document.querySelectorAll('[data-snap-key]').forEach(el => {
        const key = el.getAttribute('data-snap-key');
        const idx = parseInt(el.getAttribute('data-snap-idx') || '0', 10);
        const url = SNAPSHOTS[key] && SNAPSHOTS[key][idx];
        if (url) {
          el.outerHTML = `<img src="${url}" alt="${key} 3D model" class="w-full h-full object-contain stage-bg p-1 transition-opacity duration-300" />`;
        }
      });
    }

    /* =====================================================================
       SIDEBAR & MAIN VIEWS
       ===================================================================== */
    function renderSidebar() {
      const navContainer = document.getElementById('sidebarNav');
      if (!navContainer) return;
      const isAnySubjectActive = SUBJECT_SUBITEMS.some(s => s.id === state.activeNav);

      navContainer.innerHTML = NAV_ITEMS.map(item => {
        if (item.expandable) {
          const classHeaderHighlighted = state.classMenuOpen || state.classSelectedInMenu || isAnySubjectActive;
          return `
            <div class="space-y-1">
              <button onclick="toggleClassMenu()" aria-expanded="${state.classMenuOpen}" class="group w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer ${classHeaderHighlighted ? 'bg-orange-50/90 text-[#FF5E1A]' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}">
                <div class="flex items-center gap-3">
                  ${getNavIcon('class', false)}
                  <span>Class</span>
                </div>
                <svg class="w-4 h-4 transition-transform duration-200 ${state.classMenuOpen ? 'rotate-180 text-[#FF5E1A]' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              <div class="${state.classMenuOpen ? 'block' : 'hidden'} pl-3 pr-1 py-1 space-y-1 border-l-2 border-slate-100 ml-5">
                ${CLASSES.map(c => {
                  const isThisClassSelected = state.classSelectedInMenu && state.selectedClass === c.num;
                  return `
                    <button onclick="selectSidebarClass(${c.num})" class="w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${isThisClassSelected ? 'bg-orange-50 text-[#FF5E1A] ring-1 ring-orange-200/80' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}">
                      <span>${c.label}</span>
                      ${isThisClassSelected ? '<span class="w-1.5 h-1.5 rounded-full bg-[#FF5E1A]"></span>' : ''}
                    </button>
                  `;
                }).join('')}

                ${state.classSelectedInMenu ? `
                  <div class="pt-1.5 mt-1.5 border-t border-slate-100 space-y-1">
                    <button onclick="toggleSubjectsMenu()" aria-expanded="${state.subjectsMenuOpen}" class="group w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${state.subjectsMenuOpen || isAnySubjectActive ? 'bg-orange-50/90 text-[#FF5E1A]' : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'}">
                      <div class="flex items-center gap-2.5">
                        ${getNavIcon('subjects', false)}
                        <span>Subjects</span>
                      </div>
                      <svg class="w-3.5 h-3.5 transition-transform duration-200 ${state.subjectsMenuOpen ? 'rotate-180 text-[#FF5E1A]' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </button>

                    <div class="${state.subjectsMenuOpen ? 'block' : 'hidden'} pl-2.5 py-1 space-y-1 border-l-2 border-orange-100 ml-3">
                      ${SUBJECT_SUBITEMS.map(sub => {
                        const subActive = state.activeNav === sub.id;
                        return `
                          <button onclick="navigateTo('${sub.id}')" class="group w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${subActive ? 'bg-[#FF5E1A] text-white shadow-orange-glow' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}">
                            ${getNavIcon(sub.icon, subActive)}
                            <span>${sub.label}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          `;
        }

        const isActive = state.activeNav === item.id;
        return `
          <button onclick="navigateTo('${item.id}')" class="group w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer ${isActive ? 'bg-[#FF5E1A] text-white shadow-orange-glow' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}">
            ${getNavIcon(item.icon, isActive)}
            <span>${item.label}</span>
          </button>
        `;
      }).join('');
    }

    const DEFAULT_AVATAR_SVG = `<svg viewBox="0 0 36 36" class="w-full h-full"><rect width="36" height="36" fill="#E2E8F0"/><circle cx="18" cy="14" r="6" fill="#475569"/><path d="M7 33c0-6.5 5-10 11-10s11 3.5 11 10" fill="#334155"/><path d="M12 12c1-4 11-4 12 0" fill="#1E293B"/></svg>`;

    function getSchoolInitials(name) {
      const clean = (name || 'Sri Vidya High School').trim();
      const parts = clean.split(/\s+/).filter(Boolean);
      if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
      return clean.slice(0, 2).toUpperCase();
    }

    function getSchoolSlug(name, code) {
      const raw = (code || name || 'srividya').toLowerCase().replace(/[^a-z0-9]+/g, '');
      return raw.slice(0, 22) || 'srividya';
    }

    function updateHeaderBranding() {
      const classLabelEl = document.getElementById('headerClassLabel');
      const greetEl = document.getElementById('headerGreeting');
      const presentEl = document.getElementById('presentSchoolText');
      const presentLogoEl = document.getElementById('presentSchoolLogo');
      const avatarEl = document.getElementById('headerAvatar');

      if (classLabelEl) {
        classLabelEl.textContent = state.schoolName ? `${state.schoolName} • Class ${state.selectedClass}` : `Class ${state.selectedClass}`;
      }
      if (greetEl) {
        greetEl.textContent = state.studentMode ? 'Hello, Learner! 👋' : 'Hello, Teacher! 👋';
      }
      if (presentEl) {
        presentEl.textContent = state.schoolName ? `${state.schoolName} • Class ${state.selectedClass}` : `VibhillionAI Science Lab • Class ${state.selectedClass}`;
      }
      if (presentLogoEl) {
        if (state.schoolLogo) {
          presentLogoEl.innerHTML = `<img src="${state.schoolLogo}" alt="School logo" class="w-full h-full object-cover" />`;
          presentLogoEl.className = 'w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0';
        } else {
          presentLogoEl.textContent = getSchoolInitials(state.schoolName || 'VS');
          presentLogoEl.className = 'w-5 h-5 rounded-full bg-[#FF5E1A] text-white text-[9px] font-extrabold flex items-center justify-center overflow-hidden shrink-0';
        }
      }
      if (avatarEl) {
        if (state.schoolLogo) {
          avatarEl.innerHTML = `<img src="${state.schoolLogo}" alt="${escHtml(state.schoolName || 'School')} logo" class="w-full h-full object-cover" />`;
        } else if (state.schoolName) {
          avatarEl.innerHTML = `<span class="w-full h-full bg-[#0F5243] text-white text-xs font-extrabold flex items-center justify-center">${escHtml(getSchoolInitials(state.schoolName))}</span>`;
        } else {
          avatarEl.innerHTML = DEFAULT_AVATAR_SVG;
        }
      }
      updatePortfolioBranding();
    }

    function updatePortfolioBranding() {
      const displaySchool = state.schoolName || 'Sri Vidya High School';
      const displaySlug = getSchoolSlug(state.schoolName, state.schoolCode);
      const u = document.getElementById('pfBrowserUrl');
      const l = document.getElementById('pfBrowserLogo');
      const n = document.getElementById('pfBrowserName');
      const m = document.getElementById('pfBrowserMeta');
      const p = document.getElementById('pfBrowserPlan');
      if (u) u.textContent = `${displaySlug}.vibhismartlab.com`;
      if (n) n.textContent = displaySchool;
      if (m) m.textContent = `Class ${state.selectedClass} · ${state.selectedSubject} Lab · ${state.schoolBoard}`;
      if (p) p.textContent = state.schoolPlan || 'Standard plan';
      if (l) {
        if (state.schoolLogo) {
          l.innerHTML = `<img src="${state.schoolLogo}" alt="${escHtml(displaySchool)} logo" class="w-full h-full object-cover" />`;
          l.className = 'w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0';
        } else {
          l.textContent = getSchoolInitials(displaySchool);
          l.className = 'w-14 h-14 rounded-2xl bg-[#0F5243] text-white flex items-center justify-center font-extrabold text-xl overflow-hidden shrink-0';
        }
      }
    }

    function hydratePortfolioArt() {
      document.querySelectorAll('[data-pf-art]').forEach(el => {
        el.innerHTML = getFolderFallbackSVG(el.getAttribute('data-pf-art'));
      });
    }

    function togglePfMenu(open) {
      document.body.classList.toggle('pf-open', open);
    }

    function openPortalDemo(targetNav = 'Home') {
      togglePfMenu(false);
      state.appView = 'portal';
      const pf = document.getElementById('portfolioView');
      const pr = document.getElementById('captureRoot');
      if (pf) pf.classList.add('hidden');
      if (pr) pr.classList.remove('hidden');
      if (targetNav) navigateTo(targetNav);
      else renderMain();
      window.scrollTo(0, 0);
      setTimeout(() => {
        hydrateSnapshotSlots();
        mountActive3DView();
        if (window.VSL3D) window.VSL3D.resize();
      }, 40);
    }

    function openPortfolioView() {
      const modal = document.getElementById('labModal');
      if (modal && !modal.classList.contains('hidden')) closeLabModal();
      state.appView = 'portfolio';
      const pf = document.getElementById('portfolioView');
      const pr = document.getElementById('captureRoot');
      if (pr) pr.classList.add('hidden');
      if (pf) pf.classList.remove('hidden');
      updatePortfolioBranding();
      window.scrollTo(0, 0);
      setTimeout(() => {
        mountActive3DView();
        if (window.VSL3D) window.VSL3D.resize();
      }, 40);
    }

    function switchPf3D(subjKey) {
      state.pfSubject = subjKey;
      document.querySelectorAll('.pf-tab').forEach(btn => {
        const on = btn.dataset.s === subjKey;
        btn.className = on
          ? 'pf-tab px-3.5 py-2 rounded-full text-[13px] font-bold border transition-all flex items-center gap-2 cursor-pointer bg-[#0F5243] border-[#0F5243] text-white'
          : 'pf-tab px-3.5 py-2 rounded-full text-[13px] font-bold border transition-all flex items-center gap-2 cursor-pointer bg-white border-slate-200 text-slate-700 hover:border-[#0F5243]';
      });
      mountActive3DView();
    }

    function tryPfSubject(subjKey) {
      switchPf3D(subjKey);
      const top = document.getElementById('pf-top');
      if (top) top.scrollIntoView({ behavior: 'smooth' });
    }

    function renderMain() {
      const main = document.getElementById('mainContent');
      updateHeaderBranding();
      renderSidebar();
      if (!main) return;

      if (state.viewStep !== 'home') {
        main.innerHTML = renderOptionStepSection();
        mountActive3DView();
        return;
      }

      const modules = SUBJECT_MODULES[state.selectedSubject] || SUBJECT_MODULES['Physics'];
      const curr = CURRICULUM[state.selectedSubject] || CURRICULUM['Physics'];

      main.innerHTML = `
        <!-- Hero Banner (exact palette preserved + live 3D Lab widget from folder) -->
        <section class="hero-gradient rounded-[22px] p-5 sm:p-7 relative overflow-hidden border border-teal-200/70 shadow-card">
          <div class="absolute right-1/4 -top-10 w-64 h-64 rounded-full bg-white/35 blur-2xl pointer-events-none"></div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            <div class="lg:col-span-4 space-y-4">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 text-[#0F5243] text-xs font-bold tracking-wide shadow-2xs">
                <span class="w-2 h-2 rounded-full bg-[#0F5243]"></span>
                <span>${state.schoolName ? escHtml(state.schoolName) : 'NCERT &amp; SCERT Aligned'}</span>
              </div>
              <div>
                <h1 class="text-3xl sm:text-[36px] font-extrabold text-[#0F5243] leading-[1.08] tracking-tight">VibhillionAI<br/>Science Lab</h1>
              </div>
              <p class="text-[13.5px] font-medium text-[#0F5243]/85 leading-relaxed max-w-[310px]">
                Interactive 3D models, virtual practicals &amp; chapter MCQs ready for school projectors, smart boards, laptops &amp; tablets.
              </p>
              <div class="flex flex-wrap items-center gap-3 pt-1">
                <button onclick="navigateTo('3D Lab')" class="px-5 py-2.5 bg-[#FF5E1A] hover:bg-orange-600 text-white font-bold text-[13.5px] rounded-xl shadow-orange-glow flex items-center gap-2 transition-all cursor-pointer">
                  <span>Explore 3D Labs</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                </button>
                <button onclick="openSchoolDemoModal()" class="px-4 py-2.5 bg-white/90 hover:bg-white text-slate-700 font-semibold text-[13.5px] rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-2 transition-all cursor-pointer">
                  <svg class="w-4 h-4 text-[#0F5243]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  <span>For Schools</span>
                </button>
              </div>
            </div>

            <div class="lg:col-span-3 flex items-center justify-center">
              <div class="relative w-48 h-40 flex items-center justify-center animate-float">
                <svg viewBox="0 0 220 180" class="w-full h-full drop-shadow-sm" fill="none">
                  <g transform="translate(115, 42)">
                    <ellipse cx="0" cy="0" rx="44" ry="15" transform="rotate(-28)" stroke="#0F5243" stroke-opacity="0.3" stroke-width="2"/>
                    <ellipse cx="0" cy="0" rx="44" ry="15" transform="rotate(28)" stroke="#0F5243" stroke-opacity="0.3" stroke-width="2"/>
                    <ellipse cx="0" cy="0" rx="44" ry="15" transform="rotate(88)" stroke="#0F5243" stroke-opacity="0.3" stroke-width="2"/>
                    <circle cx="0" cy="0" r="8" fill="#10B981"/>
                    <circle cx="-28" cy="-14" r="4.5" fill="#F59E0B"/>
                    <circle cx="32" cy="12" r="4.5" fill="#0284C7"/>
                    <circle cx="6" cy="-26" r="4" fill="#FF5E1A"/>
                  </g>
                  <path d="M36 74h18v18l17 34c2.5 5-1 11-6.5 11H25.5c-5.5 0-9-6-6.5-11l17-34V74z" fill="white" fill-opacity="0.85" stroke="#0F5243" stroke-width="2"/>
                  <path d="M25 113h40l6 13c2 4-1 9-5.5 9h-41c-4.5 0-7.5-5-5.5-9l6-13z" fill="#10B981" fill-opacity="0.85"/>
                  <rect x="33" y="69" width="24" height="5" rx="2.5" fill="#CBD5E1"/>
                  <rect x="78" y="96" width="28" height="41" rx="4" fill="white" fill-opacity="0.85" stroke="#0284C7" stroke-width="2"/>
                  <rect x="80" y="113" width="24" height="22" rx="2" fill="#38BDF8" fill-opacity="0.8"/>
                  <rect x="114" y="106" width="44" height="31" rx="3" stroke="#64748B" stroke-width="2" fill="white" fill-opacity="0.5"/>
                  <rect x="120" y="92" width="6" height="40" rx="3" fill="#34D399"/>
                  <rect x="130" y="92" width="6" height="40" rx="3" fill="#38BDF8"/>
                  <rect x="140" y="92" width="6" height="40" rx="3" fill="#FBBF24"/>
                  <rect x="150" y="92" width="6" height="40" rx="3" fill="#FB7185"/>
                  <path d="M174 52l12 6-14 32-12-6 14-32z" fill="#1E293B"/>
                  <path d="M178 76c14 6 20 22 14 38l-8 16h20v8h-44v-8h14l8-16c4-10 0-20-8-25l4-13z" fill="#334155"/>
                  <rect x="158" y="104" width="24" height="4" rx="2" fill="#0F172A"/>
                </svg>
              </div>
            </div>

            <!-- Live Interactive 3D Widget replacing static SVG -->
            <div class="lg:col-span-5">
              <div class="glass-widget rounded-2xl p-3.5 sm:p-4 shadow-lg">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <div class="flex items-center gap-2 text-[#0F5243] font-bold text-[13px]">
                    <span class="w-5 h-5 rounded-full bg-teal-100 text-[#0F5243] flex items-center justify-center text-[10px]">▶</span>
                    <span>Interactive 3D Lab</span>
                  </div>
                  <span id="hero3dBadge" class="px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200/80 text-[#FF5E1A] text-[11px] font-bold">Class ${state.selectedClass} • ${state.selectedSubject}</span>
                </div>

                <div id="heroStageWrap" class="stage-wrap stage-bg relative rounded-xl border border-teal-200/70 h-[196px] sm:h-[214px] overflow-hidden mb-2.5">
                  <div id="heroFallback" class="w-full h-full flex items-center justify-center">${getFolderFallbackSVG(SUBJ_TO_KEY[state.selectedSubject] || 'phys')}</div>
                  <span class="pointer-events-none absolute left-2.5 bottom-2 px-2 py-0.5 rounded-full bg-white/85 text-[#0F5243] text-[10px] font-bold border border-teal-100 shadow-2xs">Drag to rotate · scroll to zoom</span>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                  <div class="flex flex-wrap items-center gap-1">
                    ${SUBJECT_SUBITEMS.map(sub => `
                      <button onclick="switchHero3D('${sub.id}')" class="hero-sub-btn px-2 py-1 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${state.selectedSubject === sub.id ? 'bg-[#0F5243] text-white' : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-[#0F5243]'}" data-subj="${sub.id}">${sub.label}</button>
                    `).join('')}
                  </div>
                </div>

                <button onclick="openLabModal('${state.selectedSubject}', '3d')" class="w-full py-2.5 px-4 bg-[#FF5E1A] hover:bg-orange-600 text-white font-bold text-[13px] rounded-xl shadow-orange-glow flex items-center justify-center gap-2 transition-all cursor-pointer">
                  <span>Open Full 3D Lab &amp; Notes</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Explore by Class -->
        <section class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-[17px] font-bold text-slate-800 tracking-tight">Explore by Class</h2>
            <button onclick="toggleClassMenu()" class="text-[13px] font-bold text-[#FF5E1A] hover:text-orange-700 flex items-center gap-1 transition-colors cursor-pointer">
              <span>View All Classes</span>
              <span>→</span>
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            ${CLASSES.map(c => {
              const isSelected = state.classSelectedInMenu && state.selectedClass === c.num;
              return `
                <button onclick="selectClass(${c.num})" class="bg-white rounded-2xl p-3.5 flex items-center gap-3.5 text-left transition-all cursor-pointer ${isSelected ? 'border-2 border-[#FF5E1A] shadow-md ring-2 ring-orange-500/10' : 'border border-slate-200/80 hover:border-slate-300 shadow-card hover:shadow-card-hover'}">
                  <div class="w-11 h-11 rounded-xl ${c.iconBg} flex items-center justify-center shrink-0">
                    ${getClassIcon(c.iconType, c.iconColor)}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="text-[14px] font-bold ${isSelected ? 'text-[#FF5E1A]' : 'text-slate-800'}">${c.label}</div>
                    <div class="text-[11px] font-semibold text-slate-400 mt-0.5">${c.sub} • 3D</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Subject 3D Modules + Popular Experiments -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-8 bg-white rounded-[20px] p-4 sm:p-5 border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div class="flex flex-wrap items-center gap-2.5">
                <h2 class="text-[17px] font-bold text-slate-800 tracking-tight">${state.selectedSubject} — Class ${state.selectedClass}</h2>
                <div class="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl">
                  ${SUBJECT_SUBITEMS.map(sub => `
                    <button onclick="selectSubject('${sub.id}')" class="px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all cursor-pointer ${state.selectedSubject === sub.id ? 'bg-white text-[#FF5E1A] shadow-2xs' : 'text-slate-500 hover:text-slate-800'}">${sub.label}</button>
                  `).join('')}
                </div>
              </div>
              <button onclick="openLabModal('${state.selectedSubject}', 'notes')" class="text-[13px] font-bold text-[#FF5E1A] hover:text-orange-700 flex items-center gap-1 cursor-pointer">
                <span>Chapter Notes</span>
                <span>→</span>
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 relative">
              ${modules.map((m, idx) => `
                <div class="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-2.5 flex flex-col justify-between hover:border-orange-300 hover:bg-white hover:shadow-sm transition-all">
                  <div class="w-full h-32 rounded-xl overflow-hidden relative shadow-2xs border border-teal-100/90 mb-2.5 cursor-pointer" onclick="openLabModal('${state.selectedSubject}', '3d', '${m.preset}')">
                    ${renderCardPreview(state.selectedSubject, idx)}
                    <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-[#0F5243] text-[9.5px] font-bold border border-teal-100 shadow-2xs">${m.badge}</span>
                  </div>
                  <div class="space-y-1 mb-2.5 px-0.5">
                    <div class="text-[13px] font-bold text-slate-800 leading-snug">${escHtml(m.title)}</div>
                    <div class="text-[11px] font-medium text-slate-500 line-clamp-2">${escHtml(m.subtitle)}</div>
                  </div>
                  <button onclick="openLabModal('${state.selectedSubject}', '3d', '${m.preset}')" class="w-full py-1.5 px-2.5 bg-[#FF5E1A] hover:bg-orange-600 text-white text-[11.5px] font-bold rounded-lg flex items-center justify-center gap-1 shadow-xs transition-colors cursor-pointer">
                    <span>Open 3D Lab</span>
                    <span>→</span>
                  </button>
                </div>
              `).join('')}
            </div>

            <div class="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-slate-500">Chapter: <b class="text-[#0F5243]">${escHtml(curr.chapterTitle)}</b></span>
              <div class="flex items-center gap-2">
                <button onclick="openLabModal('${state.selectedSubject}', 'practical')" class="px-2.5 py-1 rounded-lg bg-teal-50 text-[#0F5243] font-bold hover:bg-teal-100 cursor-pointer">Virtual Practical</button>
                <button onclick="openLabModal('${state.selectedSubject}', 'quiz')" class="px-2.5 py-1 rounded-lg bg-orange-50 text-[#FF5E1A] font-bold hover:bg-orange-100 cursor-pointer">${curr.test.length} MCQs</button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4 bg-white rounded-[20px] p-4 sm:p-5 border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3.5">
                <h2 class="text-[17px] font-bold text-slate-800 tracking-tight">Popular 3D Labs</h2>
                <button onclick="navigateTo('3D Lab')" class="text-[13px] font-bold text-[#FF5E1A] hover:text-orange-700 flex items-center gap-1 cursor-pointer">
                  <span>View All</span>
                  <span>→</span>
                </button>
              </div>
              <div class="space-y-2.5">
                ${POPULAR_EXPERIMENTS.map((exp, i) => `
                  <div onclick="openLabModal('${exp.subject}', '3d', '${exp.preset}')" class="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 transition-all cursor-pointer">
                    <span class="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0">${i + 1}</span>
                    <div class="w-14 h-11 rounded-lg overflow-hidden border border-teal-100 shrink-0">
                      ${renderCardPreview(exp.subject, exp.idx)}
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="text-[12.5px] font-bold text-slate-800 truncate">${escHtml(exp.title)}</div>
                      <div class="text-[11px] font-semibold text-slate-400">${exp.subject} • Class ${state.selectedClass}</div>
                    </div>
                    <span class="text-[#FF5E1A] font-bold text-xs">→</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <button onclick="openLabModal('Geography', '3d', 'india')" class="mt-3 w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-teal-50/70 hover:bg-teal-50 border border-teal-200/60 text-left transition-all cursor-pointer">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-[#0F5243] text-white flex items-center justify-center text-xs font-bold">3D</span>
                <div>
                  <div class="text-[12px] font-bold text-[#0F5243]">New: Earth Globe &amp; Tropics</div>
                  <div class="text-[10.5px] font-medium text-slate-500">Geography • Class ${state.selectedClass}</div>
                </div>
              </div>
              <span class="text-[#FF5E1A] font-bold text-xs">Open →</span>
            </button>
          </div>
        </section>

        <!-- Bottom Feature Strip -->
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-1">
          ${[
            { title: '3D Interactive Labs', desc: '5 live rotatable WebGL models', color: 'text-teal-600 bg-teal-50', icon: 'cube', nav: '3D Lab' },
            { title: 'Smart Formulas', desc: 'Motion, mass & 3D volumes', color: 'text-emerald-600 bg-emerald-50', icon: 'math', nav: 'Math Lab' },
            { title: 'AI Tutor', desc: 'Instant chapter Q&A guide', color: 'text-teal-600 bg-teal-50', icon: 'chat', nav: 'AI Tutor' },
            { title: 'Quizzes & Challenges', desc: 'MCQs with instant feedback', color: 'text-emerald-600 bg-emerald-50', icon: 'check', nav: 'Quizzes' },
            { title: 'Track Progress', desc: 'Views, bookmarks & badges', color: 'text-teal-600 bg-teal-50', icon: 'progress', nav: 'My Progress' }
          ].map(f => `
            <div onclick="navigateTo('${f.nav}')" class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-orange-200 transition-all flex items-center gap-3.5 cursor-pointer">
              <div class="w-11 h-11 rounded-xl ${f.color} flex items-center justify-center shrink-0">${getNavIcon(f.icon, false)}</div>
              <div class="flex-1 min-w-0">
                <div class="text-[13.5px] font-bold text-slate-800 truncate">${f.title}</div>
                <div class="text-[11px] font-medium text-slate-400 truncate mt-0.5">${f.desc}</div>
              </div>
            </div>
          `).join('')}
        </section>

        ${renderSchoolBottomSections()}
      `;
      mountActive3DView();
    }

    function renderSchoolBottomSections() {
      const displaySchool = state.schoolName || 'Sri Vidya High School';
      const displaySlug = getSchoolSlug(state.schoolName, state.schoolCode);
      const displayInitials = getSchoolInitials(displaySchool);
      const logoMarkup = state.schoolLogo
        ? `<img src="${state.schoolLogo}" alt="${escHtml(displaySchool)} logo" class="w-full h-full object-cover" />`
        : `<span class="text-lg font-extrabold text-white">${escHtml(displayInitials)}</span>`;

      return `
        <!-- 1. From Textbook to Practical, in Four Steps (added from vibhi-proto-by-venky.netlify.app) -->
        <section id="how-it-works" class="pt-4 space-y-4">
          <div class="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/70 text-[#0F5243] text-[11px] font-bold mb-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#FF5E1A]"></span> Simple Classroom Flow
              </span>
              <h2 class="text-[20px] sm:text-[22px] font-extrabold text-slate-800 tracking-tight">From textbook to practical, in four steps</h2>
            </div>
            <span class="text-xs font-semibold text-slate-500">NCERT &amp; SCERT aligned · Telugu &amp; English medium</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="bg-white rounded-[20px] border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden transition-all flex flex-col">
              <div class="h-32 flex items-center justify-center p-2" style="background:#DDF3EC">
                <svg viewBox="0 0 240 130" class="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  <ellipse cx="120" cy="114" rx="84" ry="6" fill="#0B2B26" opacity=".08"/>
                  <path d="M120 38C100 28 62 28 40 36V102C62 94 100 94 120 104Z" fill="#fff" stroke="#0F5243" stroke-width="3" stroke-linejoin="round"/>
                  <path d="M120 38C140 28 178 28 200 36V102C178 94 140 94 120 104Z" fill="#fff" stroke="#0F5243" stroke-width="3" stroke-linejoin="round"/>
                  <path class="an-draw" style="--l:50;animation-delay:0s" d="M54 50 H104" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round" fill="none"/>
                  <path class="an-draw" style="--l:50;animation-delay:.15s" d="M54 60 H104" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round" fill="none"/>
                  <path class="an-draw" style="--l:50;animation-delay:.3s" d="M54 70 H104" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round" fill="none"/>
                  <path class="an-draw" style="--l:50;animation-delay:.45s" d="M54 80 H98" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round" fill="none"/>
                  <circle cx="160" cy="56" r="11" fill="#DDF3EC" stroke="#0F5243" stroke-width="2.5"/><circle cx="163" cy="54" r="4" fill="#0F5243"/>
                  <path class="an-draw" style="--l:46;animation-delay:.6s" d="M136 74 H184" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round" fill="none"/>
                  <path class="an-draw" style="--l:46;animation-delay:.75s" d="M136 83 H176" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round" fill="none"/>
                  <path d="M112 36V64L119 58L126 64V36Z" fill="#FF5E1A"/>
                  <g class="an-float"><path d="M196 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FF5E1A"/></g>
                </svg>
              </div>
              <div class="p-4 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-[#0F5243] text-white text-xs font-extrabold flex items-center justify-center shrink-0">1</span>
                  <h3 class="text-[15px] font-extrabold text-slate-800">Learn</h3>
                </div>
                <p class="text-[12.5px] font-medium text-slate-500">Short notes taken straight from the textbook chapter.</p>
              </div>
            </div>

            <div class="bg-white rounded-[20px] border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden transition-all flex flex-col">
              <div class="h-32 flex items-center justify-center p-2" style="background:#D6EFF0">
                <svg viewBox="0 0 240 130" class="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  <g transform="translate(120 66)"><ellipse rx="70" ry="22" fill="none" stroke="#1AA6A0" stroke-width="2" stroke-dasharray="5 6" opacity=".6"/></g>
                  <g class="an-float">
                    <polygon points="120,34 149,50 120,66 91,50" fill="#CCFBF1" stroke="#0B2B26" stroke-width="2" stroke-linejoin="round"/>
                    <polygon points="91,50 120,66 120,100 91,84" fill="#1AA6A0" stroke="#0B2B26" stroke-width="2" stroke-linejoin="round"/>
                    <polygon points="120,66 149,50 149,84 120,100" fill="#0F5243" stroke="#0B2B26" stroke-width="2" stroke-linejoin="round"/>
                    <circle cx="105" cy="75" r="4" fill="#fff" opacity=".85"/>
                  </g>
                  <g transform="translate(120 66)"><circle class="an-orb" r="7" fill="#FF5E1A" stroke="#fff" stroke-width="2"/></g>
                  <rect x="168" y="14" width="54" height="22" rx="11" fill="#FF5E1A"/>
                  <text x="195" y="29" text-anchor="middle" font-weight="800" font-size="12" fill="#FFFFFF">360°</text>
                  <g class="an-spin"><path d="M30 30a14 14 0 0 1 24 -6" fill="none" stroke="#12304F" stroke-width="3" stroke-linecap="round"/><path d="M54 24l-1 -8 -7 4z" fill="#12304F"/></g>
                </svg>
              </div>
              <div class="p-4 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-[#0F5243] text-white text-xs font-extrabold flex items-center justify-center shrink-0">2</span>
                  <h3 class="text-[15px] font-extrabold text-slate-800">See</h3>
                </div>
                <p class="text-[12.5px] font-medium text-slate-500">Rotate, zoom and cut open labelled 3D models.</p>
              </div>
            </div>

            <div class="bg-white rounded-[20px] border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden transition-all flex flex-col">
              <div class="h-32 flex items-center justify-center p-2" style="background:#FFF3E8">
                <svg viewBox="0 0 240 130" class="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  <defs><clipPath id="clipFlaskStep"><path d="M108 24H132V52L166 100Q170 108 160 108H80Q70 108 74 100L108 52Z"/></clipPath></defs>
                  <ellipse cx="120" cy="114" rx="62" ry="5" fill="#0B2B26" opacity=".1"/>
                  <path d="M108 24H132V52L166 100Q170 108 160 108H80Q70 108 74 100L108 52Z" fill="#fff" fill-opacity=".8"/>
                  <g clip-path="url(#clipFlaskStep)">
                    <g class="an-wave"><path d="M20 74q15 -9 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V120H20Z" fill="#FF5E1A"/></g>
                    <circle class="an-bub" cx="104" cy="102" r="4" fill="#fff" style="animation-delay:0s"/>
                    <circle class="an-bub" cx="122" cy="102" r="5" fill="#fff" style="animation-delay:.8s"/>
                    <circle class="an-bub" cx="138" cy="102" r="3.5" fill="#fff" style="animation-delay:1.5s"/>
                  </g>
                  <path d="M108 24H132V52L166 100Q170 108 160 108H80Q70 108 74 100L108 52Z" fill="none" stroke="#12304F" stroke-width="3.5" stroke-linejoin="round"/>
                  <path d="M104 24H136" stroke="#12304F" stroke-width="4" stroke-linecap="round"/>
                  <g class="an-float"><path d="M184 40v14M177 47h14" stroke="#1AA6A0" stroke-width="4" stroke-linecap="round"/></g>
                </svg>
              </div>
              <div class="p-4 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-[#FF5E1A] text-white text-xs font-extrabold flex items-center justify-center shrink-0">3</span>
                  <h3 class="text-[15px] font-extrabold text-slate-800">Do</h3>
                </div>
                <p class="text-[12.5px] font-medium text-slate-500">Virtual practicals with steps and observation tables.</p>
              </div>
            </div>

            <div class="bg-white rounded-[20px] border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden transition-all flex flex-col">
              <div class="h-32 flex items-center justify-center p-2" style="background:#DCE6F2">
                <svg viewBox="0 0 240 130" class="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  <ellipse cx="120" cy="120" rx="64" ry="5" fill="#0B2B26" opacity=".1"/>
                  <rect x="56" y="14" width="128" height="100" rx="13" fill="#fff" stroke="#12304F" stroke-width="3"/>
                  <rect x="70" y="26" width="62" height="8" rx="4" fill="#12304F"/>
                  <rect x="70" y="40" width="96" height="5" rx="2.5" fill="#12304F" opacity=".2"/>
                  <circle cx="80" cy="64" r="6.5" fill="#fff" stroke="#12304F" stroke-width="2.5"/><rect x="94" y="61" width="66" height="6" rx="3" fill="#12304F" opacity=".28"/>
                  <rect class="an-hl" x="68" y="73" width="108" height="18" rx="9" fill="#DDF3EC"/>
                  <circle cx="80" cy="82" r="6.5" fill="#FF5E1A" stroke="#12304F" stroke-width="2.5"/>
                  <path d="M76.6 82.5l3 3l5 -6.5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <rect x="94" y="79" width="72" height="6" rx="3" fill="#12304F" opacity=".28"/>
                  <circle cx="80" cy="100" r="6.5" fill="#fff" stroke="#12304F" stroke-width="2.5"/><rect x="94" y="97" width="66" height="6" rx="3" fill="#12304F" opacity=".28"/>
                  <g class="an-pop"><circle cx="186" cy="26" r="16" fill="#FF5E1A" stroke="#fff" stroke-width="3"/><polygon points="186,17 188.6,23.2 195.3,23.7 190.2,28.1 191.8,34.6 186,31.1 180.2,34.6 181.8,28.1 176.7,23.7 183.4,23.2" fill="#FFF7ED"/></g>
                </svg>
              </div>
              <div class="p-4 space-y-1">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-[#0F5243] text-white text-xs font-extrabold flex items-center justify-center shrink-0">4</span>
                  <h3 class="text-[15px] font-extrabold text-slate-800">Test</h3>
                </div>
                <p class="text-[12.5px] font-medium text-slate-500">Chapter MCQs with instant feedback for every student.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. High-Impact Trust Stats Strip (School Attraction) -->
        <section class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          ${[
            { num: '5 Subjects', lbl: 'Bio · Chem · Phys · Geo · Maths', accent: 'text-[#0F5243] bg-teal-50 border-teal-200/70' },
            { num: 'Class 6–12', lbl: 'AP/TS SCERT & CBSE Aligned', accent: 'text-[#FF5E1A] bg-orange-50 border-orange-200/70' },
            { num: 'EN + తెలుగు', lbl: 'Bilingual Classroom Ready', accent: 'text-[#0F5243] bg-emerald-50 border-emerald-200/70' },
            { num: '₹0 Hardware', lbl: 'Runs in Any Modern Browser', accent: 'text-[#FF5E1A] bg-orange-50 border-orange-200/70' }
          ].map(st => `
            <div class="rounded-2xl border ${st.accent} p-4 text-center shadow-card">
              <div class="text-xl sm:text-2xl font-extrabold tracking-tight">${st.num}</div>
              <div class="text-[11.5px] font-semibold text-slate-600 mt-0.5">${st.lbl}</div>
            </div>
          `).join('')}
        </section>

        <!-- 3. Your School Gets Its Own Lab + LIVE School Name & Logo Setup (Bottom UI Only) -->
        <section id="school-setup" class="premium-gradient rounded-[24px] p-5 sm:p-8 text-white shadow-lg relative overflow-hidden">
          <div class="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
          <div class="absolute left-1/3 -bottom-16 w-56 h-56 rounded-full bg-[#FF5E1A]/15 blur-2xl pointer-events-none"></div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10">
            <!-- Left: Pitch + Live School Name & Logo Setup Card -->
            <div class="lg:col-span-7 space-y-5">
              <div>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-emerald-100 text-[11px] font-bold mb-2.5">
                  🏫 School Branding Setup
                </span>
                <h2 class="text-2xl sm:text-[30px] font-extrabold leading-tight tracking-tight">Your school gets its own lab</h2>
                <p class="text-[13.5px] sm:text-[14.5px] text-emerald-100/90 mt-2 leading-relaxed max-w-xl">
                  Display your school’s own name and logo across the portal, header, and projector Present Mode. Set it up below and send a personalized link directly to any school.
                </p>
              </div>

              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] font-semibold text-emerald-50">
                <li class="flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-[#FF5E1A] text-white text-[11px] flex items-center justify-center shrink-0">✓</span>Private link (e.g. srividya.vibhismartlab.com)</li>
                <li class="flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-[#FF5E1A] text-white text-[11px] flex items-center justify-center shrink-0">✓</span>School name &amp; logo on every screen</li>
                <li class="flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-[#FF5E1A] text-white text-[11px] flex items-center justify-center shrink-0">✓</span>One secure login for all teachers</li>
                <li class="flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-[#FF5E1A] text-white text-[11px] flex items-center justify-center shrink-0">✓</span>Telugu &amp; English medium support</li>
              </ul>

              <!-- Live School Name & Logo Editor (UI setup in bottom section only) -->
              <div class="bg-white text-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3.5 border border-white/60">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-[14px] font-extrabold text-[#0F5243]">Update School Name &amp; Logo</div>
                  <span class="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#FF5E1A] text-[10.5px] font-bold border border-orange-200/80">Live UI Preview</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="bottomSchoolName" class="block text-[11.5px] font-bold text-slate-600 mb-1">School / College Name</label>
                    <input id="bottomSchoolName" type="text" value="${escHtml(state.schoolName)}" placeholder="e.g., Sri Vidya High School" oninput="livePreviewSchoolBranding()" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#FF5E1A] focus:ring-2 focus:ring-orange-100" />
                  </div>
                  <div>
                    <label for="bottomSchoolCode" class="block text-[11.5px] font-bold text-slate-600 mb-1">Short School Code (for Link)</label>
                    <input id="bottomSchoolCode" type="text" value="${escHtml(state.schoolCode)}" placeholder="e.g., srividya" oninput="livePreviewSchoolBranding()" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#FF5E1A] focus:ring-2 focus:ring-orange-100" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="bottomSchoolBoard" class="block text-[11.5px] font-bold text-slate-600 mb-1">Syllabus / Board</label>
                    <select id="bottomSchoolBoard" onchange="livePreviewSchoolBranding()" class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white focus:outline-none focus:border-[#FF5E1A]">
                      ${['AP SCERT', 'TS SCERT', 'CBSE / NCERT', 'Other Board'].map(b => `<option value="${b}" ${state.schoolBoard === b ? 'selected' : ''}>${b}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="block text-[11.5px] font-bold text-slate-600 mb-1">School Logo (PNG / JPG / SVG)</label>
                    <div class="flex items-center gap-2">
                      <label class="flex-1 px-3 py-2 rounded-xl border border-dashed border-teal-300 bg-teal-50/50 hover:bg-teal-50 text-[#0F5243] text-xs font-bold text-center cursor-pointer transition-colors truncate">
                        <span>${state.schoolLogo ? 'Change Logo Image' : 'Upload School Logo'}</span>
                        <input id="bottomSchoolLogoInput" type="file" accept="image/*" class="hidden" onchange="handleSchoolLogoUpload(event)" />
                      </label>
                      ${state.schoolLogo ? `<button type="button" onclick="removeSchoolLogo()" class="px-2.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold cursor-pointer">✕</button>` : ''}
                    </div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-2 pt-1">
                  <button type="button" onclick="applyBottomSchoolSetup()" class="px-4 py-2 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-xs font-bold shadow-orange-glow cursor-pointer transition-all">Save &amp; Display on Website</button>
                  <button type="button" onclick="copyShareableSchoolLink()" class="px-4 py-2 rounded-xl bg-[#0F5243] hover:bg-[#09533E] text-white text-xs font-bold cursor-pointer transition-all">Copy School Share Link</button>
                  <button type="button" onclick="resetBottomSchoolSetup()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer transition-all">Reset</button>
                </div>
              </div>
            </div>

            <!-- Right: Live School Browser Card Preview -->
            <div class="lg:col-span-5 space-y-3">
              <div class="bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/80 text-slate-800">
                <div class="bg-slate-100 border-b border-slate-200 px-4 py-2.5 flex items-center gap-2">
                  <div class="flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <div id="previewSchoolUrl" class="flex-1 bg-white rounded-lg px-3 py-1 text-[11.5px] font-semibold text-slate-500 border border-slate-200/80 truncate">
                    ${escHtml(displaySlug)}.vibhismartlab.com
                  </div>
                </div>

                <div class="p-5 space-y-4">
                  <div class="flex items-center gap-3.5">
                    <div id="previewSchoolLogoBox" class="w-14 h-14 rounded-2xl ${state.schoolLogo ? 'bg-white border border-slate-200' : 'bg-gradient-to-br from-[#0F5243] to-[#1AA6A0]'} flex items-center justify-center overflow-hidden shadow-md shrink-0">
                      ${logoMarkup}
                    </div>
                    <div class="min-w-0">
                      <div id="previewSchoolNameText" class="text-[19px] font-extrabold text-slate-800 leading-tight truncate">${escHtml(displaySchool)}</div>
                      <div id="previewSchoolMeta" class="text-[12.5px] font-semibold text-slate-500 mt-0.5">Class ${state.selectedClass} · ${escHtml(state.selectedSubject)} Lab · ${escHtml(state.schoolBoard)}</div>
                    </div>
                  </div>

                  <div class="flex flex-wrap gap-2">
                    <span class="px-3 py-1 rounded-full bg-[#D1FAE5] text-[#0F5243] text-[11px] font-bold">Annual school license</span>
                    <span class="px-3 py-1 rounded-full bg-[#FFF7ED] text-[#FF5E1A] border border-orange-200/80 text-[11px] font-bold">${escHtml(state.schoolPlan)}</span>
                  </div>

                  <div class="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3 flex items-center gap-3">
                    <div class="w-16 h-12 rounded-lg overflow-hidden border border-teal-100 shrink-0">${renderCardPreview(state.selectedSubject, 0)}</div>
                    <div class="min-w-0 flex-1">
                      <div class="text-[12px] font-bold text-[#0F5243] truncate">Ready for Projector Display</div>
                      <div class="text-[11px] font-medium text-slate-500 truncate">Logo &amp; name shown in Present Mode</div>
                    </div>
                    <button type="button" onclick="openLabModal('${state.selectedSubject}', '3d'); setTimeout(()=>togglePresentMode(true), 140)" class="px-2.5 py-1.5 rounded-lg bg-[#FF5E1A] text-white text-[10.5px] font-bold hover:bg-orange-600 cursor-pointer shrink-0">Preview</button>
                  </div>

                  <div class="text-[11px] font-medium text-slate-400">
                    ${state.schoolName ? 'Showing your saved school branding live on this portal.' : 'Sample school shown for illustration. Update on the left to personalize.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Runs on What Your Classroom Already Has (added from vibhi-proto-by-venky.netlify.app) -->
        <section class="space-y-4">
          <div>
            <h2 class="text-[20px] sm:text-[22px] font-extrabold text-slate-800 tracking-tight">Runs on what your classroom already has</h2>
            <p class="text-xs sm:text-[13px] font-medium text-slate-500 mt-0.5">No special VR headsets or lab hardware required — just open the link in Chrome or Edge.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card hover:border-teal-200 transition-all space-y-2.5">
              <div class="w-11 h-11 rounded-xl bg-teal-50 text-[#0F5243] flex items-center justify-center">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>
              </div>
              <div class="text-[15px] font-extrabold text-slate-800">Projector</div>
              <p class="text-[12.5px] font-medium text-slate-500">Show the 3D model clearly to the whole classroom with Present Mode.</p>
            </div>
            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card hover:border-teal-200 transition-all space-y-2.5">
              <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M7 21h10M9 17l-1 4M15 17l1 4"/></svg>
              </div>
              <div class="text-[15px] font-extrabold text-slate-800">Smart board</div>
              <p class="text-[12.5px] font-medium text-slate-500">Works smoothly on interactive flat panels with touch rotate &amp; pinch zoom.</p>
            </div>
            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card hover:border-orange-200 transition-all space-y-2.5">
              <div class="w-11 h-11 rounded-xl bg-orange-50 text-[#FF5E1A] flex items-center justify-center">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>
              </div>
              <div class="text-[15px] font-extrabold text-slate-800">Laptop &amp; lab PCs</div>
              <p class="text-[12.5px] font-medium text-slate-500">Teachers sign in once with a single school login for all classes.</p>
            </div>
            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-card hover:border-slate-300 transition-all space-y-2.5">
              <div class="w-11 h-11 rounded-xl bg-slate-100 text-[#12304F] flex items-center justify-center">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 18h2"/></svg>
              </div>
              <div class="text-[15px] font-extrabold text-slate-800">Tablet &amp; phone</div>
              <p class="text-[12.5px] font-medium text-slate-500">Students can revise 3D models, notes, and MCQs at home on any browser.</p>
            </div>
          </div>
        </section>

        <!-- 5. Why Principals & Teachers Choose VibhillionAI (Added Attraction) -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white rounded-[20px] p-5 border border-slate-200/80 shadow-card flex gap-3.5 items-start">
            <div class="w-11 h-11 rounded-xl bg-orange-50 text-[#FF5E1A] flex items-center justify-center text-lg shrink-0">🎯</div>
            <div>
              <h3 class="text-[14.5px] font-extrabold text-slate-800">Higher Student Retention</h3>
              <p class="text-[12.5px] font-medium text-slate-500 mt-1">Seeing atoms, cells, and trajectories in 3D makes tough chapters memorable for board exams.</p>
            </div>
          </div>
          <div class="bg-white rounded-[20px] p-5 border border-slate-200/80 shadow-card flex gap-3.5 items-start">
            <div class="w-11 h-11 rounded-xl bg-teal-50 text-[#0F5243] flex items-center justify-center text-lg shrink-0">⏱️</div>
            <div>
              <h3 class="text-[14.5px] font-extrabold text-slate-800">Saves Teacher Prep Time</h3>
              <p class="text-[12.5px] font-medium text-slate-500 mt-1">Ready-made chapter notes, observation tables, and instant MCQ tests in one single screen.</p>
            </div>
          </div>
          <div class="bg-white rounded-[20px] p-5 border border-slate-200/80 shadow-card flex gap-3.5 items-start">
            <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-lg shrink-0">🛡️</div>
            <div>
              <h3 class="text-[14.5px] font-extrabold text-slate-800">Safe Virtual Practicals</h3>
              <p class="text-[12.5px] font-medium text-slate-500 mt-1">Zero chemical breakage or consumables cost — every class gets hands-on practice safely.</p>
            </div>
          </div>
        </section>

        <!-- 6. Simple Yearly Plans Per School + Pilot Band (from vibhi-proto-by-venky.netlify.app/pricing) -->
        <section id="school-plans" class="space-y-4">
          <div class="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 class="text-[20px] sm:text-[22px] font-extrabold text-slate-800 tracking-tight">Simple yearly plans per school</h2>
              <p class="text-xs sm:text-[13px] font-medium text-slate-500 mt-0.5">All plans include school name &amp; logo branding. Junior colleges from ₹30,000/yr.</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-[#FFF7ED] border border-orange-200 text-[#FF5E1A] text-xs font-bold">Free 1-month pilot available</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="text-[16px] font-extrabold text-slate-800">Basic</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10.5px] font-bold">Starter</span>
                </div>
                <div class="text-3xl font-extrabold text-[#0F5243]">₹10,000<span class="text-xs font-semibold text-slate-400"> / year</span></div>
                <ul class="space-y-2 text-[12.5px] font-medium text-slate-600">
                  <li>✓ Core 3D science models (Classes 6–10)</li>
                  <li>✓ School name &amp; logo in header</li>
                  <li>✓ One school login for teachers</li>
                </ul>
              </div>
              <button onclick="openPlanDemo('basic')" class="mt-5 w-full py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F5243] border border-teal-200 text-xs font-bold cursor-pointer transition-colors">Choose Basic Plan</button>
            </div>

            <div class="bg-white rounded-[20px] p-5 border-2 border-[#FF5E1A] shadow-lg flex flex-col justify-between relative">
              <span class="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-[#FF5E1A] text-white text-[10.5px] font-bold shadow-xs">Most Popular</span>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="text-[16px] font-extrabold text-slate-800">Standard</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#FF5E1A] text-[10.5px] font-bold">Best Value</span>
                </div>
                <div class="text-3xl font-extrabold text-[#FF5E1A]">₹20,000<span class="text-xs font-semibold text-slate-400"> / year</span></div>
                <ul class="space-y-2 text-[12.5px] font-medium text-slate-700">
                  <li>✓ All 5 subjects (Bio, Chem, Phys, Geo, Maths)</li>
                  <li>✓ Virtual practicals + Chapter MCQs</li>
                  <li>✓ Fullscreen Present Mode &amp; private link</li>
                  <li>✓ Priority WhatsApp teacher onboarding</li>
                </ul>
              </div>
              <button onclick="openPlanDemo('standard')" class="mt-5 w-full py-2.5 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-xs font-bold shadow-orange-glow cursor-pointer transition-colors">Request Standard Demo</button>
            </div>

            <div class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <h3 class="text-[16px] font-extrabold text-slate-800">Premium</h3>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#0F5243] text-[10.5px] font-bold">Full Suite</span>
                </div>
                <div class="text-3xl font-extrabold text-[#0F5243]">₹40,000<span class="text-xs font-semibold text-slate-400"> / year</span></div>
                <ul class="space-y-2 text-[12.5px] font-medium text-slate-600">
                  <li>✓ Everything in Standard (Classes 6–12)</li>
                  <li>✓ Telugu &amp; English bilingual content</li>
                  <li>✓ Custom school domain + logo branding</li>
                  <li>✓ Dedicated support &amp; faculty training</li>
                </ul>
              </div>
              <button onclick="openPlanDemo('premium')" class="mt-5 w-full py-2.5 rounded-xl bg-[#0F5243] hover:bg-[#09533E] text-white text-xs font-bold cursor-pointer transition-colors">Choose Premium Plan</button>
            </div>
          </div>

          <div class="hero-gradient rounded-[22px] p-5 sm:p-6 border border-teal-200/80 shadow-card flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 class="text-lg sm:text-xl font-extrabold text-[#0F5243]">Start with a free one-month pilot for your school</h3>
              <p class="text-xs sm:text-[13.5px] font-medium text-[#0F5243]/80 mt-1">Test interactive 3D labs in your real classrooms with your school name &amp; logo before paying.</p>
            </div>
            <button onclick="openPlanDemo('pilot')" class="px-6 py-3 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-[13.5px] font-bold shadow-orange-glow cursor-pointer transition-all shrink-0">Book Free Pilot →</button>
          </div>
        </section>

        <!-- 7. Quick FAQ for Schools -->
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/80 shadow-card space-y-3">
          <h2 class="text-[17px] font-extrabold text-slate-800">Questions schools ask</h2>
          <div class="divide-y divide-slate-100">
            ${[
              ['Do we need any special hardware or VR headsets?', 'No. VibhillionAI Science Lab runs directly inside Chrome or Edge on your existing projector, smart board, laptop, tablet, or phone.'],
              ['Can we display our own school name and logo?', 'Yes! Use the School Branding Setup above to upload your logo and set your school name. It instantly updates the header, preview card, and projector Present Mode.'],
              ['Is the syllabus aligned with AP/TS SCERT and NCERT?', 'Yes. Chapters cover Physics, Chemistry, Biology, Geography, and Maths aligned with state SCERT and CBSE/NCERT topics, with bilingual support.'],
              ['How does the free 1-month pilot work?', 'We share a personalized portal link with your school branding so teachers can try the 3D models, practicals, and quizzes in class for 30 days.']
            ].map(([q, a]) => `
              <details class="vsl-faq py-3 group">
                <summary class="flex items-center justify-between gap-3 text-[13.5px] font-bold text-slate-800 cursor-pointer list-none">
                  <span>${q}</span>
                  <svg class="w-4 h-4 text-[#FF5E1A] transition-transform shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M19 9l-7 7-7-7"/></svg>
                </summary>
                <p class="text-[12.5px] font-medium text-slate-500 mt-2 leading-relaxed pr-6">${a}</p>
              </details>
            `).join('')}
          </div>
        </section>

        <!-- 8. Portal Footer -->
        <footer class="pt-4 pb-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-500">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-[#FF5E1A]"></span>
            <span>VibhillionAI Science Lab${state.schoolName ? ` · Customized for ${escHtml(state.schoolName)}` : ''}</span>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <button onclick="navigateTo('3D Lab')" class="hover:text-[#0F5243] cursor-pointer">3D Lab</button>
            <button onclick="navigateTo('Quizzes')" class="hover:text-[#0F5243] cursor-pointer">Quizzes</button>
            <button onclick="document.getElementById('school-setup').scrollIntoView({behavior:'smooth'})" class="hover:text-[#0F5243] cursor-pointer">School Setup</button>
            <button onclick="document.getElementById('school-plans').scrollIntoView({behavior:'smooth'})" class="hover:text-[#0F5243] cursor-pointer">Pricing</button>
            <button onclick="openSchoolDemoModal()" class="text-[#FF5E1A] hover:underline cursor-pointer">Request Demo</button>
          </div>
        </footer>
      `;
    }

    function renderOptionStepSection() {
      if (state.viewStep === 'class-list') {
        return `
          <section class="bg-white rounded-[20px] p-4 sm:p-5 border border-orange-200/80 shadow-card space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors cursor-pointer">← Home</button>
                <span class="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#FF5E1A] text-[11px] font-bold">Step 1</span>
                <h2 class="text-[16px] font-bold text-slate-800">Select a Class Name</h2>
              </div>
              <span class="text-xs font-medium text-slate-400">Click any class to display its subjects &amp; 3D labs</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
              ${CLASSES.map(c => `
                <button onclick="selectSidebarClass(${c.num})" class="group rounded-2xl border border-slate-200/90 hover:border-[#FF5E1A] bg-slate-50/60 hover:bg-orange-50/40 p-3 text-left transition-all cursor-pointer flex flex-col gap-2.5">
                  <div class="w-full h-16 rounded-xl ${c.iconBg} flex items-center justify-center relative overflow-hidden">
                    <div class="scale-110 group-hover:scale-125 transition-transform">${getClassIcon(c.iconType, c.iconColor)}</div>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-[13.5px] font-bold text-slate-800 group-hover:text-[#FF5E1A]">${c.label}</span>
                    <span class="text-xs font-bold text-[#FF5E1A]">→</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </section>
        `;
      }

      if (state.viewStep === 'class-options') {
        return `
          <section class="bg-white rounded-[20px] p-4 sm:p-5 border border-orange-200/80 shadow-card space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors cursor-pointer">← Home</button>
                <span class="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#FF5E1A] text-[11px] font-bold">Class ${state.selectedClass}</span>
                <h2 class="text-[16px] font-bold text-slate-800">Class ${state.selectedClass} Options</h2>
              </div>
              <span class="text-xs font-medium text-slate-400">Choose Subjects to view subject 3D modules</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button onclick="openSubjectsList()" class="group rounded-2xl border-2 border-[#FF5E1A]/80 bg-orange-50/40 hover:bg-orange-50 p-4 text-left transition-all cursor-pointer flex items-center gap-3.5 shadow-2xs">
                <div class="w-12 h-12 rounded-xl bg-[#FF5E1A] text-white flex items-center justify-center shrink-0 shadow-orange-glow">${getNavIcon('subjects', true)}</div>
                <div class="flex-1">
                  <div class="text-[14.5px] font-bold text-slate-800 group-hover:text-[#FF5E1A]">Subjects</div>
                  <div class="text-xs font-medium text-slate-500">Physics, Chemistry, Biology, Math Lab &amp; Geography</div>
                </div>
                <span class="text-sm font-bold text-[#FF5E1A]">→</span>
              </button>

              <button onclick="navigateTo('3D Lab')" class="group rounded-2xl border border-slate-200/90 hover:border-teal-400 bg-slate-50/50 p-4 text-left transition-all cursor-pointer flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-xl bg-teal-50 text-[#0F5243] flex items-center justify-center shrink-0">${getNavIcon('cube', false)}</div>
                <div class="flex-1">
                  <div class="text-[14px] font-bold text-slate-800">3D Lab Modules</div>
                  <div class="text-xs font-medium text-slate-500">Class ${state.selectedClass} interactive models</div>
                </div>
                <span class="text-xs font-bold text-slate-400 group-hover:text-[#0F5243]">→</span>
              </button>

              <button onclick="navigateTo('Quizzes')" class="group rounded-2xl border border-slate-200/90 hover:border-teal-400 bg-slate-50/50 p-4 text-left transition-all cursor-pointer flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">${getNavIcon('check', false)}</div>
                <div class="flex-1">
                  <div class="text-[14px] font-bold text-slate-800">Class Quizzes</div>
                  <div class="text-xs font-medium text-slate-500">Chapter-wise MCQ assessments</div>
                </div>
                <span class="text-xs font-bold text-slate-400 group-hover:text-emerald-700">→</span>
              </button>
            </div>
          </section>
        `;
      }

      if (state.viewStep === 'subject-names') {
        return `
          <section class="bg-white rounded-[20px] p-4 sm:p-5 border border-teal-200/80 shadow-card space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <button onclick="selectSidebarClass(${state.selectedClass})" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors cursor-pointer">← Class ${state.selectedClass}</button>
                <span class="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0F5243] text-[11px] font-bold">Class ${state.selectedClass} • Subjects</span>
                <h2 class="text-[16px] font-bold text-slate-800">Choose a Subject</h2>
              </div>
              <span class="text-xs font-medium text-slate-400">Click any subject to view its 3D models &amp; chapter</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              ${SUBJECT_SUBITEMS.map(sub => `
                <button onclick="navigateTo('${sub.id}')" class="group rounded-2xl border border-slate-200/90 hover:border-[#FF5E1A] bg-slate-50/50 hover:bg-orange-50/40 p-3 text-left shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col gap-2.5">
                  <div class="w-full h-24 rounded-xl overflow-hidden border border-teal-100">${renderCardPreview(sub.id, 0)}</div>
                  <div class="flex items-center justify-between px-0.5">
                    <div class="flex items-center gap-2">
                      <span class="w-7 h-7 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0">${getNavIcon(sub.icon, false)}</span>
                      <div>
                        <div class="text-[13.5px] font-bold text-slate-800 group-hover:text-[#FF5E1A]">${sub.label}</div>
                        <div class="text-[10.5px] font-medium text-slate-400">Class ${state.selectedClass}</div>
                      </div>
                    </div>
                    <span class="text-xs font-bold text-[#FF5E1A]">→</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </section>
        `;
      }

      if (state.viewStep === 'subject-diagrams') {
        const modules = SUBJECT_MODULES[state.selectedSubject] || SUBJECT_MODULES['Physics'];
        const curr = CURRICULUM[state.selectedSubject] || CURRICULUM['Physics'];
        return `
          <section class="bg-white rounded-[20px] p-4 sm:p-5 border border-orange-200/90 shadow-card space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <button onclick="openSubjectsList()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors cursor-pointer">← Subjects</button>
                <span class="px-2.5 py-0.5 rounded-full bg-[#FF5E1A] text-white text-[11px] font-bold">Class ${state.selectedClass} • ${state.selectedSubject}</span>
                <h2 class="text-[16px] font-bold text-slate-800">${state.selectedSubject} — 3D Models &amp; Diagrams</h2>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                ${SUBJECT_SUBITEMS.map(sub => `
                  <button onclick="navigateTo('${sub.id}')" class="px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${state.selectedSubject === sub.id ? 'bg-orange-50 text-[#FF5E1A] border border-orange-200' : 'text-slate-500 hover:bg-slate-100'}">${sub.label}</button>
                `).join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${modules.map((m, idx) => `
                <div onclick="openLabModal('${state.selectedSubject}', '3d', '${m.preset}')" class="group rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-[#FF5E1A] p-3 flex flex-col gap-3 hover:shadow-md transition-all cursor-pointer">
                  <div class="w-full h-44 rounded-xl overflow-hidden shadow-2xs border border-teal-100 relative">
                    ${renderCardPreview(state.selectedSubject, idx)}
                    <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[#0F5243] text-[10.5px] font-bold border border-teal-100">${m.badge}</span>
                  </div>
                  <div class="flex-1 space-y-1">
                    <div class="text-[14px] font-bold text-slate-800 group-hover:text-[#FF5E1A]">${escHtml(m.title)}</div>
                    <div class="text-[12px] font-medium text-slate-500">${escHtml(m.subtitle)}</div>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span class="text-[11px] font-semibold text-slate-400">Class ${state.selectedClass} • ${state.selectedSubject}</span>
                    <span class="text-[12px] font-bold text-[#FF5E1A]">Launch 3D →</span>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="rounded-2xl bg-teal-50/60 border border-teal-200/70 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="text-[13.5px] font-bold text-[#0F5243]">${escHtml(curr.chapterTitle)}</div>
                <div class="text-xs font-medium text-slate-600 mt-0.5">${escHtml(curr.chapterMeta)} — includes Notes, Virtual Practical &amp; ${curr.test.length} MCQs.</div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button onclick="openLabModal('${state.selectedSubject}', 'notes')" class="px-3.5 py-2 rounded-xl bg-white border border-teal-200 text-[#0F5243] text-xs font-bold hover:bg-teal-100/50 cursor-pointer">Read Notes</button>
                <button onclick="openLabModal('${state.selectedSubject}', 'practical')" class="px-3.5 py-2 rounded-xl bg-[#0F5243] text-white text-xs font-bold hover:bg-[#09533E] cursor-pointer">Virtual Practical</button>
                <button onclick="openLabModal('${state.selectedSubject}', 'quiz')" class="px-3.5 py-2 rounded-xl bg-[#FF5E1A] text-white text-xs font-bold hover:bg-orange-600 shadow-orange-glow cursor-pointer">Start Quiz</button>
              </div>
            </div>
          </section>
        `;
      }

      if (state.viewStep === 'nav-option') {
        if (state.activeNav === '3D Lab') return render3DLabWorkspace();
        if (state.activeNav === 'Quizzes') return renderQuizzesWorkspace();
        if (state.activeNav === 'AI Tutor') return renderAITutorWorkspace();
        if (state.activeNav === 'My Progress') return renderProgressWorkspace();
        if (state.activeNav === 'Bookmarks') return renderBookmarksWorkspace();
        if (state.activeNav === 'Achievements') return renderAchievementsWorkspace();
        if (state.activeNav === 'Settings') return renderSettingsWorkspace();
      }

      return '';
    }

    function render3DLabWorkspace() {
      const s = state.selectedSubject;
      const curr = CURRICULUM[s] || CURRICULUM['Biology'];
      return `
        <section class="bg-white rounded-[22px] p-4 sm:p-5 border border-slate-200/90 shadow-card space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
              <span class="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#FF5E1A] text-[11px] font-bold">Class ${state.selectedClass}</span>
              <h2 class="text-[18px] font-extrabold text-slate-800">Interactive 3D Lab Studio</h2>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${SUBJECT_SUBITEMS.map(sub => `
                <button onclick="switchStudioSubject('${sub.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${s === sub.id ? 'bg-[#FF5E1A] text-white shadow-orange-glow' : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-[#0F5243]'}">${sub.label}</button>
              `).join('')}
              <button onclick="openLabModal('${s}', '3d'); setTimeout(()=>togglePresentMode(true), 120)" class="px-3 py-1.5 rounded-xl bg-[#0F5243] text-white text-xs font-bold hover:bg-[#09533E] cursor-pointer">Present Mode</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div class="lg:col-span-8">
              <div id="studioStageWrap" class="stage-wrap stage-bg relative rounded-2xl border border-teal-200/80 h-[380px] sm:h-[460px] overflow-hidden">
                <div id="studioFallback" class="w-full h-full flex items-center justify-center">${getFolderFallbackSVG(SUBJ_TO_KEY[s] || 'bio')}</div>
                <span class="pointer-events-none absolute left-3 bottom-3 px-2.5 py-1 rounded-full bg-white/90 text-[#0F5243] text-[11px] font-bold border border-teal-100 shadow-2xs">Drag to rotate · scroll or pinch to zoom</span>
              </div>
            </div>
            <div class="lg:col-span-4 flex flex-col justify-between gap-3 bg-slate-50/70 rounded-2xl border border-slate-200/80 p-4">
              <div class="space-y-3">
                <div class="bg-white rounded-xl p-3.5 border border-slate-200/80">
                  <div id="studioInfoName" class="text-[15px] font-extrabold text-[#0F5243]">${escHtml(curr.chapterTitle)}</div>
                  <div id="studioInfoDesc" class="text-[12.5px] font-medium text-slate-600 mt-1 leading-relaxed">Select a control below to inspect parts, cut open, toggle views, or launch angles.</div>
                </div>
                <div>
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2">Parts &amp; Controls</div>
                  <div id="studioParts" class="flex flex-wrap gap-1.5"></div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-200/70 space-y-2">
                <div class="grid grid-cols-3 gap-1.5">
                  <button onclick="openLabModal('${s}', 'notes')" class="py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0F5243] text-[#0F5243] text-[11.5px] font-bold cursor-pointer">Notes</button>
                  <button onclick="openLabModal('${s}', 'practical')" class="py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0F5243] text-[#0F5243] text-[11.5px] font-bold cursor-pointer">Practical</button>
                  <button onclick="openLabModal('${s}', 'quiz')" class="py-2 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-[11.5px] font-bold cursor-pointer">Quiz</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderQuizzesWorkspace() {
      const curr = CURRICULUM[pageQuizSubject] || CURRICULUM['Physics'];
      const q = curr.test[pageQuizIdx];
      const L = 'ABCD';
      return `
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
              <h2 class="text-[17px] font-extrabold text-slate-800">Chapter Quizzes</h2>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${SUBJECT_SUBITEMS.map(sub => `
                <button onclick="selectPageQuiz('${sub.id}')" class="px-3 py-1 rounded-xl text-xs font-bold cursor-pointer ${pageQuizSubject === sub.id ? 'bg-[#FF5E1A] text-white shadow-orange-glow' : 'bg-slate-100 text-slate-600 hover:bg-teal-50'}">${sub.label}</button>
              `).join('')}
            </div>
          </div>
          <div id="pageQuizCard" class="rounded-2xl bg-slate-50/70 border border-slate-200/80 p-5 max-w-2xl">
            <div class="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
              <span>${pageQuizSubject} • Question ${pageQuizIdx + 1} of ${curr.test.length}</span>
              <span class="text-[#0F5243]">Score: ${pageQuizScore}</span>
            </div>
            <div class="h-2 rounded-full bg-slate-200 overflow-hidden mb-4">
              <div class="h-full bg-[#FF5E1A] transition-all" style="width:${(pageQuizIdx / curr.test.length) * 100}%"></div>
            </div>
            <div class="text-[16px] font-bold text-slate-800 mb-4">${escHtml(q.q)}</div>
            <div class="space-y-2" id="pageQuizOpts">
              ${q.o.map((opt, idx) => `
                <button onclick="answerPageQuiz(${idx})" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#FF5E1A] text-left text-sm font-semibold text-slate-700 cursor-pointer transition-all">
                  <span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">${L[idx]}</span>
                  <span>${escHtml(opt)}</span>
                </button>
              `).join('')}
            </div>
            <div id="pageQuizFeedback" class="hidden mt-3 p-3 rounded-xl text-xs font-semibold"></div>
            <div id="pageQuizNextWrap" class="hidden mt-3 flex justify-end">
              <button onclick="nextPageQuiz()" class="px-5 py-2 rounded-xl bg-[#0F5243] text-white text-xs font-bold cursor-pointer">${pageQuizIdx === curr.test.length - 1 ? 'See Result' : 'Next Question →'}</button>
            </div>
          </div>
        </section>
      `;
    }

    function renderAITutorWorkspace() {
      return `
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card space-y-4">
          <div class="flex items-center gap-2.5">
            <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
            <h2 class="text-[17px] font-extrabold text-slate-800">AI Science Tutor</h2>
          </div>
          <div class="max-w-3xl space-y-3">
            <div id="tutorChatBox" class="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-3 max-h-[340px] overflow-y-auto">
              ${state.tutorHistory.map(msg => `
                <div class="flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}">
                  <div class="max-w-[85%] px-4 py-2.5 rounded-2xl text-[13px] font-medium leading-relaxed ${msg.role === 'user' ? 'bg-[#FF5E1A] text-white' : 'bg-white border border-slate-200 text-slate-700'}">${escHtml(msg.text)}</div>
                </div>
              `).join('')}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${['What is mitochondria?', 'Bond angle of water?', 'Best angle for projectile?', 'Volume of a cone?', 'Tropic of Cancer states?'].map(q => `
                <button onclick="askTutor('${q}')" class="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F5243] text-[11.5px] font-bold hover:bg-teal-100 cursor-pointer">${q}</button>
              `).join('')}
            </div>
            <form onsubmit="submitTutorForm(event)" class="flex gap-2">
              <input id="tutorInput" type="text" placeholder="Ask any science or maths question..." class="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#FF5E1A]" />
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#0F5243] hover:bg-[#09533E] text-white text-sm font-bold cursor-pointer">Ask</button>
            </form>
          </div>
        </section>
      `;
    }

    function renderProgressWorkspace() {
      const doneLabs = state.explored.length;
      const doneQuizzes = Object.keys(state.quizScores).length;
      return `
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card space-y-4">
          <div class="flex items-center gap-2.5">
            <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
            <h2 class="text-[17px] font-extrabold text-slate-800">My Learning Progress</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div class="rounded-2xl bg-teal-50/70 border border-teal-200/70 p-4">
              <div class="text-xs font-bold text-[#0F5243] uppercase">3D Labs Explored</div>
              <div class="text-3xl font-extrabold text-[#0F5243] mt-1">${doneLabs} / 5</div>
            </div>
            <div class="rounded-2xl bg-orange-50/80 border border-orange-200/70 p-4">
              <div class="text-xs font-bold text-[#FF5E1A] uppercase">Quizzes Completed</div>
              <div class="text-3xl font-extrabold text-[#FF5E1A] mt-1">${doneQuizzes} / 5</div>
            </div>
            <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
              <div class="text-xs font-bold text-slate-600 uppercase">Bookmarks Saved</div>
              <div class="text-3xl font-extrabold text-slate-800 mt-1">${state.bookmarks.length}</div>
            </div>
          </div>
          <div class="space-y-2.5">
            ${SUBJECT_SUBITEMS.map(sub => {
              const seen = state.explored.includes(sub.id);
              const qScore = state.quizScores[sub.id];
              return `
                <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/40">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-10 rounded-lg overflow-hidden border border-teal-100">${renderCardPreview(sub.id, 0)}</div>
                    <div>
                      <div class="text-sm font-bold text-slate-800">${sub.label} — ${escHtml(CURRICULUM[sub.id].chapterTitle)}</div>
                      <div class="text-xs font-medium text-slate-500">${seen ? '3D model explored' : 'Not opened yet'}${qScore !== undefined ? ` • Quiz: ${qScore}/4` : ''}</div>
                    </div>
                  </div>
                  <button onclick="openLabModal('${sub.id}', '3d')" class="px-3.5 py-1.5 rounded-xl bg-[#FF5E1A] text-white text-xs font-bold cursor-pointer">Open Lab →</button>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    function renderBookmarksWorkspace() {
      const list = SUBJECT_SUBITEMS.filter(s => state.bookmarks.includes(s.id));
      return `
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card space-y-4">
          <div class="flex items-center gap-2.5">
            <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
            <h2 class="text-[17px] font-extrabold text-slate-800">Bookmarked 3D Labs</h2>
          </div>
          ${list.length === 0 ? `<p class="text-sm text-slate-500">No bookmarks yet. Open any 3D lab and tap Bookmark to save it here.</p>` : `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            ${list.map(sub => `
              <div class="rounded-2xl border border-slate-200 p-3 bg-slate-50/50 space-y-2.5">
                <div class="w-full h-36 rounded-xl overflow-hidden border border-teal-100 cursor-pointer" onclick="openLabModal('${sub.id}', '3d')">${renderCardPreview(sub.id, 0)}</div>
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-sm font-bold text-slate-800">${sub.label}</div>
                    <div class="text-[11px] text-slate-500">${escHtml(CURRICULUM[sub.id].chapterTitle)}</div>
                  </div>
                  <button onclick="toggleBookmark('${sub.id}'); renderMain();" class="text-xs font-bold text-rose-500 hover:underline cursor-pointer">Remove</button>
                </div>
              </div>
            `).join('')}
          </div>`}
        </section>
      `;
    }

    function renderAchievementsWorkspace() {
      const badges = [
        { title: 'First 3D Explorer', desc: 'Open at least 1 interactive 3D model', ok: state.explored.length >= 1 },
        { title: 'Full Lab Champion', desc: 'Explore all 5 subject 3D models', ok: state.explored.length >= 5 },
        { title: 'Quiz Starter', desc: 'Complete any chapter quiz', ok: Object.keys(state.quizScores).length >= 1 },
        { title: 'School Ready', desc: 'Customize your school name in Settings', ok: !!state.schoolName },
      ];
      return `
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card space-y-4">
          <div class="flex items-center gap-2.5">
            <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
            <h2 class="text-[17px] font-extrabold text-slate-800">Achievements</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            ${badges.map(b => `
              <div class="rounded-2xl p-4 border ${b.ok ? 'bg-orange-50/70 border-orange-200' : 'bg-slate-50 border-slate-200 opacity-75'}">
                <div class="text-2xl mb-2">${b.ok ? '🏆' : '🔒'}</div>
                <div class="text-sm font-bold ${b.ok ? 'text-[#0F5243]' : 'text-slate-600'}">${b.title}</div>
                <div class="text-xs text-slate-500 mt-1">${b.desc}</div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    function renderSettingsWorkspace() {
      return `
        <section class="bg-white rounded-[20px] p-5 border border-slate-200/90 shadow-card space-y-4 max-w-xl">
          <div class="flex items-center gap-2.5">
            <button onclick="navigateTo('Home')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold cursor-pointer">← Home</button>
            <h2 class="text-[17px] font-extrabold text-slate-800">School Branding &amp; Settings</h2>
          </div>
          <p class="text-xs font-medium text-slate-500">Enter your school name to show it in the portal header and Present Mode when sending this link to schools.</p>
          <div class="space-y-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">School / College Name</label>
              <input id="settingsSchoolInput" type="text" value="${escHtml(state.schoolName)}" placeholder="e.g., Sri Vidya High School" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#FF5E1A]" />
            </div>
            <div class="flex gap-2">
              <button onclick="saveSchoolName()" class="px-5 py-2 rounded-xl bg-[#FF5E1A] hover:bg-orange-600 text-white text-xs font-bold shadow-orange-glow cursor-pointer">Save School Name</button>
              <button onclick="clearSchoolName()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer">Reset</button>
            </div>
          </div>
        </section>
      `;
    }

    /* =====================================================================
       NAVIGATION & INTERACTION
       ===================================================================== */
    function toggleClassMenu() {
      state.classMenuOpen = !state.classMenuOpen;
      if (state.classMenuOpen) {
        state.classSelectedInMenu = false;
        state.subjectsMenuOpen = false;
        state.viewStep = 'class-list';
      } else {
        state.classSelectedInMenu = false;
        state.subjectsMenuOpen = false;
        state.viewStep = 'home';
      }
      renderMain();
    }

    function selectSidebarClass(classNum) {
      state.selectedClass = classNum;
      state.classSelectedInMenu = true;
      state.classMenuOpen = true;
      state.subjectsMenuOpen = false;
      state.viewStep = 'class-options';
      renderMain();
    }

    function openSubjectsList() {
      state.classMenuOpen = true;
      state.classSelectedInMenu = true;
      state.subjectsMenuOpen = true;
      state.viewStep = 'subject-names';
      renderMain();
    }

    function toggleSubjectsMenu() {
      state.subjectsMenuOpen = !state.subjectsMenuOpen;
      state.viewStep = state.subjectsMenuOpen ? 'subject-names' : 'class-options';
      renderMain();
    }

    function navigateTo(navId) {
      state.activeNav = navId;
      const isSubject = SUBJECT_SUBITEMS.some(s => s.id === navId);
      if (isSubject) {
        state.selectedSubject = navId;
        state.classMenuOpen = true;
        state.classSelectedInMenu = true;
        state.subjectsMenuOpen = true;
        state.viewStep = 'subject-diagrams';
      } else if (navId === 'Home') {
        state.classMenuOpen = false;
        state.classSelectedInMenu = false;
        state.subjectsMenuOpen = false;
        state.viewStep = 'home';
      } else {
        state.classMenuOpen = false;
        state.classSelectedInMenu = false;
        state.subjectsMenuOpen = false;
        state.viewStep = 'nav-option';
      }
      renderMain();

      const sidebar = document.getElementById('sidebar');
      if (sidebar && !sidebar.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
        toggleMobileSidebar();
      }
    }

    function selectClass(classNum) {
      selectSidebarClass(classNum);
    }

    function selectSubject(subjectId) {
      state.selectedSubject = subjectId;
      if (state.viewStep === 'home') {
        renderMain();
      } else {
        navigateTo(subjectId);
      }
    }

    function switchHero3D(subjectId) {
      state.selectedSubject = subjectId;
      renderMain();
    }

    function switchStudioSubject(subjectId) {
      state.selectedSubject = subjectId;
      markExplored(subjectId);
      renderMain();
    }

    function markExplored(subjectId) {
      if (!state.explored.includes(subjectId)) {
        state.explored.push(subjectId);
        saveStore('explored', state.explored);
      }
    }

    function toggleBookmark(subjectId = currentModalSubject) {
      const i = state.bookmarks.indexOf(subjectId);
      if (i >= 0) {
        state.bookmarks.splice(i, 1);
        showToast(`Removed ${subjectId} from bookmarks`);
      } else {
        state.bookmarks.push(subjectId);
        showToast(`Bookmarked ${subjectId}`);
      }
      saveStore('bookmarks', state.bookmarks);
      updateBookmarkBtn();
    }

    function updateBookmarkBtn() {
      const b = document.getElementById('modalBookmarkBtn');
      if (!b) return;
      const on = state.bookmarks.includes(currentModalSubject);
      b.innerHTML = on ? `<span>★</span><span>Bookmarked</span>` : `<span>☆</span><span>Bookmark</span>`;
      b.className = on
        ? 'px-3 py-1.5 rounded-xl border border-orange-300 bg-orange-50 text-[#FF5E1A] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors'
        : 'px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-orange-50 text-slate-600 hover:text-[#FF5E1A] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors';
    }

    /* Search */
    function handleSearch(val) {
      const box = document.getElementById('searchResults');
      if (!box) return;
      const q = (val || '').trim().toLowerCase();
      if (!q) { box.classList.add('hidden'); return; }
      const hits = [];
      SUBJECT_SUBITEMS.forEach(sub => {
        const curr = CURRICULUM[sub.id];
        if (sub.label.toLowerCase().includes(q) || curr.chapterTitle.toLowerCase().includes(q)) {
          hits.push({ subject: sub.id, title: curr.chapterTitle, sub: `${sub.label} • Chapter & 3D Lab`, tab: '3d', preset: null });
        }
        (SUBJECT_MODULES[sub.id] || []).forEach(m => {
          if (m.title.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q)) {
            hits.push({ subject: sub.id, title: m.title, sub: `${sub.label} • ${m.badge}`, tab: '3d', preset: m.preset });
          }
        });
      });
      if (hits.length === 0) {
        box.innerHTML = `<div class="p-3.5 text-xs font-medium text-slate-500">No experiments matched “${escHtml(val)}”. Try Cell, Water, Projectile, Cone, or India.</div>`;
      } else {
        box.innerHTML = hits.slice(0, 6).map(h => `
          <button onclick="document.getElementById('searchResults').classList.add('hidden'); openLabModal('${h.subject}', '${h.tab}', ${h.preset ? `'${h.preset}'` : 'null'});" class="w-full px-4 py-2.5 text-left hover:bg-orange-50/70 border-b border-slate-100 last:border-0 flex items-center justify-between cursor-pointer">
            <div>
              <div class="text-[13px] font-bold text-slate-800">${escHtml(h.title)}</div>
              <div class="text-[11px] font-medium text-slate-400">${escHtml(h.sub)}</div>
            </div>
            <span class="text-[#FF5E1A] text-xs font-bold">Open →</span>
          </button>
        `).join('');
      }
      box.classList.remove('hidden');
    }
    const onDocumentClick = e => {
      if (!e.target.closest('#searchInput') && !e.target.closest('#searchResults')) {
        const box = document.getElementById('searchResults');
        if (box) box.classList.add('hidden');
      }
    };
    document.addEventListener('click', onDocumentClick);

    /* Lab Modal (3D Model / Notes / Practical / Quiz) */
    function openLabModal(subject, tab = '3d', preset = null) {
      currentModalSubject = CURRICULUM[subject] ? subject : 'Biology';
      currentModalTab = tab;
      currentModalPreset = preset;
      state.selectedSubject = currentModalSubject;
      markExplored(currentModalSubject);

      const curr = CURRICULUM[currentModalSubject];
      const subObj = SUBJECT_SUBITEMS.find(s => s.id === currentModalSubject) || SUBJECT_SUBITEMS[0];
      document.getElementById('labModalIcon').innerHTML = getNavIcon(subObj.icon, false);
      document.getElementById('labModalTitle').textContent = curr.chapterTitle;
      document.getElementById('labModalSub').textContent = `Class ${state.selectedClass} • ${currentModalSubject} • ${curr.chapterMeta}`;
      updateBookmarkBtn();
      document.getElementById('labModal').classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      switchModalTab(tab);
    }

    function closeLabModal() {
      togglePresentMode(false);
      document.getElementById('labModal').classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      mountActive3DView();
    }

    function togglePresentMode(on) {
      document.body.classList.toggle('present-mode', on);
      try {
        if (on && document.documentElement.requestFullscreen) {
          const p = document.documentElement.requestFullscreen();
          if (p && p.catch) p.catch(() => {});
        } else if (!on && document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      } catch {}
      setTimeout(() => { if (window.VSL3D) window.VSL3D.resize(); }, 80);
    }
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && document.body.classList.contains('present-mode')) {
        document.body.classList.remove('present-mode');
        setTimeout(() => { if (window.VSL3D) window.VSL3D.resize(); }, 80);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);

    function switchModalTab(tab) {
      currentModalTab = tab;
      document.querySelectorAll('.modal-tab').forEach(b => {
        const on = b.dataset.mtab === tab;
        b.className = `modal-tab px-3.5 py-1.5 rounded-xl text-[12.5px] font-bold cursor-pointer transition-all ${on ? 'bg-[#FF5E1A] text-white shadow-orange-glow' : 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-[#0F5243]'}`;
      });
      const body = document.getElementById('labModalBody');
      const curr = CURRICULUM[currentModalSubject];
      const key = SUBJ_TO_KEY[currentModalSubject] || 'bio';

      if (tab === '3d') {
        body.innerHTML = `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full">
            <div class="lg:col-span-8">
              <div id="labModalStageWrap" class="stage-wrap stage-bg relative rounded-2xl border border-teal-200/80 h-[340px] sm:h-[440px] overflow-hidden">
                <div id="modalFallback" class="w-full h-full flex items-center justify-center">${getFolderFallbackSVG(key)}</div>
                <span class="pointer-events-none absolute left-3 bottom-3 px-2.5 py-1 rounded-full bg-white/90 text-[#0F5243] text-[11px] font-bold border border-teal-100 shadow-2xs">Drag to rotate · scroll or pinch to zoom</span>
              </div>
            </div>
            <div id="labModalSide" class="lg:col-span-4 flex flex-col justify-between gap-3">
              <div class="space-y-3">
                <div class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
                  <div id="modalInfoName" class="text-[15px] font-extrabold text-[#0F5243]">${escHtml(curr.chapterTitle)}</div>
                  <div id="modalInfoDesc" class="text-[12.5px] font-medium text-slate-600 mt-1 leading-relaxed">Loading interactive 3D model…</div>
                </div>
                <div class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-card">
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2">Parts &amp; Interactive Views</div>
                  <div id="modalParts" class="flex flex-wrap gap-1.5"></div>
                </div>
                <div class="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-card">
                  <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2">Switch 3D Subject</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${SUBJECT_SUBITEMS.map(sub => `
                      <button onclick="openLabModal('${sub.id}', '3d')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${currentModalSubject === sub.id ? 'bg-[#0F5243] text-white' : 'bg-slate-100 text-slate-600 hover:bg-teal-50'}">${sub.label}</button>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
        mountActive3DView();
        return;
      }

      if (tab === 'notes') {
        body.innerHTML = `
          <div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 max-w-4xl mx-auto space-y-3 shadow-card">
            ${curr.notes.map(b => {
              if (b[0] === 'h') return `<h4 class="text-[16px] font-extrabold text-[#0F5243] pt-2">${escHtml(b[1])}</h4>`;
              if (b[0] === 'p') return `<p class="text-[13.5px] font-medium text-slate-700 leading-relaxed">${escHtml(b[1])}</p>`;
              if (b[0] === 'key') return `<div class="rounded-xl bg-orange-50 border border-orange-200/80 p-3.5 text-[13px] font-bold text-[#7A3500]">💡 Key Point: ${escHtml(b[1])}</div>`;
              if (b[0] === 'ul') return `<ul class="list-disc pl-5 space-y-1.5 text-[13px] font-medium text-slate-700">${b[1].map(x => `<li>${escHtml(x)}</li>`).join('')}</ul>`;
              return '';
            }).join('')}
            <div class="pt-4 flex flex-wrap gap-2">
              <button onclick="switchModalTab('3d')" class="px-4 py-2 rounded-xl bg-[#0F5243] text-white text-xs font-bold cursor-pointer">View 3D Model</button>
              <button onclick="switchModalTab('practical')" class="px-4 py-2 rounded-xl bg-teal-50 text-[#0F5243] border border-teal-200 text-xs font-bold cursor-pointer">Open Practical</button>
              <button onclick="switchModalTab('quiz')" class="px-4 py-2 rounded-xl bg-[#FF5E1A] text-white text-xs font-bold shadow-orange-glow cursor-pointer">Take Chapter Quiz</button>
            </div>
          </div>
        `;
        return;
      }

      if (tab === 'practical') {
        const p = curr.practical;
        body.innerHTML = `
          <div class="max-w-4xl mx-auto space-y-4">
            <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
              <div class="text-xs font-bold uppercase tracking-wider text-[#FF5E1A] mb-1">Virtual Practical</div>
              <h4 class="text-lg font-extrabold text-[#0F5243]">${escHtml(p.title)}</h4>
              <p class="text-sm font-medium text-slate-600 mt-1"><b>Aim:</b> ${escHtml(p.aim)}</p>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Apparatus</div>
              <div class="flex flex-wrap gap-2">${p.apparatus.map(a => `<span class="px-3 py-1 rounded-full bg-teal-50 text-[#0F5243] border border-teal-100 text-xs font-bold">${escHtml(a)}</span>`).join('')}</div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Procedure Steps</div>
              <ol class="list-decimal pl-5 space-y-1.5 text-[13px] font-medium text-slate-700">${p.steps.map(x => `<li>${escHtml(x)}</li>`).join('')}</ol>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card space-y-3">
              <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Observation Table</div>
              <div class="overflow-x-auto">
                <table class="w-full text-xs border-collapse">
                  <thead>
                    <tr class="bg-slate-100 text-slate-700">${p.cols.map(c => `<th class="p-2.5 text-left font-bold border border-slate-200">${escHtml(c)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${p.rows.map(r => `<tr>${r.map((cell, ci) => ci === 0
                      ? `<td class="p-2.5 font-semibold text-slate-700 border border-slate-200">${escHtml(cell)}</td>`
                      : `<td class="p-1.5 border border-slate-200"><input type="text" class="obs-input w-full px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#FF5E1A]" placeholder="Enter observation" /></td>`
                    ).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="const el=document.getElementById('modalExpect'); el.classList.toggle('hidden');" class="px-4 py-2 rounded-xl bg-[#0F5243] text-white text-xs font-bold cursor-pointer">Show / Hide Expected Result</button>
                <button onclick="document.querySelectorAll('.obs-input').forEach(i=>i.value='')" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer">Clear Table</button>
              </div>
              <div id="modalExpect" class="hidden rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs font-semibold text-[#0F5243]">
                <b>Expected Result:</b> ${escHtml(p.expect)}
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (tab === 'quiz') {
        modalQuizIdx = 0; modalQuizScore = 0; modalQuizAnswered = false;
        renderModalQuizQuestion();
      }
    }

    function renderModalQuizQuestion() {
      const body = document.getElementById('labModalBody');
      const curr = CURRICULUM[currentModalSubject];
      const q = curr.test[modalQuizIdx];
      const L = 'ABCD';
      modalQuizAnswered = false;
      body.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 max-w-2xl mx-auto shadow-card space-y-4">
          <div class="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>${currentModalSubject} • Question ${modalQuizIdx + 1} of ${curr.test.length}</span>
            <span class="text-[#0F5243]">Score: ${modalQuizScore}</span>
          </div>
          <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full bg-[#FF5E1A] transition-all" style="width:${(modalQuizIdx / curr.test.length) * 100}%"></div>
          </div>
          <div class="text-[16px] font-extrabold text-slate-800">${escHtml(q.q)}</div>
          <div id="modalQuizOpts" class="space-y-2">
            ${q.o.map((opt, idx) => `
              <button data-k="${idx}" onclick="answerModalQuiz(${idx})" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#FF5E1A] text-left text-sm font-semibold text-slate-700 cursor-pointer transition-all">
                <span class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-xs flex items-center justify-center shrink-0">${L[idx]}</span>
                <span>${escHtml(opt)}</span>
              </button>
            `).join('')}
          </div>
          <div id="modalQuizFb" class="hidden p-3.5 rounded-xl text-xs font-semibold"></div>
          <div id="modalQuizNext" class="hidden flex justify-end">
            <button onclick="nextModalQuiz()" class="px-5 py-2 rounded-xl bg-[#0F5243] text-white text-xs font-bold cursor-pointer">${modalQuizIdx === curr.test.length - 1 ? 'See Result' : 'Next Question →'}</button>
          </div>
        </div>
      `;
    }

    function answerModalQuiz(k) {
      if (modalQuizAnswered) return;
      modalQuizAnswered = true;
      const q = CURRICULUM[currentModalSubject].test[modalQuizIdx];
      const ok = k === q.a;
      if (ok) modalQuizScore++;
      document.querySelectorAll('#modalQuizOpts button').forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.a) b.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-left text-sm font-bold text-[#0F5243]';
        else if (idx === k) b.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-50 border-2 border-rose-400 text-left text-sm font-semibold text-rose-700';
      });
      const fb = document.getElementById('modalQuizFb');
      fb.className = `p-3.5 rounded-xl text-xs font-semibold ${ok ? 'bg-emerald-50 text-[#0F5243] border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`;
      fb.textContent = (ok ? 'Correct! ' : 'Not quite. ') + q.e;
      fb.classList.remove('hidden');
      document.getElementById('modalQuizNext').classList.remove('hidden');
    }

    function nextModalQuiz() {
      const curr = CURRICULUM[currentModalSubject];
      modalQuizIdx++;
      if (modalQuizIdx < curr.test.length) {
        renderModalQuizQuestion();
      } else {
        state.quizScores[currentModalSubject] = Math.max(state.quizScores[currentModalSubject] || 0, modalQuizScore);
        saveStore('quizScores', state.quizScores);
        document.getElementById('labModalBody').innerHTML = `
          <div class="bg-white rounded-2xl border border-slate-200/80 p-8 max-w-lg mx-auto text-center shadow-card space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-[#FF5E1A]">Quiz Complete</div>
            <div class="text-4xl font-extrabold text-[#0F5243]">${modalQuizScore} / ${curr.test.length}</div>
            <p class="text-sm font-medium text-slate-600">${modalQuizScore === curr.test.length ? 'Perfect score! Every answer is correct.' : 'Great effort! Review the 3D model and notes to score even higher.'}</p>
            <div class="flex justify-center gap-2 pt-2">
              <button onclick="switchModalTab('quiz')" class="px-4 py-2 rounded-xl bg-[#0F5243] text-white text-xs font-bold cursor-pointer">Try Again</button>
              <button onclick="switchModalTab('3d')" class="px-4 py-2 rounded-xl bg-[#FF5E1A] text-white text-xs font-bold cursor-pointer">Back to 3D Lab</button>
            </div>
          </div>
        `;
      }
    }

    /* Standalone Quizzes Page */
    function selectPageQuiz(subj) {
      pageQuizSubject = subj; pageQuizIdx = 0; pageQuizScore = 0; renderMain();
    }
    function answerPageQuiz(k) {
      const q = CURRICULUM[pageQuizSubject].test[pageQuizIdx];
      const ok = k === q.a;
      if (ok) pageQuizScore++;
      document.querySelectorAll('#pageQuizOpts button').forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.a) b.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-left text-sm font-bold text-[#0F5243]';
        else if (idx === k) b.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-50 border-2 border-rose-400 text-left text-sm font-semibold text-rose-700';
      });
      const fb = document.getElementById('pageQuizFeedback');
      fb.className = `mt-3 p-3 rounded-xl text-xs font-semibold ${ok ? 'bg-emerald-50 text-[#0F5243] border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`;
      fb.textContent = (ok ? 'Correct! ' : 'Not quite. ') + q.e;
      fb.classList.remove('hidden');
      document.getElementById('pageQuizNextWrap').classList.remove('hidden');
    }
    function nextPageQuiz() {
      const curr = CURRICULUM[pageQuizSubject];
      pageQuizIdx++;
      if (pageQuizIdx < curr.test.length) {
        renderMain();
      } else {
        state.quizScores[pageQuizSubject] = Math.max(state.quizScores[pageQuizSubject] || 0, pageQuizScore);
        saveStore('quizScores', state.quizScores);
        showToast(`Scored ${pageQuizScore}/${curr.test.length} in ${pageQuizSubject}`);
        pageQuizIdx = 0; pageQuizScore = 0; renderMain();
      }
    }

    /* AI Tutor quick helper */
    function askTutor(question) {
      const q = (question || '').trim();
      if (!q) return;
      state.tutorHistory.push({ role: 'user', text: q });
      const l = q.toLowerCase();
      let ans = 'Try opening any 3D Lab card to inspect its interactive model, notes, virtual practical, and MCQs!';
      if (l.includes('mitochondria') || l.includes('powerhouse')) ans = 'Mitochondria are the powerhouse of the cell. They release energy (ATP) from food. Open Biology → Animal Cell 3D Lab and tap "Mitochondria" to highlight them!';
      else if (l.includes('cell') || l.includes('nucleus') || l.includes('hooke')) ans = 'Robert Hooke discovered cells in cork in 1665. The Nucleus holds DNA and directs all cell activities. Plant cells add a cell wall, plastids, and a large vacuole.';
      else if (l.includes('water') || l.includes('h2o') || l.includes('bond angle')) ans = 'Water (H₂O) has a bent shape with a bond angle of 104.5° and molecular mass 18 u. Methane (CH₄) is tetrahedral (109.5°) and CO₂ is linear (180°).';
      else if (l.includes('projectile') || l.includes('angle') || l.includes('range')) ans = 'Ignoring air resistance, 45° gives the longest horizontal range. Complementary angles like 30° and 60° land at the exact same spot!';
      else if (l.includes('cone') || l.includes('cylinder') || l.includes('volume')) ans = 'A cone has ⅓ the volume of a cylinder with the same base and height: V = ⅓πr²h. Sphere volume is 4⁄3πr³ and Cube surface area is 6a².';
      else if (l.includes('tropic') || l.includes('cancer') || l.includes('india') || l.includes('ist')) ans = 'The Tropic of Cancer (23°30′N) passes through 8 Indian states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram. IST is based on 82°30′E (GMT + 5:30).';
      else if (l.includes('mole') || l.includes('avogadro')) ans = 'One mole contains 6.022 × 10²³ particles (Avogadro number). The mass of 1 mole in grams equals the molecular mass (e.g., 1 mole of water = 18 g).';
      state.tutorHistory.push({ role: 'ai', text: ans });
      renderMain();
    }
    function submitTutorForm(e) {
      e.preventDefault();
      const inp = document.getElementById('tutorInput');
      if (inp && inp.value.trim()) askTutor(inp.value);
    }

    /* School Modal & Settings */
    function openSchoolDemoModal() {
      const inp = document.getElementById('demoSchoolName');
      if (inp) inp.value = state.schoolName;
      const bd = document.getElementById('demoSchoolBoard');
      if (bd) bd.value = state.schoolBoard || 'AP SCERT';
      document.getElementById('demoConfirmMsg').classList.add('hidden');
      document.getElementById('schoolModal').classList.remove('hidden');
    }
    function openPlanDemo(planKey) {
      openSchoolDemoModal();
      const sel = document.getElementById('demoPlan');
      if (sel) sel.value = planKey;
    }
    function closeSchoolDemoModal() {
      document.getElementById('schoolModal').classList.add('hidden');
    }
    function submitSchoolDemo(e) {
      e.preventDefault();
      const name = document.getElementById('demoSchoolName').value.trim();
      const bd = document.getElementById('demoSchoolBoard');
      const pl = document.getElementById('demoPlan');
      const planNames = { pilot: 'Free 1-Month Pilot', basic: 'Basic Plan', standard: 'Standard Plan', premium: 'Premium Plan' };
      if (name) {
        state.schoolName = name;
        saveStore('schoolName', name);
      }
      if (bd && bd.value) {
        state.schoolBoard = bd.value;
        saveStore('schoolBoard', bd.value);
      }
      if (pl && planNames[pl.value]) {
        state.schoolPlan = planNames[pl.value];
        saveStore('schoolPlan', state.schoolPlan);
      }
      renderMain();
      const msg = document.getElementById('demoConfirmMsg');
      msg.textContent = `Saved "${name}" on this portal! Your ${state.schoolPlan} demo request is ready (connect a backend email/CRM to receive live leads).`;
      msg.classList.remove('hidden');
      showToast(`Portal branded for ${name}`);
    }

    /* Live School Name & Logo Setup (Bottom Section) */
    function livePreviewSchoolBranding() {
      const nameVal = (document.getElementById('bottomSchoolName')?.value || '').trim();
      const codeVal = (document.getElementById('bottomSchoolCode')?.value || '').trim();
      const boardVal = document.getElementById('bottomSchoolBoard')?.value || 'AP SCERT';
      const display = nameVal || 'Sri Vidya High School';
      const urlEl = document.getElementById('previewSchoolUrl');
      const nameEl = document.getElementById('previewSchoolNameText');
      const metaEl = document.getElementById('previewSchoolMeta');
      const logoBox = document.getElementById('previewSchoolLogoBox');
      if (urlEl) urlEl.textContent = `${getSchoolSlug(nameVal, codeVal)}.vibhismartlab.com`;
      if (nameEl) nameEl.textContent = display;
      if (metaEl) metaEl.textContent = `Class ${state.selectedClass} · ${state.selectedSubject} Lab · ${boardVal}`;
      if (logoBox && !state.schoolLogo) {
        logoBox.innerHTML = `<span class="text-lg font-extrabold text-white">${escHtml(getSchoolInitials(display))}</span>`;
      }
    }

    function handleSchoolLogoUpload(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (file.size > 1.5 * 1024 * 1024) {
        showToast('Please choose a logo smaller than 1.5 MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.schoolLogo = reader.result;
        saveStore('schoolLogo', state.schoolLogo);
        renderMain();
        showToast('School logo uploaded & applied across the UI!');
      };
      reader.readAsDataURL(file);
    }

    function removeSchoolLogo() {
      state.schoolLogo = '';
      saveStore('schoolLogo', '');
      renderMain();
      showToast('Removed school logo');
    }

    function applyBottomSchoolSetup() {
      const nameVal = (document.getElementById('bottomSchoolName')?.value || '').trim();
      const codeVal = (document.getElementById('bottomSchoolCode')?.value || '').trim();
      const boardVal = document.getElementById('bottomSchoolBoard')?.value || 'AP SCERT';
      state.schoolName = nameVal;
      state.schoolCode = codeVal || getSchoolSlug(nameVal, '');
      state.schoolBoard = boardVal;
      saveStore('schoolName', state.schoolName);
      saveStore('schoolCode', state.schoolCode);
      saveStore('schoolBoard', state.schoolBoard);
      renderMain();
      showToast(nameVal ? `Updated website for ${nameVal}!` : 'School branding updated');
    }

    function copyShareableSchoolLink() {
      applyBottomSchoolSetup();
      const params = new URLSearchParams();
      if (state.schoolName) params.set('school', state.schoolName);
      if (state.schoolCode) params.set('code', state.schoolCode);
      if (state.schoolBoard) params.set('board', state.schoolBoard);
      const base = location.origin + location.pathname;
      const shareUrl = `${base}?${params.toString()}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => showToast('Personalized school link copied!')).catch(() => showToast(shareUrl));
      } else {
        showToast('Share URL ready in address bar');
        try { history.replaceState(null, '', shareUrl); } catch {}
      }
    }

    function resetBottomSchoolSetup() {
      state.schoolName = '';
      state.schoolLogo = '';
      state.schoolCode = '';
      state.schoolBoard = 'AP SCERT';
      state.schoolPlan = 'Standard Plan';
      saveStore('schoolName', '');
      saveStore('schoolLogo', '');
      saveStore('schoolCode', '');
      saveStore('schoolBoard', 'AP SCERT');
      saveStore('schoolPlan', 'Standard Plan');
      renderMain();
      showToast('Reset to default VibhillionAI branding');
    }

    function syncFromQueryParams() {
      try {
        const sp = new URLSearchParams(window.location.search);
        const s = sp.get('school'), c = sp.get('code'), b = sp.get('board');
        if (s) { state.schoolName = s; saveStore('schoolName', s); }
        if (c) { state.schoolCode = c; saveStore('schoolCode', c); }
        if (b) { state.schoolBoard = b; saveStore('schoolBoard', b); }
      } catch {}
    }

    function saveSchoolName() {
      const v = (document.getElementById('settingsSchoolInput').value || '').trim();
      state.schoolName = v;
      saveStore('schoolName', v);
      renderMain();
      showToast(v ? `Saved school name: ${v}` : 'Cleared school name');
    }
    function clearSchoolName() {
      resetBottomSchoolSetup();
    }

    function openNotifications() {
      showToast('2 Updates: 5 interactive 3D models ready + Geography Globe added');
    }

    function applyPageConfig(cfg) {
      Object.assign(state, cfg);
      renderMain();
    }
    function syncFromHash() {
      const currentHash = window.location.hash;
      if (!currentHash) return;
      if (currentHash === '#demo' || currentHash === '#portal') {
        openPortalDemo('Home');
        return;
      }
      const matched = DIRECT_PAGE_LINKS.find(item => item.hash === currentHash);
      if (matched) {
        state.appView = 'portal';
        const pf = document.getElementById('portfolioView');
        const pr = document.getElementById('captureRoot');
        if (pf) pf.classList.add('hidden');
        if (pr) pr.classList.remove('hidden');
        applyPageConfig(matched.config);
      }
    }

    function toggleMode() {
      state.studentMode = !state.studentMode;
      const label = document.getElementById('modeLabel');
      const btn = document.getElementById('modeToggleBtn');
      if (state.studentMode) {
        if (label) label.textContent = 'Student Mode';
        if (btn) btn.className = 'hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50/90 border border-orange-200/90 text-[#FF5E1A] hover:bg-orange-100/80 text-[13px] font-semibold transition-all cursor-pointer';
      } else {
        if (label) label.textContent = 'Teacher Mode';
        if (btn) btn.className = 'hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0F5243] hover:bg-emerald-100 text-[13px] font-semibold transition-all cursor-pointer';
      }
      updateHeaderBranding();
      showToast(label ? label.textContent : 'Mode Switched');
    }

    function toggleMobileSidebar() {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('mobileOverlay');
      if (sidebar) sidebar.classList.toggle('-translate-x-full');
      if (overlay) overlay.classList.toggle('hidden');
    }

    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('toast');
      const text = document.getElementById('toastText');
      if (!toast || !text) return;
      text.textContent = message;
      toast.classList.remove('translate-y-20', 'opacity-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 2500);
    }

    /* Decide which single container currently gets the live Three.js WebGL renderer */
    function mountActive3DView() {
      if (state.appView === 'portfolio') {
        const pfWrap = document.getElementById('pfStageWrap');
        if (pfWrap) {
          const key = state.pfSubject || 'bio';
          if (key === 'bio' && typeof window.mountPfHeartGlb === 'function') {
            window.mountPfHeartGlb();
            return;
          }
          if (typeof window.hidePfHeartGlb === 'function') {
            window.hidePfHeartGlb();
          }
          if (!window.VSL3D) return;
          window.VSL3D.mount({
            stage: pfWrap,
            fallback: document.getElementById('pfFallback'),
            infoName: document.getElementById('pfInfoName'),
            infoDesc: document.getElementById('pfInfoDesc'),
            partsBar: document.getElementById('pfParts'),
            key,
            preset: state.pfSubject === 'phys' ? '45' : null,
            compact: false
          });
        }
        return;
      }
      if (typeof window.hidePfHeartGlb === 'function') {
        window.hidePfHeartGlb();
      }
      if (!window.VSL3D) return;
      const modalOpen = !document.getElementById('labModal').classList.contains('hidden');
      if (modalOpen && currentModalTab === '3d') {
        const wrap = document.getElementById('labModalStageWrap');
        const key = SUBJ_TO_KEY[currentModalSubject] || 'bio';
        window.VSL3D.mount({
          stage: wrap,
          fallback: document.getElementById('modalFallback'),
          infoName: document.getElementById('modalInfoName'),
          infoDesc: document.getElementById('modalInfoDesc'),
          partsBar: document.getElementById('modalParts'),
          key,
          preset: currentModalPreset,
          compact: false
        });
        return;
      }
      if (state.viewStep === 'nav-option' && state.activeNav === '3D Lab') {
        const wrap = document.getElementById('studioStageWrap');
        const key = SUBJ_TO_KEY[state.selectedSubject] || 'bio';
        window.VSL3D.mount({
          stage: wrap,
          fallback: document.getElementById('studioFallback'),
          infoName: document.getElementById('studioInfoName'),
          infoDesc: document.getElementById('studioInfoDesc'),
          partsBar: document.getElementById('studioParts'),
          key,
          preset: null,
          compact: false
        });
        return;
      }
      if (state.viewStep === 'home') {
        const wrap = document.getElementById('heroStageWrap');
        const key = SUBJ_TO_KEY[state.selectedSubject] || 'phys';
        window.VSL3D.mount({
          stage: wrap,
          fallback: document.getElementById('heroFallback'),
          infoName: null,
          infoDesc: null,
          partsBar: null,
          key,
          preset: key === 'phys' ? '45' : null,
          compact: true
        });
      }
    }

    /* Expose globals for inline handlers */
    Object.assign(window, {
      toggleMobileSidebar, toggleClassMenu, selectSidebarClass, openSubjectsList,
      toggleSubjectsMenu, navigateTo, selectClass, selectSubject, switchHero3D,
      switchStudioSubject, handleSearch, openLabModal, closeLabModal, switchModalTab,
      togglePresentMode, toggleBookmark, answerModalQuiz, nextModalQuiz,
      selectPageQuiz, answerPageQuiz, nextPageQuiz, askTutor, submitTutorForm,
      openSchoolDemoModal, openPlanDemo, closeSchoolDemoModal, submitSchoolDemo,
      livePreviewSchoolBranding, handleSchoolLogoUpload, removeSchoolLogo,
      applyBottomSchoolSetup, copyShareableSchoolLink, resetBottomSchoolSetup,
      saveSchoolName, clearSchoolName, openNotifications, toggleMode, showToast,
      togglePfMenu, openPortalDemo, openPortfolioView, switchPf3D, tryPfSubject,
      hydrateSnapshotSlots, mountActive3DView, renderMain, SNAPSHOTS
    });

    if (!window.__vslHashBound) {
      window.addEventListener('hashchange', syncFromHash);
      window.__vslHashBound = true;
    }
    window.__vslCleanup = () => {
      window.removeEventListener('hashchange', syncFromHash);
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.__vslHashBound = false;
      clearTimeout(toastTimer);
    };
    syncFromQueryParams();
    hydratePortfolioArt();
    updatePortfolioBranding();
    syncFromHash();
    if (state.appView === 'portal') {
      renderMain();
    } else {
      mountActive3DView();
    }
}
