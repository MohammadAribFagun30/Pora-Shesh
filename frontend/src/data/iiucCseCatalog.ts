import type { ChapterItem, SubjectItem } from "./mockWorkspace";

export const SEMESTER_BATCH_MAP: Record<string, string> = {
  "1st Semester": "CSE-62",
  "2nd Semester": "CSE-61",
  "3rd Semester": "CSE-60",
  "4th Semester": "CSE-59",
  "5th Semester": "CSE-58",
  "6th Semester": "CSE-57",
  "7th Semester": "CSE-56",
  "8th Semester": "CSE-55",
};

type TopicTuple = [string, number, boolean?];
type ChapterTuple = [string, TopicTuple[]];

const ACCENTS = {
  cse: "#2f54eb",
  lab: "#0f766e",
  math: "#6d28d9",
  eee: "#b45309",
  ged: "#475569",
};

function makeChapters(courseId: string, defs: ChapterTuple[]): ChapterItem[] {
  return defs.map(([title, topics], cIdx) => ({
    id: `${courseId}-c${cIdx + 1}`,
    number: cIdx + 1,
    title,
    topics: topics.map(([topicTitle, estimatedMinutes, completed], tIdx) => ({
      id: `${courseId}-c${cIdx + 1}-t${tIdx + 1}`,
      title: topicTitle,
      estimatedMinutes,
      completed: Boolean(completed),
    })),
  }));
}

function makeCourse(params: {
  semester: string;
  code: string;
  name: string;
  shortName: string;
  credits: number;
  contactHours: number;
  courseType?: "Theory" | "Lab" | "Project";
  accentHex?: string;
  instructor?: string;
  chapters: ChapterTuple[];
}): SubjectItem {
  const semNum = params.semester.charAt(0);
  const id = `s${semNum}-${params.code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const isLab =
    params.courseType === "Lab" ||
    params.name.toLowerCase().includes("lab");
  const courseType: "Theory" | "Lab" | "Project" =
    params.courseType ?? (isLab ? "Lab" : "Theory");

  const accentHex =
    params.accentHex ??
    (courseType === "Lab"
      ? ACCENTS.lab
      : params.code.startsWith("CSE")
      ? ACCENTS.cse
      : params.code.startsWith("MATH") || params.code.startsWith("STAT")
      ? ACCENTS.math
      : params.code.startsWith("EEE") || params.code.startsWith("PHY") || params.code.startsWith("CHEM")
      ? ACCENTS.eee
      : ACCENTS.ged);

  return {
    id,
    semester: params.semester,
    batch: SEMESTER_BATCH_MAP[params.semester] || "",
    code: params.code,
    name: params.name,
    shortName: params.shortName,
    credits: params.credits,
    contactHours: params.contactHours,
    courseType,
    instructor: params.instructor || "Dept. of CSE Faculty",
    accentHex,
    chapters: makeChapters(id, params.chapters),
  };
}

export const IIUC_CSE_SUBJECTS: SubjectItem[] = [
  // ===================== First Semester · CSE-62 =====================
  makeCourse({
    semester: "1st Semester",
    code: "CSE-1121",
    name: "Computer Programming I",
    shortName: "Prog I",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["C Basics & Control Flow", [["Data types, operators, and I/O", 35, true], ["Conditionals (if-else, switch) and loops", 40, true], ["Functions and recursion", 45]]],
      ["Arrays, Strings & Pointers", [["1D and 2D arrays", 40], ["String manipulation functions", 35], ["Pointers and dynamic memory", 55]]],
      ["Structures & File Handling", [["Structures, unions, and typedef", 40], ["File read/write operations", 45]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "CSE-1122",
    name: "Computer Programming I Lab",
    shortName: "Prog I Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["Lab Exercises & Problem Sets", [["Basic I/O, branching & loop drills", 60, true], ["Array, matrix & string lab tasks", 60], ["Pointer, struct & file I/O lab test", 60]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "EEE-1121",
    name: "Basic Electrical Engineering",
    shortName: "Basic EEE",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["DC Circuits & Theorems", [["Ohm's law, KVL, and KCL", 40], ["Nodal and mesh analysis", 50], ["Thevenin, Norton & superposition", 55]]],
      ["AC Circuits & Power", [["Phasors, impedance, and resonance", 45], ["Active, reactive & apparent power", 40]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "EEE-1122",
    name: "Basic Electrical Engineering Lab",
    shortName: "EEE Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["Circuit Experiments", [["Verification of KVL and KCL", 45], ["Thevenin & maximum power transfer lab", 50], ["RLC series resonance & lab viva", 50]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "MATH-1107",
    name: "Mathematics I (Differential and Integral Calculus)",
    shortName: "Math I",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Differential Calculus", [["Limits, continuity & differentiability", 45], ["Successive differentiation & Leibnitz rule", 50], ["Taylor, Maclaurin & maxima-minima", 45]]],
      ["Integral Calculus", [["Integration by parts & partial fractions", 45], ["Definite integrals, area & volume", 45], ["Gamma & Beta functions", 40]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "PHY-1101",
    name: "Physics I (Mechanics, Waves, Heat and Thermodynamics)",
    shortName: "Physics I",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Mechanics & Waves", [["Work-energy, rotation & moment of inertia", 45], ["SHM, damped & forced oscillations", 45]]],
      ["Heat & Thermodynamics", [["Kinetic theory of gases", 40], ["Laws of thermodynamics & entropy", 45]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "GEEL-1106",
    name: "Advanced English",
    shortName: "Adv English",
    credits: 2,
    contactHours: 3,
    chapters: [
      ["Reading & Academic Writing", [["Sentence structure & paragraph cohesion", 35], ["Technical comprehension & summary", 35], ["Presentation & speaking fluency", 35]]],
    ],
  }),
  makeCourse({
    semester: "1st Semester",
    code: "GEEM-1101",
    name: "Text of Ethics and Morality",
    shortName: "Ethics",
    credits: 1,
    contactHours: 2,
    chapters: [
      ["Moral Foundations", [["Core principles of ethics and morality", 30], ["Personal & social responsibility", 30]]],
    ],
  }),

  // ===================== Second Semester · CSE-61 =====================
  makeCourse({
    semester: "2nd Semester",
    code: "CSE-1221",
    name: "Computer Programming 2",
    shortName: "Prog 2",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Object-Oriented Fundamentals", [["Classes, objects & constructors", 40, true], ["Encapsulation & inheritance", 45], ["Polymorphism & operator overloading", 50]]],
      ["Templates, STL & Exceptions", [["Exception handling mechanisms", 35], ["Templates & standard library containers", 50], ["File streams & OOP design", 40]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "CSE-1222",
    name: "Computer Programming 2 Lab",
    shortName: "Prog 2 Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["OOP Implementation Labs", [["Classes, constructors & friend functions", 50], ["Inheritance & virtual functions lab", 55], ["STL & mini project submission", 60]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "CSE-1223",
    name: "Discrete Mathematics",
    shortName: "Discrete Math",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Logic & Proof Techniques", [["Propositional & predicate logic", 40, true], ["Rules of inference & quantifiers", 45], ["Mathematical induction & strong induction", 50]]],
      ["Sets, Relations & Graphs", [["Relations, equivalence & posets", 45], ["Counting, pigeonhole & recurrences", 45], ["Graph theory, trees & planar graphs", 50]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "EEE-1221",
    name: "Electronics",
    shortName: "Electronics",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Diodes & Rectifiers", [["PN junction diode characteristics", 40], ["Rectifiers, clippers, clampers & Zener", 45]]],
      ["Transistors & Op-Amps", [["BJT biasing & CE amplifier", 50], ["MOSFET fundamentals", 45], ["Operational amplifier circuits", 45]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "EEE-1222",
    name: "Electronics Lab",
    shortName: "Electronics Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["Analog Circuits Labs", [["Diode I-V curve & bridge rectifier", 45], ["BJT characteristics & amplifier", 50], ["Op-amp inverting/non-inverting lab", 50]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "MATH-1207",
    name: "Mathematics II (Geometry and Differential Equations)",
    shortName: "Math II",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Coordinate Geometry", [["2D transformation & general conics", 45], ["3D lines, planes & spheres", 45]]],
      ["Ordinary Differential Equations", [["First-order ODEs (exact, linear, Bernoulli)", 50], ["Higher-order linear ODEs & undetermined coeff.", 55]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "PHY-1201",
    name: "Physics II (Electromagnetism, Optics and Modern Physics)",
    shortName: "Physics II",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Electromagnetism", [["Gauss's law, electric potential & capacitance", 45], ["Biot-Savart, Ampere & Faraday laws", 50]]],
      ["Optics & Modern Physics", [["Interference, diffraction & polarization", 45], ["Photoelectric effect & Compton scattering", 40]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "PHY-1204",
    name: "Physics II Lab (Electromagnetism, Optics and Modern Physics)",
    shortName: "Physics II Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["Optics & EM Experiments", [["Newton's rings & diffraction grating", 50], ["Optical rotation & focal length lab", 45], ["Bridge & inductance measurement", 45]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "CSE-1230",
    name: "Competitive Programming 1",
    shortName: "CP 1",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Problem Solving Practice", [["Time complexity & fast I/O", 35], ["Two pointers, prefix sum & binary search", 45], ["Basic number theory & contest drills", 50]]],
    ],
  }),
  makeCourse({
    semester: "2nd Semester",
    code: "GEED-1201",
    name: "Basic Principles of Islam ('Aqidah+'Ibadah)",
    shortName: "BPI",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["'Aqidah & 'Ibadah", [["Articles of faith (Tawhid, Risalah, Akhirah)", 35], ["Pillars of Islam & significance of 'Ibadah", 35]]],
    ],
  }),

  // ===================== Third Semester · CSE-60 =====================
  makeCourse({
    semester: "3rd Semester",
    code: "CSE-2321",
    name: "Data Structures",
    shortName: "Data Structures",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Linear Structures & Complexity", [["Asymptotic notation (Big-O, Ω, Θ)", 35, true], ["Linked lists (singly, doubly, circular)", 45, true], ["Stacks, queues & infix-to-postfix", 45]]],
      ["Trees, Heaps & Hashing", [["Binary search trees (BST) & traversals", 50], ["AVL trees, rotations & binary heaps", 55], ["Hash tables & collision resolution", 45]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "CSE-2322",
    name: "Data Structures Lab",
    shortName: "DS Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["DS Implementation Labs", [["Linked list, stack & queue coding", 50], ["Sorting, searching & BST implementation", 55], ["Heap, graph BFS/DFS & hashing lab", 55]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "CSE-2323",
    name: "Digital Logic Design",
    shortName: "DLD",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Boolean Algebra & Minimization", [["Number systems & signed arithmetic", 35, true], ["SOP/POS canonical forms", 35], ["K-map simplification & don't cares", 50]]],
      ["Combinational & Sequential Logic", [["Adders, mux, demux, decoders & encoders", 45], ["Flip-flops (SR, JK, D, T) & excitation tables", 50], ["Counters, shift registers & state diagrams", 55]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "CSE-2324",
    name: "Digital Logic Design Lab",
    shortName: "DLD Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["Hardware & Breadboard Labs", [["Basic logic gates & De Morgan verification", 45], ["Half/full adder & multiplexer wiring", 50], ["JK flip-flop & synchronous counter circuit", 55]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "MATH-2307",
    name: "Mathematics III",
    shortName: "Math III",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Linear Algebra & Matrices", [["Matrix rank, inverse & linear systems", 45], ["Eigenvalues, eigenvectors & Cayley-Hamilton", 50]]],
      ["Vector Calculus & Laplace", [["Gradient, divergence, curl & Stokes theorem", 50], ["Laplace & inverse Laplace transforms", 50]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "STAT-2311",
    name: "Probability and Statistics",
    shortName: "Prob & Stat",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Descriptive & Probability", [["Mean, variance, skewness & correlation", 35], ["Conditional probability & Bayes' theorem", 45]]],
      ["Distributions & Inference", [["Binomial, Poisson & normal distributions", 45], ["Hypothesis testing (t, z, chi-square)", 45]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "CHEM-2301",
    name: "Chemistry",
    shortName: "Chemistry",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Atomic Structure & Bonding", [["Quantum numbers & chemical bonding", 40], ["Electrochemistry & corrosion", 45]]],
      ["Organic & Industrial Chemistry", [["Polymers, semiconductors & materials", 40], ["Environmental chemistry basics", 35]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "CSE-2340",
    name: "Software Development 1",
    shortName: "SD 1",
    credits: 2,
    contactHours: 4,
    courseType: "Project",
    chapters: [
      ["Semester Project Milestones", [["Proposal, requirements & Git workflow", 45], ["Core feature build & UI integration", 60], ["Testing, documentation & defense", 45]]],
    ],
  }),
  makeCourse({
    semester: "3rd Semester",
    code: "GEED-2302",
    name: "Sciences of Quran and Hadith",
    shortName: "SQH",
    credits: 1,
    contactHours: 2,
    chapters: [
      ["Core Modules", [["Revelation, compilation & tafsir basics", 35], ["Hadith classification & authenticity", 35]]],
    ],
  }),

  // ===================== Fourth Semester · CSE-59 =====================
  makeCourse({
    semester: "4th Semester",
    code: "CSE-2421",
    name: "Computer Algorithms",
    shortName: "Algorithms",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Algorithm Analysis & Divide-and-Conquer", [["Recurrence relations & Master theorem", 45, true], ["Merge sort, quick sort & selection", 40, true], ["Strassen's matrix multiplication", 40]]],
      ["Greedy & Dynamic Programming", [["Fractional knapsack, Huffman & MST (Prim/Kruskal)", 50], ["0/1 knapsack, LCS & matrix chain multiplication", 60], ["Shortest paths (Dijkstra, Bellman-Ford, Floyd)", 55]]],
      ["Backtracking & Complexity Classes", [["N-Queens, graph coloring & branch-and-bound", 45], ["P, NP, NP-hard & NP-complete reductions", 50]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "CSE-2422",
    name: "Computer Algorithms Lab",
    shortName: "Algo Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Coding & Implementation", [["Divide-and-conquer & greedy problems", 50, true], ["DP problem sets (LCS, knapsack, MCM)", 55], ["Graph shortest path & MST implementation", 55]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "CSE-2423",
    name: "Database Management Systems",
    shortName: "DBMS",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Introduction & Relational Model", [["Database concepts & file-system drawbacks", 35, true], ["Three-schema architecture & data independence", 40, true], ["ER modeling & relational algebra", 50]]],
      ["Database Design & Normalization", [["Functional dependency & Armstrong axioms", 50], ["Attribute closure & canonical cover", 45], ["1NF, 2NF, 3NF & BCNF decomposition", 60]]],
      ["Transactions, Indexing & Concurrency", [["ACID properties & serializability", 45], ["Two-phase locking (2PL) & recovery", 50], ["B+ tree indexing & query optimization", 45]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "CSE-2424",
    name: "Database Management Systems Lab",
    shortName: "DBMS Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["SQL & Mini Database Project", [["DDL, DML & complex JOIN queries", 50, true], ["Subqueries, views, triggers & procedures", 55], ["Schema normalization & project demo", 55]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "CSE-2427",
    name: "Theory of Computation",
    shortName: "TOC",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Finite Automata & Regular Languages", [["DFA & NFA formal definitions", 45, true], ["Subset construction & regex equivalence", 50], ["Pumping lemma for regular languages", 55]]],
      ["Context-Free Languages", [["Context-free grammars & ambiguity", 45], ["Chomsky Normal Form (CNF)", 45], ["Pushdown Automata (PDA)", 60]]],
      ["Turing Machines & Decidability", [["Standard Turing machine design", 55], ["Decidability & the halting problem", 45]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "MATH-2407",
    name: "Mathematics IV (Complex Variable, Fourier Analysis and Z-transform)",
    shortName: "Math IV",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Complex Variables", [["Analytic functions & Cauchy-Riemann equations", 45], ["Cauchy's integral theorem & residue theorem", 55]]],
      ["Fourier Analysis & Z-Transform", [["Fourier series & Fourier transform pairs", 50], ["Z-transform & inverse Z-transform", 50]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "ME-2412",
    name: "Engineering Drawing Lab",
    shortName: "Eng Drawing",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["CAD & Orthographic Projection", [["Lettering, scales & geometric constructions", 40], ["Orthographic & isometric views", 50], ["Sectional views & AutoCAD drawing", 50]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "CSE-2430",
    name: "Competitive Programming 2",
    shortName: "CP 2",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Intermediate Contest Topics", [["Graph traversal, DSU & topological sort", 45], ["Segment tree & Fenwick tree (BIT)", 55], ["DP optimization & contest simulation", 50]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "ACC-2401",
    name: "Financial and Managerial Accounting",
    shortName: "Accounting",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Financial Accounting", [["Accounting equation, journal & ledger", 40], ["Trial balance & financial statements", 45]]],
      ["Managerial Accounting", [["Cost-volume-profit & break-even analysis", 40], ["Budgeting & variance basics", 35]]],
    ],
  }),
  makeCourse({
    semester: "4th Semester",
    code: "GEBL-2401",
    name: "Functional Bengali Language",
    shortName: "Bengali",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Grammar & Composition", [["Spelling rules & standard pronunciation", 30], ["Formal letter, report & essay writing", 35]]],
    ],
  }),

  // ===================== Fifth Semester · CSE-58 =====================
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3521",
    name: "Computer Architecture",
    shortName: "Comp Arch",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["ISA & Performance", [["CPU performance equation & Amdahl's law", 40], ["RISC vs CISC & MIPS addressing", 45]]],
      ["Pipelining & Memory Hierarchy", [["Pipelined datapath & hazard forwarding", 55], ["Cache mapping, hit rate & virtual memory", 55]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3523",
    name: "Microprocessors, Microcontrollers and Embedded Systems",
    shortName: "Microproc",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["8086 Architecture & Assembly", [["Internal registers & memory segmentation", 45], ["Addressing modes & instruction set", 45], ["Interrupts & procedure calls", 45]]],
      ["Interfacing & Embedded Systems", [["8255 PPI, timers & ADC/DAC interfacing", 50], ["Microcontroller GPIO, PWM & UART", 45]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3524",
    name: "Microprocessors, Microcontrollers and Embedded Systems Lab",
    shortName: "Microproc Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Assembly & Embedded Labs", [["8086 arithmetic & string programs", 50], ["Arduino/MCU sensor & PWM interfacing", 55]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3527",
    name: "Compiler",
    shortName: "Compiler",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Lexical & Syntax Analysis", [["Compiler phases & finite-state lexers", 40], ["FIRST, FOLLOW & LL(1) parsing tables", 55], ["LR(0), SLR & LALR bottom-up parsers", 60]]],
      ["Semantic Analysis & Code Gen", [["Syntax-directed translation & attributes", 45], ["Three-address code & basic block optimization", 50]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3528",
    name: "Compiler Lab",
    shortName: "Compiler Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Lex/Yacc & Parser Builds", [["Tokenization & regex lexer implementation", 50], ["FIRST/FOLLOW & parser simulation", 55]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3529",
    name: "Systems Analysis and Design",
    shortName: "SAD",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["SDLC & Fact Finding", [["SDLC phases & feasibility study", 35], ["DFD, decision trees & data dictionary", 45]]],
      ["Design & Implementation", [["Input/output design & system architecture", 40], ["Testing, changeover & maintenance", 40]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "CSE-3532",
    name: "Tools and Technologies for Internet Programming",
    shortName: "Internet Prog",
    credits: 2,
    contactHours: 4,
    courseType: "Lab",
    chapters: [
      ["Full-Stack Web Technologies", [["HTML, CSS, JavaScript & DOM", 45], ["Backend REST APIs & database CRUD", 55], ["Auth, deployment & final web app demo", 55]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "EEE-2421",
    name: "Electrical Drive and Instrumentation",
    shortName: "EDI",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Machines & Drives", [["Transformers, DC motors & induction motors", 45], ["Transducers & signal conditioning", 40]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "EEE-2422",
    name: "Electrical Drive and Instrumentation Lab",
    shortName: "EDI Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Measurement Labs", [["Motor speed control & transformer tests", 45], ["Sensor calibration & oscilloscope lab", 45]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "MATH-2407",
    name: "Mathematics IV (Complex Variable, Fourier Analysis and Z-transform)",
    shortName: "Math IV",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Complex Variables", [["Analytic functions & Cauchy-Riemann equations", 45], ["Cauchy's integral & residue theorem", 55]]],
      ["Fourier Analysis & Z-Transform", [["Fourier series & transform", 50], ["Z-transform & inverse Z-transform", 50]]],
    ],
  }),
  makeCourse({
    semester: "5th Semester",
    code: "URED-3503",
    name: "Introduction to Political Thoughts and Social Behavior",
    shortName: "Political Thought",
    credits: 1,
    contactHours: 2,
    chapters: [
      ["Social & Political Foundations", [["State, governance & political philosophies", 30], ["Social behavior & civic ethics", 30]]],
    ],
  }),

  // ===================== Sixth Semester · CSE-57 =====================
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3525",
    name: "Data Communication",
    shortName: "Data Comm",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Signals & Physical Layer", [["Analog vs digital signals & bandwidth", 40], ["Line coding, modulation & multiplexing", 50]]],
      ["Error Control & Switching", [["Parity, CRC & Hamming error correction", 45], ["Circuit vs packet switching & flow control", 45]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3631",
    name: "Operating Systems",
    shortName: "OS",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Processes, Threads & Scheduling", [["Process states, PCB & context switching", 40, true], ["FCFS, SJF, Priority & Round Robin", 55], ["Multithreading models & IPC", 40]]],
      ["Synchronization & Deadlocks", [["Critical section, mutexes & semaphores", 50], ["Deadlock conditions & Banker's algorithm", 55]]],
      ["Memory & File Systems", [["Paging, segmentation & thrashing", 50], ["Page replacement (FIFO, LRU, Optimal)", 45], ["Disk scheduling & file allocation", 40]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3632",
    name: "Operating Systems Lab",
    shortName: "OS Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Linux & Scheduling Labs", [["Bash scripting & Linux process commands", 45], ["CPU scheduling & Banker's algorithm code", 55], ["Page replacement & thread sync lab", 55]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3635",
    name: "Artificial Intelligence",
    shortName: "AI",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Search & Problem Solving", [["Intelligent agents & PEAS", 35, true], ["Uninformed search (BFS, DFS, IDS, UCS)", 45], ["Heuristic search: Greedy BFS & A*", 55], ["Minimax & Alpha-Beta pruning", 55]]],
      ["Logic, CSP & Uncertainty", [["Propositional & FOL resolution", 50], ["Constraint satisfaction problems", 45], ["Bayesian networks & probabilistic inference", 50]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3636",
    name: "Artificial Intelligence Lab",
    shortName: "AI Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Python / Prolog AI Labs", [["BFS, DFS & A* pathfinding implementation", 55], ["CSP backtracking & minimax tic-tac-toe", 55]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3641",
    name: "Software Engineering",
    shortName: "SE",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Process Models & Requirements", [["Waterfall, spiral, incremental & Agile/Scrum", 40, true], ["SRS & functional/non-functional requirements", 40], ["UML use-case, class & sequence diagrams", 45]]],
      ["Architecture, Testing & Metrics", [["Cohesion, coupling & design patterns", 45], ["Black-box vs white-box testing", 45], ["COCOMO cost estimation & QA", 40]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-3642",
    name: "Software Engineering Lab",
    shortName: "SE Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["SRS & Project Artifacts", [["SRS document & UML modeling", 50], ["Unit testing, CI checks & sprint review", 50]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "CSE-4750",
    name: "Technical Writing and Presentation",
    shortName: "Tech Writing",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Technical Communication", [["LaTeX / IEEE paper formatting", 35], ["Technical report & slide defense", 40]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "ECON-3501",
    name: "Principles of Economics",
    shortName: "Economics",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Micro & Macro Basics", [["Demand, supply, elasticity & equilibrium", 40], ["GDP, inflation & fiscal/monetary policy", 40]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "URED-3604",
    name: "Life and Teachings of Prophet Muhammad(SAAS)",
    shortName: "Seerah",
    credits: 1,
    contactHours: 2,
    chapters: [
      ["Key Modules", [["Makkan & Madinan eras overview", 30], ["Social justice, leadership & character", 30]]],
    ],
  }),
  makeCourse({
    semester: "6th Semester",
    code: "GEHE-3601",
    name: "History of the Emergence of Bangladesh",
    shortName: "HEB",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Historical Timeline", [["Language Movement (1952) & 6-point movement", 35], ["Liberation War of 1971 & Constitution", 40]]],
    ],
  }),

  // ===================== Seventh Semester · CSE-56 =====================
  makeCourse({
    semester: "7th Semester",
    code: "CSE-3633",
    name: "Computer Networks",
    shortName: "Networks",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Architecture & Application Layer", [["OSI & TCP/IP layered models", 40, true], ["HTTP, DNS, SMTP & socket programming", 45]]],
      ["Transport & Network Layers", [["TCP handshake, flow & congestion control", 55], ["IPv4, CIDR subnetting & NAT", 60], ["Distance vector vs link-state routing", 50]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-3634",
    name: "Computer Networks Lab",
    shortName: "Networks Lab",
    credits: 1.5,
    contactHours: 3,
    courseType: "Lab",
    chapters: [
      ["Packet Tracer & Sockets", [["VLAN, static & dynamic routing simulation", 55], ["Wireshark packet capture & analysis", 45], ["TCP/UDP client-server socket coding", 50]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4741",
    name: "Computer Graphics",
    shortName: "Graphics",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Rasterization & Clipping", [["DDA & Bresenham line drawing", 45], ["Midpoint circle & ellipse algorithms", 45], ["Cohen-Sutherland line clipping", 45]]],
      ["Transformations & Shading", [["2D & 3D homogeneous transformations", 50], ["Bezier curves & Phong illumination", 50]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4742",
    name: "Computer Graphics Lab",
    shortName: "Graphics Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["OpenGL Labs", [["Line/circle drawing in OpenGL", 50], ["2D/3D transformation & animation scene", 55]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4877",
    name: "Machine Learning and Data Mining",
    shortName: "ML & DM",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Supervised Learning", [["Linear, logistic regression & gradient descent", 50], ["Decision trees, Random Forest & Naive Bayes", 50], ["SVM, kernels & bias-variance tradeoff", 55]]],
      ["Data Mining & Evaluation", [["Apriori association rules & K-means", 45], ["PCA, cross-validation & ROC-AUC", 45]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4878",
    name: "Machine Learning And Data Mining Lab",
    shortName: "ML Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Scikit-Learn Pipelines", [["Data preprocessing & EDA notebook", 45], ["Classification, clustering & evaluation lab", 55]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4745",
    name: "Numerical Methods",
    shortName: "Num Methods",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Roots & Interpolation", [["Bisection, false position & Newton-Raphson", 45], ["Lagrange & Newton divided difference", 45]]],
      ["Integration & ODEs", [["Trapezoidal & Simpson's 1/3, 3/8 rules", 45], ["Euler & Runge-Kutta (RK4)", 45]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4746",
    name: "Numerical Methods Lab",
    shortName: "NM Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Numerical Coding Labs", [["Root finding & Gaussian elimination code", 45], ["Numerical integration & RK4 script", 45]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4747",
    name: "Mathematical Analysis for Computer Science",
    shortName: "MACS",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Asymptotics & Generating Functions", [["Summation techniques & discrete calculus", 45], ["Ordinary & exponential generating functions", 50]]],
      ["Probabilistic Analysis", [["Randomized algorithms & expectation", 50], ["Markov chains & tail bounds", 50]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4750",
    name: "Technical Writing and Presentation",
    shortName: "Tech Writing",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Research Communication", [["IEEE LaTeX paper drafting & citations", 40], ["Research presentation rehearsal", 35]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "CSE-4708",
    name: "Field Work",
    shortName: "Field Work",
    credits: 1,
    contactHours: 1,
    courseType: "Project",
    chapters: [
      ["Field Study Report", [["Site visit / industry observation log", 40], ["Final field work report submission", 40]]],
    ],
  }),
  makeCourse({
    semester: "7th Semester",
    code: "URIH-4701",
    name: "A Survey of Islamic History and Culture",
    shortName: "Islamic History",
    credits: 1,
    contactHours: 2,
    chapters: [
      ["Civilization Overview", [["Golden Age science & scholarship", 30], ["Historical milestones & cultural heritage", 30]]],
    ],
  }),

  // ===================== Eighth Semester · CSE-55 =====================
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4805",
    name: "Social, Professional, and Ethical Issues in Computing",
    shortName: "Comp Ethics",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Ethics & Privacy", [["ACM/IEEE code of professional ethics", 35], ["Data privacy, IP & cyber law", 40]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4743",
    name: "Computer Security",
    shortName: "Security",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Cryptography & Auth", [["AES, RSA & Diffie-Hellman key exchange", 50], ["Hashing, HMAC, digital signatures & PKI", 45]]],
      ["System & Network Defense", [["TLS, firewalls & IDS/IPS", 45], ["OWASP web vulnerabilities & mitigation", 45]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4744",
    name: "Computer Security Lab",
    shortName: "Security Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Hands-on Security Labs", [["Cipher & RSA implementation", 50], ["Packet sniffing, firewall rules & web security", 55]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4875",
    name: "Pattern Recognition and Image Processing",
    shortName: "PRIP",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Image Processing", [["Sampling, quantization & histogram equalization", 45], ["Spatial & frequency domain filtering", 50], ["Edge detection (Sobel, Canny) & morphology", 50]]],
      ["Pattern Recognition", [["Bayesian classifier & discriminant functions", 50], ["KNN, clustering & feature extraction", 45]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4876",
    name: "Pattern Recognition and Image Processing Lab",
    shortName: "PRIP Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["OpenCV Practical Labs", [["Histogram equalization & filtering scripts", 50], ["Segmentation & classifier evaluation", 55]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4871",
    name: "Neural Network and Fuzzy System",
    shortName: "NN & Fuzzy",
    credits: 3,
    contactHours: 3,
    chapters: [
      ["Artificial Neural Networks", [["Perceptron, MLP & backpropagation", 55], ["CNN, RNN & regularization techniques", 55]]],
      ["Fuzzy Logic Systems", [["Fuzzy sets, membership & linguistic variables", 45], ["Mamdani & Sugeno fuzzy inference", 50]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4872",
    name: "Neural Network and Fuzzy System Lab",
    shortName: "NN Lab",
    credits: 1,
    contactHours: 2,
    courseType: "Lab",
    chapters: [
      ["Deep Learning & Fuzzy Labs", [["MLP & CNN training in PyTorch/TensorFlow", 55], ["Fuzzy controller simulation", 50]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "MGT-3601",
    name: "Industrial Management",
    shortName: "Ind Mgmt",
    credits: 2,
    contactHours: 2,
    chapters: [
      ["Management Principles", [["Planning, organizing, staffing & leadership", 35], ["Inventory control, CPM/PERT & quality", 45]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4800",
    name: "Project/Thesis",
    shortName: "Thesis",
    credits: 4,
    contactHours: 8,
    courseType: "Project",
    chapters: [
      ["Capstone Deliverables", [["Literature review & problem formulation", 60, true], ["System design & core implementation", 60], ["Evaluation, final book & defense slides", 60]]],
    ],
  }),
  makeCourse({
    semester: "8th Semester",
    code: "CSE-4822",
    name: "General Viva",
    shortName: "General Viva",
    credits: 1,
    contactHours: 1,
    courseType: "Project",
    chapters: [
      ["Comprehensive Revision", [["Core CS review (DSA, DBMS, OS, Networks)", 60], ["Project walkthrough & mock viva Q&A", 45]]],
    ],
  }),
];
