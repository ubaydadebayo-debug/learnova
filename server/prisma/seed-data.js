// Learnova — development seed data (shared by seed.js and sync.js)
// Pure data and pure builder functions: no Prisma client, no side effects,
// so it can be reused by both the full destructive seed and the
// non-destructive sample-data sync.

export function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

export function buildModuleData(module, position) {
  const lessons = module.lessons ?? [];

  const data = {
    title: module.title,
    position,
    description: module.description,
    lessons: {
      create: lessons.map((lesson, index) => ({
        title: lesson.title,
        content: lesson.content,
        durationMinutes: lesson.durationMinutes,
        position: index,
      })),
    },
  };

  if (module.quiz) {
    data.quizzes = {
      create: [
        {
          title: module.quiz.title,
          description: module.quiz.description,
          passingScore: module.quiz.passingScore,
          timeLimitMinutes: module.quiz.timeLimitMinutes,
          position: lessons.length,
          questions: {
            create: module.quiz.questions.map((question, index) => ({
              type: question.type,
              prompt: question.prompt,
              points: question.points ?? 1,
              position: index,
              explanation: question.explanation,
              options: {
                create: question.options.map((option, optionIndex) => ({
                  text: option.text,
                  isCorrect: option.isCorrect,
                  position: optionIndex,
                })),
              },
            })),
          },
        },
      ],
    };
  }

  if (module.assignment) {
    data.assignments = {
      create: [
        {
          title: module.assignment.title,
          instructions: module.assignment.instructions,
          points: module.assignment.points ?? 100,
          position: lessons.length + (module.quiz ? 1 : 0),
        },
      ],
    };
  }

  return data;
}

export function buildCourseData(course, { instructorId, categoryId }) {
  return {
    title: course.title,
    slug: course.slug,
    thumbnailUrl: course.thumbnailUrl ?? `/images/courses/${course.slug}.jpg`,
    shortDescription: course.shortDescription,
    description: course.description,
    outcomes: course.outcomes,
    level: course.level,
    status: 'PUBLISHED',
    durationMinutes: course.durationMinutes,
    instructorId,
    categoryId,
    publishedAt: daysAgo(course.publishedDaysAgo),
    modules: {
      create: course.modules.map((module, index) => buildModuleData(module, index)),
    },
  };
}

export const DEV_PASSWORDS = {
  admin: 'Admin@123456',
  instructor: 'Instructor@1234',
  student: 'Student@123456',
};

export const ADMIN_USER = {
  firstName: 'Learnova',
  lastName: 'Admin',
  email: 'admin@learnova.local',
  role: 'ADMIN',
  title: 'Platform Administrator',
  bio: 'Manages the Learnova platform.',
};

export const INSTRUCTORS = [
  {
    firstName: 'Ada',
    lastName: 'Lovelace',
    email: 'instructor@learnova.local',
    title: 'Mathematics & Computer Science Instructor',
    bio: 'Teaches algebra, algorithms, and the mathematical thinking behind computing.',
  },
  {
    firstName: 'Alan',
    lastName: 'Turing',
    email: 'instructor2@learnova.local',
    title: 'Mathematics & Computer Science Instructor',
    bio: 'Mathematician focused on computation, data, and problem solving.',
  },
  {
    firstName: 'Isaac',
    lastName: 'Newton',
    email: 'instructor3@learnova.local',
    title: 'Physics Instructor',
    bio: 'Makes mechanics and forces feel intuitive through worked examples.',
  },
  {
    firstName: 'Rosalind',
    lastName: 'Franklin',
    email: 'instructor4@learnova.local',
    title: 'Chemistry & Biology Instructor',
    bio: 'Explains atoms, reactions, and living systems with clear models.',
  },
];

export const STUDENTS = [
  {
    firstName: 'Grace',
    lastName: 'Hopper',
    email: 'student@learnova.local',
    title: 'Mathematics Student',
    bio: 'Curious learner working through algebra and calculus.',
  },
  {
    firstName: 'Marie',
    lastName: 'Curie',
    email: 'student2@learnova.local',
    title: 'Chemistry Student',
    bio: 'Aspiring materials scientist.',
  },
  {
    firstName: 'Katherine',
    lastName: 'Johnson',
    email: 'student3@learnova.local',
    title: 'University Student',
    bio: 'Studying orbital mechanics and physics.',
  },
];

// Ordering matters: academic subjects come first.
export const CATEGORIES = [
  {
    name: 'Mathematics',
    slug: 'mathematics',
    icon: 'Sigma',
    description: 'Algebra, functions, and confident problem solving.',
  },
  {
    name: 'English Language',
    slug: 'english-language',
    icon: 'Languages',
    description: 'Grammar, vocabulary, reading, and clear writing.',
  },
  {
    name: 'Physics',
    slug: 'physics',
    icon: 'Atom',
    description: 'Motion, forces, energy, and the laws that explain how things move.',
  },
  {
    name: 'Chemistry',
    slug: 'chemistry',
    icon: 'FlaskConical',
    description: 'Atomic structure, bonding, equations, and reactions.',
  },
  {
    name: 'Biology',
    slug: 'biology',
    icon: 'Dna',
    description: 'Cells, genetics, and how living systems work.',
  },
  {
    name: 'Further Mathematics',
    slug: 'further-mathematics',
    icon: 'FunctionSquare',
    description: 'Calculus, statistics, and proof-based reasoning.',
  },
  {
    name: 'Economics',
    slug: 'economics',
    icon: 'TrendingUp',
    description: 'Microeconomics, macroeconomics, and how markets work.',
  },
  {
    name: 'Geography',
    slug: 'geography',
    icon: 'Globe',
    description: 'Physical geography, maps, climate, and place.',
  },
  {
    name: 'Government',
    slug: 'government',
    icon: 'Landmark',
    description: 'Political systems, institutions, and civic life.',
  },
  {
    name: 'Literature',
    slug: 'literature',
    icon: 'BookOpenText',
    description: 'Novels, poetry, drama, and close reading.',
  },
  {
    name: 'Computer Science',
    slug: 'computer-science',
    icon: 'Code',
    description: 'Computational thinking, algorithms, and digital concepts.',
  },
  {
    name: 'Web Development',
    slug: 'web-development',
    icon: 'Monitor',
    description: 'Build accessible, modern websites and web apps.',
  },
  {
    name: 'Programming',
    slug: 'programming',
    icon: 'Braces',
    description: 'Learn to write clear, working programs.',
  },
  {
    name: 'Data Science',
    slug: 'data-science',
    icon: 'Database',
    description: 'Analyse data and build evidence-based conclusions.',
  },
  {
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    icon: 'Brain',
    description: 'How intelligent systems work and how to build them.',
  },
  {
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    icon: 'ShieldCheck',
    description: 'Protect systems, data, and users from threats.',
  },
  {
    name: 'Business',
    slug: 'business',
    icon: 'Briefcase',
    description: 'Management, finance, and organisational skills.',
  },
  {
    name: 'Entrepreneurship',
    slug: 'entrepreneurship',
    icon: 'Lightbulb',
    description: 'Turn an idea into a viable business.',
  },
  {
    name: 'Design',
    slug: 'design',
    icon: 'Palette',
    description: 'Visual design, UX, and creative problem solving.',
  },
  {
    name: 'Digital Marketing',
    slug: 'digital-marketing',
    icon: 'Megaphone',
    description: 'Reach audiences and run effective campaigns.',
  },
  {
    name: 'Career Skills',
    slug: 'career-skills',
    icon: 'Presentation',
    description: 'Communication, study habits, and interview readiness.',
  },
];

// Ordered newest-published first so `sort=newest` surfaces the academic
// learning paths before the technology and skills courses.
export const COURSES = [
  {
    title: 'Algebra & Problem Solving',
    slug: 'algebra-and-problem-solving',
    categorySlug: 'mathematics',
    instructorEmail: 'instructor@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 420,
    publishedDaysAgo: 1,
    shortDescription:
      'Build a strong foundation in algebra, equations, functions, and mathematical problem solving.',
    description:
      'A patient, step-by-step introduction to algebra. Start with numbers and operations, build confidence with equations and inequalities, then use functions and graphs to see how algebra describes real situations.',
    outcomes: [
      'Simplify expressions and follow the order of operations',
      'Solve linear and quadratic equations with confidence',
      'Read and draw graphs of linear and quadratic functions',
      'Translate worded problems into algebraic form and solve them',
    ],
    modules: [
      {
        title: 'Foundations & Expressions',
        description: 'The building blocks every later topic depends on.',
        lessons: [
          {
            title: 'Order of Operations',
            durationMinutes: 25,
            content:
              '# Order of Operations\n\nExpressions are only easy when you work in the right order: **brackets, powers, multiplication and division, then addition and subtraction**.\n\n```\n2 + 3 x 4  =  14      (multiply first)\n(2 + 3) x 4  =  20    (brackets first)\n```\n\nExponents come before multiplication, so `2 x 3^2 = 18`, not `36`.\n\n### Worked example\n\nSimplify `4 + 2 x (3 - 1)^2`:\n1. Brackets: `3 - 1 = 2`\n2. Powers: `2^2 = 4`\n3. Multiply: `2 x 4 = 8`\n4. Add: `4 + 8 = 12`\n\n**Answer: 12**',
          },
          {
            title: 'Variables & Simplifying',
            durationMinutes: 30,
            content:
              '# Variables & Simplifying\n\nA variable is a letter standing in for a number you may not know yet. An **expression** is any combination of numbers, variables, and operations — it has no equals sign.\n\n### Combining like terms\n\n`3x + 5x = 8x`, because both terms share the same letter. But `3x + 5` cannot combine: the letters differ.\n\n### Distributing\n\n`2(x + 3) = 2x + 6` — multiply the outside term by everything inside.\n\nA common slip: `-2(x - 3) = -2x + 6` (both signs flip). Check by expanding slowly.',
          },
        ],
        quiz: {
          title: 'Foundations Quiz',
          description: 'Check your understanding of expressions and simplification.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which option is correct for 4 + 2 × (3 − 1)²?',
              points: 1,
              explanation: 'Brackets first (2), then powers (4), then multiply (8), then add (12).',
              options: [
                { text: '12', isCorrect: true },
                { text: '20', isCorrect: false },
                { text: '24', isCorrect: false },
                { text: '40', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which expression is already in simplest form?',
              points: 1,
              explanation: '3x and 5x are like terms, so they combine to 8x. The others still need simplifying.',
              options: [
                { text: '3x + 5x', isCorrect: false },
                { text: '4y + 3', isCorrect: false },
                { text: '7a − 2a', isCorrect: false },
                { text: '9m', isCorrect: true },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: 'The equation 2(x − 3) = 2x − 6 is correct.',
              points: 1,
              explanation: 'Correct — multiplying the minus sign by 2 gives −6.',
              options: [
                { text: 'True', isCorrect: true },
                { text: 'False', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        title: 'Equations & Graphs',
        description: 'Solve for unknowns, then see your answers on a graph.',
        lessons: [
          {
            title: 'Solving Linear Equations',
            durationMinutes: 35,
            content:
              '# Solving Linear Equations\n\nAn equation is a balance. Whatever you do to one side, do to the other.\n\n### Example: `3x + 5 = 20`\n1. Subtract 5: `3x = 15`\n2. Divide by 3: `x = 5`\n\n**Check:** `3(5) + 5 = 20` ✓\n\n### Fractions and brackets\n\nFor `2(x + 4) = 3x − 2`:\n1. Expand: `2x + 8 = 3x − 2`\n2. Subtract `2x`: `8 = x − 2`\n3. Add 2: `x = 10`\n\n**Check:** `2(14) = 28` and `3(10) − 2 = 28` ✓',
          },
          {
            title: 'Graphing Linear Functions',
            durationMinutes: 30,
            content:
              '# Graphing Linear Functions\n\nA linear function has the form `y = mx + c`, where `m` is the **gradient** (slope) and `c` is the **y-intercept**.\n\n### Reading the graph\n\n- `y-intercept`: where the line crosses the y-axis (`x = 0`)\n- `x-intercept`: where it crosses the x-axis (`y = 0`)\n- **Gradient** = rise ÷ run\n\n### Example: `y = 2x + 1`\n\nPlot (0, 1) for the intercept. The gradient is 2, so from (0, 1) move **up 2, right 1** to reach (1, 3), then (2, 5). Draw a straight line through them.\n\n### Parallel lines\n\nLines with equal gradients are parallel and never meet.',
          },
        ],
        assignment: {
          title: 'Solve and Sketch',
          instructions:
            'For each question, show every step of your working:\n\n1. Solve `5x − 4 = 3x + 10`.\n2. Solve `4(x − 2) = 2x + 6`.\n3. For `y = −x + 5`, state the y-intercept, the x-intercept, and the gradient.\n4. Sketch the graph of `y = −x + 5` and label those three values.\n\nSubmit your full working as a text response.',
          points: 100,
        },
      },
    ],
  },
  {
    title: 'Grammar & Comprehension',
    slug: 'grammar-and-comprehension',
    categorySlug: 'english-language',
    instructorEmail: 'instructor4@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 360,
    publishedDaysAgo: 2,
    shortDescription:
      'Strengthen grammar, vocabulary, reading comprehension, and written communication.',
    description:
      'Make your writing clearer and more confident. Work through the parts of speech, sentence structure, punctuation, and comprehension strategy, then apply each idea to a short piece of writing.',
    outcomes: [
      'Identify and use the eight parts of speech correctly',
      'Build clear sentences with subjects, verbs, and complements',
      'Apply punctuation rules consistently in written work',
      'Read for meaning and support answers with evidence from the text',
    ],
    modules: [
      {
        title: 'Words & Sentences',
        description: 'The building blocks of clear writing.',
        lessons: [
          {
            title: 'Parts of Speech',
            durationMinutes: 30,
            content:
              '# Parts of Speech\n\nEvery word does a job. Name the job and grammar becomes far easier.\n\n| Part of speech | Job | Examples |\n| --- | --- | --- |\n| Noun | names a thing | *river, freedom, Ada* |\n| Pronoun | replaces a noun | *she, they, it* |\n| Verb | shows action or state | *runs, believes, is* |\n| Adjective | describes a noun | *deep, silent, ancient* |\n| Adverb | describes a verb | *slowly, very, often* |\n\n### A quick test\n\nIn *"The ancient bridge crumbles quietly"*: `ancient` is an adjective (describes `bridge`), `quietly` is an adverb (describes `crumbles`).\n\nA verb usually answers: **what happened?** or **what state?**',
          },
          {
            title: 'Sentence Structure',
            durationMinutes: 30,
            content:
              '# Sentence Structure\n\nA **simple** sentence has one subject and one verb.\n\n*"The tutor explained the equation."* → subject `The tutor`, verb `explained`, object `the equation`.\n\nA **compound** sentence joins two simple sentences with a coordinating conjunction: *for, and, nor, but, or, yet, so*.\n\n> The tutor explained the equation, **and** I finally understood it.\n\n> I could not follow the proof, **so** I asked the AI tutor to simplify it.\n\n### Punctuation that matters\n\n- One capital letter at the start, one full stop at the end.\n- A comma **before** *and* only when joining two full clauses: *A, B, and C* needs one; *A and B* does not.',
          },
        ],
        quiz: {
          title: 'Words & Sentences Quiz',
          description: 'Test your grasp of parts of speech and sentence structure.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'In "She read the difficult chapter slowly", what is the adverb?',
              points: 1,
              explanation: '`slowly` describes the verb `read`, which makes it an adverb.',
              options: [
                { text: 'slowly', isCorrect: true },
                { text: 'difficult', isCorrect: false },
                { text: 'chapter', isCorrect: false },
                { text: 'read', isCorrect: false },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: '"The tutor explained the equation and I understood it" needs a comma before "and".',
              points: 1,
              explanation: 'Correct — two full clauses are being joined, so a comma is needed.',
              options: [
                { text: 'True', isCorrect: true },
                { text: 'False', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which is a compound sentence?',
              points: 1,
              explanation: 'It joins two independent clauses with a coordinating conjunction.',
              options: [
                { text: 'The lesson begins at nine.', isCorrect: false },
                { text: 'Although it rained, we attended class.', isCorrect: false },
                { text: 'I revised, and then I passed the exam.', isCorrect: true },
                { text: 'Running consumes the entire morning.', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        title: 'Comprehension & Writing',
        description: 'Read closely, then write with intention.',
        lessons: [
          {
            title: 'Reading for Evidence',
            durationMinutes: 25,
            content:
              '# Reading for Evidence\n\nAnswering a comprehension question well means **pointing at the text**.\n\n### Three-step method\n\n1. **Read the question.** What exactly is being asked?\n2. **Scan for the evidence.** Look for the sentence that contains the answer.\n3. **Answer in your own words, then cite it.**\n\n> *Question:* Why did the experiment fail?\n> *Text:* "The beaker was not rinsed with distilled water, so residue remained."\n> *Weak answer:* It failed.\n> *Strong answer:* It failed because residue remained in the beaker — it had not been rinsed with distilled water.\n\n### Watch for inference traps\n\nIf the answer is not stated directly, it is an **inference**. Signal it: *"The text suggests..."* rather than *"The text says..."*',
          },
          {
            title: 'Writing Clear Paragraphs',
            durationMinutes: 25,
            content:
              '# Writing Clear Paragraphs\n\nA strong paragraph has three parts:\n\n1. **Topic sentence** — the one idea.\n2. **Supporting detail** — evidence, examples, or reasoning.\n3. **Linking sentence** — how it connects to your argument.\n\n### Before/after\n\n**Weak:** Photosynthesis is important. Plants do it. Without it life would stop.\n\n**Strong:** Photosynthesis sustains almost every food web on Earth. Plants convert light energy into chemical energy in their leaves, and that energy passes to every organism that eats them. Without this conversion, complex life could not exist at all.\n\n### Checklist\n\n- One idea per paragraph\n- Every claim supported\n- Varied sentence length',
          },
        ],
        assignment: {
          title: 'Comprehension Response',
          instructions:
            'Read the passage below, then answer in your own words. Quote the relevant line for each answer.\n\n> "Curiosity is not a trait you either have or lack. It is a practice. The students who improved most were not the ones with the highest marks; they were the ones who returned to difficult problems after getting them wrong."\n\n1. According to the passage, what most distinguishes the students who improved?\n2. Explain what the author means by calling curiosity "a practice".\n3. Write one paragraph of 4–5 sentences explaining why returning to hard problems helps learning.',
          points: 100,
        },
      },
    ],
  },
  {
    title: 'Mechanics & Motion',
    slug: 'mechanics-and-motion',
    categorySlug: 'physics',
    instructorEmail: 'instructor3@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 450,
    publishedDaysAgo: 3,
    shortDescription:
      'Understand motion, forces, energy, and the fundamental principles of mechanics.',
    description:
      'Physics is the attempt to say as much as possible in as few words as possible. This course builds mechanics from Newton\'s three laws through to work, energy, and momentum, with worked examples at every stage.',
    outcomes: [
      'State and apply Newton\'s three laws of motion',
      'Draw and interpret free-body diagrams',
      'Distinguish between speed, velocity, and acceleration',
      'Apply conservation of energy and momentum to real problems',
    ],
    modules: [
      {
        title: 'Newton\'s Laws',
        description: 'The foundation everything else is built on.',
        lessons: [
          {
            title: 'Newton\'s First Law',
            durationMinutes: 30,
            content:
              "# Newton's First Law\n\n> An object stays at rest, or moves in a straight line at constant speed, unless acted on by a net external force.\n\nThis is the law of **inertia**. An object resists any change to its motion.\n\n### Everyday consequence\n\nPassengers lurch forward when a bus brakes suddenly. Their bodies try to keep moving at the original speed — the seatbelt supplies the force needed to stop them.\n\n### Key phrase: *net* force\n\nTwo forces of 5 N east and 3 N west give a **net** force of 2 N east. Only the net force changes motion.\n\n**No force does not mean no motion.** An object sliding on frictionless ice has no net force and still moves — constantly.",
          },
          {
            title: "Newton's Second Law",
            durationMinutes: 35,
            content:
              "# Newton's Second Law\n\n> The acceleration of an object is directly proportional to the net force, and inversely proportional to its mass.\n\n$$F = ma$$\n\nRead it as: **force equals mass times acceleration**. To work out acceleration, rearrange:\n\n$$a = \\frac{F}{m}$$\n\n### Worked example\n\nA 2 kg trolley is pushed with a net force of 10 N. What is its acceleration?\n\n$$a = \\frac{10}{2} = 5 \\text{ m/s}^2$$\n\nDouble the mass to 4 kg and, with the same force, acceleration halves to 2.5 m/s². **More mass means more inertia**, so more force is needed for the same acceleration.\n\n### Units\n\n- Force: newtons (N = kg·m/s²)\n- Acceleration: m/s²\n\n**The common mistake:** forgetting that you must square the time when using `v = u + at`. That is `distance = ut + ½at²`, not `ut + ½at`.",
          },
          {
            title: "Newton's Third Law",
            durationMinutes: 25,
            content:
              "# Newton's Third Law\n\n> For every action there is an equal and opposite reaction.\n\nThe crucial point: **the two forces act on different objects.**\n\n| Situation | Action | Reaction |\n| --- | --- | --- |\n| You walk forward | Foot pushes ground backwards | Ground pushes you forwards |\n| Rocket lifts off | Engine pushes gas down | Gas pushes rocket up |\n| Swimmer moves forward | Hand pushes water back | Water pushes swimmer forward |\n\nForces always come in matched pairs, but **they never cancel** — they act on different bodies, so they cannot.\n\n### Consequence\n\nYou cannot walk by pushing on yourself. Motion requires interacting with your surroundings — which is exactly how rockets work in vacuum, where there is no air to push against.",
          },
        ],
        quiz: {
          title: 'Newton\'s Laws Quiz',
          description: 'Test your understanding of the three laws of motion.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'A 4 kg object accelerates at 3 m/s². What net force acts on it?',
              points: 1,
              explanation: 'F = ma = 4 × 3 = 12 N.',
              options: [
                { text: '12 N', isCorrect: true },
                { text: '7 N', isCorrect: false },
                { text: '1.33 N', isCorrect: false },
                { text: '36 N', isCorrect: false },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: 'Action and reaction forces cancel each other out because they are equal and opposite.',
              points: 1,
              explanation:
                'False — they act on different objects, so they can never cancel within one body.',
              options: [
                { text: 'False', isCorrect: true },
                { text: 'True', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'An ice skater glides across smooth ice with no friction. What force acts on her?',
              points: 1,
              explanation:
                'Only a net force changes motion; with no friction she keeps moving at constant velocity.',
              options: [
                { text: 'A forward force keeping her moving', isCorrect: false },
                { text: 'No net force', isCorrect: true },
                { text: 'A downward force that equals her weight, balanced by the ice', isCorrect: false },
                { text: 'A backward force', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        title: 'Energy & Momentum',
        description: 'Conserved quantities — the bookkeeping that makes physics predictable.',
        lessons: [
          {
            title: 'Energy and Work',
            durationMinutes: 35,
            content:
              '# Energy and Work\n\n**Work** is force applied through a distance: `W = F × d` (force parallel to movement).\n\n**Kinetic energy** is the energy of motion:\n\n$$KE = \\frac{1}{2}mv^2$$\n\nDoubling speed **quadruples** kinetic energy — which is why speeding from 30 to 60 mph is far more dangerous than the speedometer suggests.\n\n### Conservation of energy\n\nIn a closed system, total energy is constant; it only changes form.\n\nA falling ball loses gravitational potential energy and gains kinetic energy. A pendulum swings up the other side to the same height because nothing is lost — assuming no air resistance.\n\n### Worked example\n\nA 2 kg ball falls from 10 m. Taking g ≈ 10 m/s², the potential energy released is `mgh = 2 × 10 × 10 = 200 J`, which becomes kinetic energy just before impact.',
          },
          {
            title: 'Momentum',
            durationMinutes: 30,
            content:
              '# Momentum\n\n**Momentum** measures how hard something is to stop: `p = m × v`.\n\nIn any collision, **total momentum is conserved**.\n\n### Worked example: an inelastic collision\n\nA 2 kg trolley at 3 m/s hits a stationary 1 kg trolley and they move together.\n\n- Before: momentum = `2 × 3 + 1 × 0 = 6 kg·m/s`\n- After: they move at `v`, so `3v = 6`\n- `v = 2 m/s`\n\nKinetic energy is **not** conserved here: before it was `½ × 2 × 9 = 9 J`; after only `½ × 3 × 4 = 6 J`. The missing 3 J became heat and sound.\n\nThat distinction — momentum always conserved, energy only sometimes — is worth remembering for every collision problem.',
          },
        ],
        assignment: {
          title: 'Forces in Motion',
          instructions:
            'Show your working for each part:\n\n1. A car of mass 1200 kg accelerates from 0 to 20 m/s in 5 s. What is the average net force?\n2. A 5 kg object is lifted 4 m. Taking g = 10 m/s², how much energy goes into it?\n3. A 3 kg ball moving at 4 m/s hits a stationary 1 kg ball and they stick together. Find their shared velocity.\n4. In one sentence, explain why a parachutist reaches terminal velocity.',
          points: 100,
        },
      },
    ],
  },
  {
    title: 'Atomic Structure & Reactions',
    slug: 'atomic-structure-and-reactions',
    categorySlug: 'chemistry',
    instructorEmail: 'instructor4@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 390,
    publishedDaysAgo: 4,
    shortDescription: 'Learn atomic structure, chemical bonding, equations, and essential reaction concepts.',
    description:
      'Understand what matter is made of and how it rearranges. Start with the atom, move through the periodic table and bonding, then balance equations and predict reaction types.',
    outcomes: [
      'Describe atomic structure and identify protons, neutrons, and electrons',
      'Read the periodic table and interpret groups and periods',
      'Explain ionic, covalent, and metallic bonding',
      'Balance chemical equations and identify reaction types',
    ],
    modules: [
      {
        title: 'The Atom',
        description: 'Matter, elements, and the structure of the atom.',
        lessons: [
          {
            title: 'Atomic Structure',
            durationMinutes: 30,
            content:
              '# Atomic Structure\n\n**Protons** (positive) and **neutrons** (neutral) sit in the nucleus. **Electrons** (negative) occupy shells around it.\n\n- Atomic number `Z` = number of protons = identity of the element\n- Mass number `A` = protons + neutrons\n- Isotopes = same protons, different neutrons (so different masses)\n\n### Worked example: carbon-14\n\nCarbon has `Z = 6`, so a carbon-14 atom has 6 protons and `14 − 6 = 8` neutrons.\n\n### Why electrons matter\n\nChemical reactions never change the nucleus. Carbon-14 dating works because carbon-14 is **unstable** — its nucleus decays, emitting a beta particle (an electron) which leaves the atom as ordinary energy and turns the nucleus into nitrogen-14. That spontaneous, clock-like change is what makes radiocarbon dating possible.',
          },
          {
            title: 'The Periodic Table',
            durationMinutes: 30,
            content:
              '# The Periodic Table\n\nMendeleev arranged elements by atomic number and left gaps for elements not yet discovered. The modern table is organised so that **position predicts behaviour**.\n\n### Reading a position\n\n- **Group** (column) = number of outer electrons → predicts similar chemistry\n- **Period** (row) = number of occupied electron shells → predicts atomic size\n\n### Key patterns\n\n- Group 1 (alkali metals): 1 outer electron, extremely reactive\n- Group 17 (halogens): 7 outer electrons, need one more — very reactive\n- Group 18 (noble gases): full outer shell, almost unreactive\n- A period left to right, atomic radius **decreases** as nuclear charge rises while shielding stays similar\n\n### Period 3 example\n\nNa, Mg, Al, Si, P, S, Cl, Ar. Sodium loses one electron easily; chlorine gains one. That single step explains most of their chemistry.',
          },
        ],
        quiz: {
          title: 'Atom & Table Quiz',
          description: 'Check your grasp of atomic structure and the periodic table.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'An atom has 8 protons and 10 neutrons. What is its mass number?',
              points: 1,
              explanation: 'Mass number = protons + neutrons = 8 + 10 = 18.',
              options: [
                { text: '18', isCorrect: true },
                { text: '8', isCorrect: false },
                { text: '10', isCorrect: false },
                { text: '2', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which group is most reactive, and why?',
              points: 1,
              explanation:
                'Group 1 metals have a single outer electron that is far from the nucleus and easily lost.',
              options: [
                { text: 'Group 1, because one electron is loosely held', isCorrect: true },
                { text: 'Group 18, because its shell is full', isCorrect: false },
                { text: 'Group 17, because it has seven outer electrons', isCorrect: false },
                { text: 'Group 2, because it has two outer electrons', isCorrect: false },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: 'Isotopes have the same number of protons but different numbers of neutrons.',
              points: 1,
              explanation: 'Correct — identical element, different mass number.',
              options: [
                { text: 'True', isCorrect: true },
                { text: 'False', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        title: 'Bonding & Reactions',
        description: 'How atoms join, and how to write what happens.',
        lessons: [
          {
            title: 'Chemical Bonding',
            durationMinutes: 30,
            content:
              '# Chemical Bonding\n\nAtoms bond to reach a more stable outer shell — usually a full eight electrons.\n\n### Ionic bonding\n\nMetal + non-metal. Electrons **transfer**, and the resulting ions attract electrostatically.\n\n> Sodium (1 outer electron) loses it to chlorine (7 outer electrons). Na⁺ and Cl⁻ form — and their full shells make sodium chloride very stable.\n\nGiant ionic structures like sodium chloride are strong, brittle solids that shatter rather than bend.\n\n### Covalent bonding\n\nNon-metal + non-metal. Electrons are **shared**.\n\n> Two hydrogens share one pair of electrons to form H₂, filling each atom\'s shell.\n\nWater is a good example: oxygen shares two pairs, one with each hydrogen, and the bent shape gives water its polarity.\n\n### Metallic bonding\n\nMetal + metal. Outer electrons delocalise and move freely through the structure, which is why metals conduct electricity and can be shaped without breaking.',
          },
          {
            title: 'Balancing Equations',
            durationMinutes: 30,
            content:
              '# Balancing Equations\n\nAn equation is balanced when the same number of each type of atom sits on both sides.\n\n### Example: `H₂ + O₂ → H₂O`\n\n1. Count on the left: 2 H, 2 O. On the right: 2 H, 1 O.\n2. Oxygen is unbalanced. Put a 2 before `H₂O`.\n3. Now: left 2 H, 2 O; right 4 H, 2 O. Hydrogen is unbalanced.\n4. Put a 2 before `H₂`.\n\n$$2H_2 + O_2 \\rightarrow 2H_2O$$\n\nLeft: 4 H, 2 O. Right: 4 H, 2 O. **Balanced.**\n\n### Reaction types to recognise\n\n- **Synthesis**: `A + B → AB`\n- **Decomposition**: `AB → A + B`\n- **Single displacement**: `A + BC → AC + B`\n- **Double displacement**: `AB + CD → AD + CB`\n- **Combustion**: a fuel plus `O₂` producing `CO₂` and `H₂O`\n\n### Important caution\n\nCoefficients tell you **moles**, not mass. Water is 18 g/mol even though it contains 2 g of hydrogen and 16 g of oxygen — 18 g of water contains only about 2 g of hydrogen.',
          },
        ],
        assignment: {
          title: 'Equations & Bonding',
          instructions:
            '1. Balance each equation and name the reaction type:\n   - `Na + Cl₂ → NaCl`\n   - `H₂O₂ → H₂O + O₂`\n   - `Zn + HCl → ZnCl₂ + H₂`\n2. Name the bond type (ionic, covalent, or metallic) formed in each of these: NaCl, H₂O, Fe.\n3. Explain in two or three sentences why ionic compounds are brittle while metals are malleable.',
          points: 100,
        },
      },
    ],
  },
  {
    title: 'Cells & Life Processes',
    slug: 'cells-and-life-processes',
    categorySlug: 'biology',
    instructorEmail: 'instructor4@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 360,
    publishedDaysAgo: 5,
    shortDescription: 'Explore cells, tissues, genetics, and the fundamental processes of living organisms.',
    description:
      'What makes something alive? Start at the cell, compare prokaryotes and eukaryotes, then follow the processes that keep organisms running: respiration, photosynthesis, and inheritance.',
    outcomes: [
      'Compare prokaryotic and eukaryotic cells and their organelles',
      'Explain how cell membranes regulate transport',
      'Describe respiration and photosynthesis and their link',
      'Apply the basics of Mendelian genetics to inheritance problems',
    ],
    modules: [
      {
        title: 'The Cell',
        description: 'The smallest unit of life, and how it is organised.',
        lessons: [
          {
            title: 'Prokaryotes vs Eukaryotes',
            durationMinutes: 30,
            content:
              '# Prokaryotes vs Eukaryotes\n\nAll living things are made of cells. Cells come in two arrangements.\n\n| Feature | Prokaryote | Eukaryote |\n| --- | --- | --- |\n| Nucleus | Absent — DNA free in cytoplasm | Enclosed in a nuclear membrane |\n| Organelles | Few or none | Membrane-bound organelles |\n| Size | 0.1–5 µm | 10–100 µm |\n| DNA | Single circular loop | Multiple linear chromosomes |\n| Examples | Bacteria, archaea | Animals, plants, fungi, protists |\n\n### Why it matters\n\nBecause prokaryotic DNA is not enclosed and they have fewer internal compartments, bacteria divide extremely quickly — which is why antibiotics that target ribosomes work so well. The **ribosome** is the one organelle shared by both, because every cell must make protein.\n\n### Scaling problem\n\nAs a cell grows its volume rises with the cube of its radius, but surface area only with the square. Past a certain size, the membrane cannot exchange nutrients fast enough — which is the main reason **cells stay small** or develop complex shapes like neurons.',
          },
          {
            title: 'Membrane Transport',
            durationMinutes: 30,
            content:
              '# Membrane Transport\n\nThe cell membrane is selectively permeable, built mainly from a phospholipid bilayer with embedded proteins.\n\n### Passive transport — no energy required\n\n- **Diffusion**: particles spread from high to low concentration\n- **Osmosis**: water moves across a membrane from dilute to concentrated solution\n- **Facilitated diffusion**: uses a channel or carrier protein, still passive\n\n### Active transport — energy required\n\nMoving against a concentration gradient costs ATP. This is how root cells absorb nitrate from soil where it is far more dilute than inside the plant.\n\n### Worked example: osmosis in plants\n\nA plant cell in **pure water**: water enters by osmosis, the cytoplasm pushes against the wall, and the cell becomes **turgid** — firm and supported.\n\nA plant cell in **salt water**: water leaves, the cell shrivels and becomes **plasmolysed**, and the plant wilts.',
          },
        ],
        quiz: {
          title: 'Cell Structure Quiz',
          description: 'Test your understanding of cell organisation and transport.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which structure is found in both prokaryotic and eukaryotic cells?',
              points: 1,
              explanation: 'Ribosomes are required by every cell for protein synthesis.',
              options: [
                { text: 'Ribosome', isCorrect: true },
                { text: 'Nucleus', isCorrect: false },
                { text: 'Mitochondrion', isCorrect: false },
                { text: 'Chloroplast', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'A plant cell is placed in pure water. What happens?',
              points: 1,
              explanation:
                'Water enters by osmosis, making the cell turgid as cytoplasm pushes against the wall.',
              options: [
                { text: 'Water enters and the cell becomes turgid', isCorrect: true },
                { text: 'Water leaves and the cell shrivels', isCorrect: false },
                { text: 'Solute enters and the cell swells', isCorrect: false },
                { text: 'Nothing — membranes are fully permeable', isCorrect: false },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: 'Active transport requires energy in the form of ATP.',
              points: 1,
              explanation: 'Correct — moving against a concentration gradient is not spontaneous.',
              options: [
                { text: 'True', isCorrect: true },
                { text: 'False', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        title: 'Life Processes & Genetics',
        description: 'Energy, growth, and inheritance.',
        lessons: [
          {
            title: 'Respiration and Photosynthesis',
            durationMinutes: 30,
            content:
              '# Respiration and Photosynthesis\n\nThese two processes are complementary — each provides what the other needs.\n\n### Photosynthesis (in chloroplasts)\n\n$$6CO_2 + 6H_2O + \\text{light} \\rightarrow C_6H_{12}O_6 + 6O_2$$\n\nLight energy is captured by chlorophyll and stored as chemical energy in glucose.\n\n### Cellular respiration (in mitochondria)\n\n$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{ATP}$$\n\nGlucose is broken down and the released energy is captured as ATP — the cell\'s usable currency.\n\n### The link\n\nThe oxygen plants release is exactly the oxygen respiration needs, and the glucose respiration breaks down is exactly what photosynthesis produces. **Neither process happens in isolation**, which is why plants are net producers of atmospheric oxygen.\n\n### Anaerobic respiration\n\nWithout oxygen, some organisms switch to fermentation, yielding less ATP — 2 per glucose instead of around 30. That shortfall is why food spoils and why bread rises.',
          },
          {
            title: 'Mendelian Genetics',
            durationMinutes: 30,
            content:
              '# Mendelian Genetics\n\nMendel established that characteristics are inherited as discrete units (genes), passed from parents to offspring.\n\n### Key vocabulary\n\n- **Allele**: an alternative version of a gene\n- **Dominant** (shown as a capital letter): expressed whenever present\n- **Recessive** (lowercase): expressed only when two copies are present\n\n### Monohybrid cross\n\nFor eye colour, let `B` = brown and `b` = blue.\n\nCross `Bb × Bb`:\n\n| | B | b |\n| --- | --- | --- |\n| **B** | BB | Bb |\n| **b** | Bb | bb |\n\nRatio: **1 BB : 2 Bb : 1 bb** — 3 brown : 1 blue.\n\n### Worked problem\n\nTwo carriers for cystic fibrosis (`Cc × Cc`) have a child. What is the probability the child is **unaffected**?\n\nFrom the same 1:2:1 ratio, unaffected genotypes are `CC` and `Cc` = **3 out of 4 = 75%**.\n\nCarriers show no symptoms because one copy of the recessive allele is enough for the gene product to work — which is what makes autosomal recessive conditions skip generations.',
          },
        ],
        assignment: {
          title: 'Cells, Processes & Inheritance',
          instructions:
            '1. Name the organelle or process responsible for each: ATP production, photosynthesis, protein synthesis, control of what enters the cell.\n2. Balance the respiration equation and state how many ATP molecules are produced per glucose molecule.\n3. For the cross `Bb × bb`, list all possible offspring genotypes and their ratio.\n4. Explain in two or three sentences why a plant cell in salt water becomes plasmolysed.',
          points: 100,
        },
      },
    ],
  },
  {
    title: 'Computer Science Fundamentals',
    slug: 'computer-science-fundamentals',
    categorySlug: 'computer-science',
    instructorEmail: 'instructor2@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 480,
    publishedDaysAgo: 6,
    shortDescription:
      'Build a strong foundation in computational thinking, algorithms, programming, and digital concepts.',
    description:
      'The ideas underneath every piece of software: how problems are broken down, how data is represented, how machines actually execute instructions, and how algorithms are compared. Programming appears early so the ideas stay concrete.',
    outcomes: [
      'Break a problem down using decomposition, abstraction, and pattern recognition',
      'Explain how data is represented in binary and in number systems',
      'Trace how the CPU executes a program using the fetch-decode-execute cycle',
      'Compare searching and sorting algorithms by complexity',
    ],
    modules: [
      {
        title: 'Computational Thinking',
        description: 'The reasoning skills that sit underneath programming.',
        lessons: [
          {
            title: 'Decomposition & Abstraction',
            durationMinutes: 30,
            content:
              '# Decomposition & Abstraction\n\n### Decomposition\n\nBreak one large problem into smaller sub-problems you can solve individually.\n\n> **Problem:** work out the average mark across five classes.\n> 1. Read the marks.\n> 2. Add them.\n> 3. Divide by 5.\n> 4. Display the result.\n\nEach step is simple, and together they solve something hard. This is also how you split a program into functions.\n\n### Abstraction\n\nKeep the detail you need, hide the detail you do not.\n\nA spreadsheet user types `=AVERAGE(B2:B6)` without caring about the bytes. A `sort()` function hides *how* it sorts.\n\nAbstraction is a judgement: too little and code becomes unmanageable; too much and you cannot tell what anything does.\n\n### Pattern recognition\n\nSpotting that a problem is structurally the same as one you have already solved saves enormous time — most algorithms are variations on a handful of patterns.',
          },
          {
            title: 'Algorithms & Big-O',
            durationMinutes: 35,
            content:
              "# Algorithms & Big-O\n\nAn **algorithm** is a finite, unambiguous sequence of steps that solves a class of problems.\n\n### Complexity: how work grows with input size\n\nBig-O describes how the number of operations grows as the input `n` grows.\n\n| Complexity | Name | Growth |\n| --- | --- | --- |\n| O(1) | Constant | flat — a lookup |\n| O(log n) | Logarithmic | very slow growth — binary search |\n| O(n) | Linear | proportional |\n| O(n log n) | Linearithmic | merge sort |\n| O(n²) | Quadratic | grows fast — bubble sort |\n\n### Comparing two searches\n\nSearch a sorted list of 1,000 items for the value 500:\n\n- **Linear search**: worst case checks 1,000 items\n- **Binary search**: about 10 checks, because each guess halves the range\n\nThat is 1,000 operations versus 10. The difference matters far more at 1,000,000 items.\n\n### Tracing an algorithm\n\nAlways trace by hand on paper before coding. `Binary search` is: compare to the middle — too small, discard the lower half; too large, discard the upper half; repeat.",
          },
        ],
        quiz: {
          title: 'Computational Thinking Quiz',
          description: 'Test your grasp of decomposition and algorithm complexity.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which complexity class best describes bubble sort?',
              points: 1,
              explanation: 'Bubble sort is quadratic, O(n²), because it makes many nested passes.',
              options: [
                { text: 'O(n²)', isCorrect: true },
                { text: 'O(n)', isCorrect: false },
                { text: 'O(log n)', isCorrect: false },
                { text: 'O(1)', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Breaking a large task into smaller sub-problems is called what?',
              points: 1,
              explanation: 'That is decomposition — the first step of computational thinking.',
              options: [
                { text: 'Decomposition', isCorrect: true },
                { text: 'Abstraction', isCorrect: false },
                { text: 'Encapsulation', isCorrect: false },
                { text: 'Debugging', isCorrect: false },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: 'Abstraction means adding every possible detail into a program.',
              points: 1,
              explanation: 'False — abstraction hides unnecessary detail to keep code manageable.',
              options: [
                { text: 'False', isCorrect: true },
                { text: 'True', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        title: 'How Computers Represent & Execute',
        description: 'Data, number systems, and the fetch-decode-execute cycle.',
        lessons: [
          {
            title: 'Data Representation & Number Systems',
            durationMinutes: 35,
            content:
              "# Data Representation & Number Systems\n\nEverything a computer stores is a number, and every number is ultimately stored in **binary** — 0s and 1s — because hardware can reliably distinguish two states.\n\n### Decimal to binary\n\n`13` in binary:\n\n1. `13 ÷ 2 = 6` remainder **1**\n2. `6 ÷ 2 = 3` remainder **0**\n3. `3 ÷ 2 = 1` remainder **1**\n4. `1 ÷ 2 = 0` remainder **1**\n\nRead the remainders upwards: **1101**. Check: `8 + 4 + 0 + 1 = 13` ✓\n\n### Hexadecimal\n\nHexadecimal is simply binary grouped into fours, written with digits 0–9 and letters A–F.\n\n```\nBinary   1101  0110  1011\nHex      D     6     B\n```\n\n`0xD6B` = `13 × 256 + 6 × 16 + 11 = 3328 + 96 + 11 = 3435`\n\nA single hex digit maps to exactly 4 binary digits, so hex is far more readable than raw binary — memory addresses and colour codes are conventionally written this way.\n\n### Text encoding\n\nCharacters map to numbers via **Unicode**: `A` is 65, `a` is 97. UTF-8 stores each character using between 1 and 4 bytes, so `£` takes two bytes while `A` takes one.",
          },
          {
            title: 'The Fetch-Decode-Execute Cycle',
            durationMinutes: 30,
            content:
              '# The Fetch-Decode-Execute Cycle\n\nA CPU runs instructions in a repeating three-stage loop.\n\n1. **Fetch** — read the next instruction from memory into the CPU\n2. **Decode** — work out what operation it is and which registers it needs\n3. **Execute** — perform it, then store the result\n\nThen the cycle repeats for the following instruction.\n\n### Registers and memory\n\n**Registers** are tiny, extremely fast storage inside the CPU, named `AX`, `BX`, `CX`, `DX`. **RAM** holds programs and data but is far slower. Compilers work hard to keep frequently used values in registers.\n\n### Cache\n\nBetween the two sits **cache** — small, fast memory holding recently used data. Its hit rate has a large effect on real performance, because main memory access is comparatively slow.\n\n### Von Neumann bottleneck\n\nInstructions and data share the same memory bus and the same path, so sooner or later the CPU waits on memory no matter how fast it computes. Amdahl\'s law puts a name to the limit: speeding up any single component only yields gains in proportion to how much time that component was actually the bottleneck.\n\n### Clock speed\n\nMeasured in hertz, but **a faster clock does not guarantee faster performance**. A processor doing more work per cycle can outperform a higher-frequency one on the same workload.',
          },
        ],
        assignment: {
          title: 'Representations & Traces',
          instructions:
            '1. Convert 45 to binary and show every division step.\n2. Convert the binary number `1011010` to decimal and to hexadecimal.\n3. Trace the fetch-decode-execute cycle for the statement `total = a + b`, naming what happens at each stage.\n4. Explain in two or three sentences why adding more cache improves performance.',
          points: 100,
        },
      },
    ],
  },
  {
    title: 'Data Analysis Essentials',
    slug: 'data-analysis-essentials',
    categorySlug: 'data-science',
    instructorEmail: 'instructor2@learnova.local',
    level: 'INTERMEDIATE',
    durationMinutes: 420,
    publishedDaysAgo: 10,
    shortDescription:
      'Learn to clean, analyse, and visualise data so you can draw conclusions that hold up.',
    description:
      'A practical introduction to working with data: loading tabular data, cleaning it, exploring distributions, and building charts that make a finding obvious to someone else.',
    outcomes: [
      'Load and inspect tabular data and detect missing values',
      'Compute and interpret summary statistics',
      'Choose an appropriate chart for a question',
      'Write a short, defensible analysis of a dataset',
    ],
    modules: [
      {
        title: 'Working with Data',
        description: 'Loading, cleaning, and exploring a dataset.',
        lessons: [
          {
            title: 'Loading and Inspecting Data',
            durationMinutes: 35,
            content:
              "# Loading and Inspecting Data\n\n```python\nimport pandas as pd\n\ndf = pd.read_csv(\"results.csv\")\nprint(df.head())\nprint(df.shape)\nprint(df.dtypes)\n```\n\n`df.shape` gives `(rows, columns)`; `df.dtypes` reveals each column's type. A column of floats where you expect integers is a strong hint of missing data.\n\n### Missing values\n\n```python\ndf.isna().sum()\n```\n\nThree options: **drop** rows (`df.dropna()`), **fill** with a sensible value (`df.fillna(df[\"score\"].median())`), or **leave and exclude**. Filling with a mean hides skew — prefer the median for numeric data.\n\n### Duplicates\n\n```python\ndf = df.drop_duplicates()\n```\n\nAlways check for duplicates before analysing, since they silently bias every average you compute.",
          },
          {
            title: 'Summary Statistics',
            durationMinutes: 30,
            content:
              "# Summary Statistics\n\n```python\ndf[\"score\"].describe()\n```\n\nThe output gives **count, mean, standard deviation, min, quartiles, and max**.\n\n### Mean vs median\n\n- **Mean** = total ÷ count. Sensitive to outliers — one very high score drags it up.\n- **Median** = the middle value. Robust, so it better describes a typical score in a skewed class.\n\nReport both. If they differ noticeably, the distribution is skewed and the mean alone misleads.\n\n### Standard deviation\n\nMeasures spread. A standard deviation of 12 marks means most scores sit within roughly 12 marks of the mean.\n\n### Correlation is not causation\n\nA high correlation only tells you two quantities move together. Ice-cream sales and sunburn both rise with temperature — one does not cause the other. Always ask what third factor explains both.",
          },
        ],
      },
      {
        title: 'Visualisation',
        description: 'Charts that make a finding obvious.',
        lessons: [
          {
            title: 'Choosing the Right Chart',
            durationMinutes: 30,
            content:
              "# Choosing the Right Chart\n\nMatch the chart to the question.\n\n| Question | Chart |\n| --- | --- |\n| How does one value vary across categories? | Bar chart |\n| How does a value change over time? | Line chart |\n| How are two variables related? | Scatter plot |\n| What is the distribution of one value? | Histogram |\n\n### Rules that prevent bad charts\n\n- **Start the y-axis at zero** for bar charts — otherwise differences look far larger than they are.\n- Label axes with units.\n- Keep one message per chart and put it in the title.\n- Delete anything that is not carrying information: gridlines, 3D effects, decorative colour.\n\n```python\nimport matplotlib.pyplot as plt\n\nplt.bar(subjects, average_scores)\nplt.title(\"Average score by subject\")\nplt.ylabel(\"Average score\")\nplt.show()\n```",
          },
        ],
      },
    ],
  },
  {
    title: 'Build Modern Websites',
    slug: 'build-modern-websites',
    categorySlug: 'web-development',
    instructorEmail: 'instructor@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 480,
    publishedDaysAgo: 12,
    shortDescription:
      'Build responsive, accessible websites with HTML, CSS, and modern layout techniques.',
    description:
      'Learn to build websites that work on any screen and are usable by everyone. Semantic HTML first, then CSS layout including Flexbox and Grid, then a focus on accessibility.',
    outcomes: [
      'Write semantic, accessible HTML structure',
      'Lay out pages with Flexbox and CSS Grid',
      'Make designs responsive without hard-coded breakpoints everywhere',
      'Apply accessibility basics: contrast, focus states, alt text',
    ],
    modules: [
      {
        title: 'Structure & Layout',
        description: 'HTML for meaning, CSS for layout.',
        lessons: [
          {
            title: 'Semantic HTML',
            durationMinutes: 30,
            content:
              "# Semantic HTML\n\nTags such as `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, and `<footer>` carry meaning, not just appearance.\n\nWhy it matters:\n\n- **Screen readers** navigate by landmark, so a `<nav>` lets users jump straight to navigation.\n- **SEO** engines understand structure.\n- **Styling** becomes predictable — `<button>` is keyboard-focusable and behaves correctly, whereas a styled `<div>` is not.\n\n```html\n<main>\n  <article>\n    <h1>Mechanics & Motion</h1>\n    <p>Newton's second law relates force, mass, and acceleration.</p>\n  </article>\n</main>\n```\n\nA `<div>` soup can look identical and be unusable with a keyboard. **Choosing the right element is most of accessibility.**",
          },
          {
            title: 'Flexbox and Grid',
            durationMinutes: 35,
            content:
              "# Flexbox and Grid\n\n### Flexbox — one dimension\n\n```css\n.course-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1.5rem;\n}\n\n.course-card { flex: 1 1 18rem; }\n```\n\n`flex: 1 1 18rem` asks each card to be at least 18rem wide, grow, and shrink. **No media queries needed** — the row reflows on its own.\n\n### Grid — two dimensions\n\n```css\n.subject-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));\n  gap: 1.5rem;\n}\n```\n\n`auto-fill` with `minmax` produces as many equal columns as fit. **This is the responsive layout you should reach for first.**\n\n### Which to use\n\n- Flexbox: navigation bars, a row of cards, centring things\n- Grid: page layouts, card galleries, anything with rows *and* columns\n\n### Centring properly\n\n```css\n.center {\n  display: grid;\n  place-items: center;\n  min-height: 100dvh;\n}\n```",
          },
        ],
        quiz: {
          title: 'Layout Quiz',
          description: 'Test your understanding of semantic HTML and modern layout.',
          passingScore: 70,
          timeLimitMinutes: 10,
          questions: [
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which element should be used for a clickable action?',
              points: 1,
              explanation:
                '`<button>` is keyboard focusable and exposes its role to assistive technology.',
              options: [
                { text: '<button>', isCorrect: true },
                { text: '<div class="btn">', isCorrect: false },
                { text: '<span class="btn">', isCorrect: false },
                { text: '<a href="#">', isCorrect: false },
              ],
            },
            {
              type: 'MULTIPLE_CHOICE',
              prompt: 'Which layout is best suited to a card gallery with rows and columns?',
              points: 1,
              explanation:
                'CSS Grid handles two dimensions, so `auto-fill` with `minmax` reflows cleanly with no media queries.',
              options: [
                { text: 'CSS Grid', isCorrect: true },
                { text: 'Flexbox', isCorrect: false },
                { text: 'Floats', isCorrect: false },
                { text: 'Fixed pixel widths', isCorrect: false },
              ],
            },
            {
              type: 'TRUE_FALSE',
              prompt: 'Alt text should be omitted for purely decorative images.',
              points: 1,
              explanation:
                'Correct for screen reader users, but such images should use empty alt="" rather than no alt attribute.',
              options: [
                { text: 'False', isCorrect: true },
                { text: 'True', isCorrect: false },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    title: 'Business & Management Essentials',
    slug: 'business-and-management-essentials',
    categorySlug: 'business',
    instructorEmail: 'instructor4@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 300,
    publishedDaysAgo: 14,
    shortDescription:
      'Understand how organisations are structured, financed, and run, and how decisions get made.',
    description:
      'A practical grounding in business: organisational structure, financial statements, planning, and the management functions that keep a team moving.',
    outcomes: [
      'Describe common organisational structures and their trade-offs',
      'Read the three core financial statements',
      'Apply planning and decision-making techniques',
      'Communicate effectively in a business context',
    ],
    modules: [
      {
        title: 'How Organisations Work',
        description: 'Structure, people, and money.',
        lessons: [
          {
            title: 'Organisational Structure',
            durationMinutes: 30,
            content:
              "# Organisational Structure\n\nOrganisations divide work in different ways.\n\n### Functional\n\nGrouped by expertise — marketing, finance, operations. Simple and efficient, but silos develop and senior roles become silos themselves.\n\n### Divisional\n\nGrouped by product, region, or customer. Responds better to different markets, at the cost of duplicated functions.\n\n### Matrix\n\nStaff report both to a functional and a project manager. Flexible, but two chains of command can conflict.\n\n### Span of control\n\nHow many people report to one manager. **Wide** spans are flatter and cheaper; **narrow** spans give closer supervision but more management layers.\n\n### Line vs staff authority\n\nManagers have **line authority** — real decision power. Advisers have **staff authority** — advice that may be accepted but is not binding. Confusing the two is a common source of workplace friction.",
          },
          {
            title: 'Reading Financial Statements',
            durationMinutes: 30,
            content:
              "# Reading Financial Statements\n\nThree statements, each answering a different question.\n\n### Income statement — \"Are we profitable?\"\n\nRevenue − costs = profit, over a period.\n\n### Balance sheet — \"What do we own and owe?\"\n\n`Assets = Liabilities + Equity` **at a single moment**. If it does not balance, something is misrecorded.\n\n### Cash flow statement — \"Did money actually move?\"\n\nA profitable business can still fail from running out of cash, because profit and cash are not the same thing. Customers paying 60 days late is the classic cause.\n\n### Liquidity and leverage\n\n- **Liquidity**: can we meet short-term obligations? Current ratio = current assets ÷ current liabilities.\n- **Leverage**: how much debt finances the asset base? High leverage magnifies both gains and losses.\n\n**Worked example:** a shop with £50,000 assets and £40,000 liabilities has £10,000 equity — a 4:1 debt-to-equity ratio, so every owner owns only 20% of the assets.",
          },
        ],
      },
    ],
  },
  {
    title: 'Career Skills & Study Habits',
    slug: 'career-skills-and-study-habits',
    categorySlug: 'career-skills',
    instructorEmail: 'instructor@learnova.local',
    level: 'BEGINNER',
    durationMinutes: 240,
    publishedDaysAgo: 16,
    shortDescription:
      'Build the habits, communication, and interview technique that turn learning into progress.',
    description:
      'Techniques that pay off across every subject: how to plan study time, how to take notes that work, how to write so people understand you, and how to prepare for interviews.',
    outcomes: [
      'Plan study time using spaced and retrieval practice',
      'Take notes you can revise from',
      'Structure a clear written or spoken answer',
      'Prepare for interviews using behavioural examples',
    ],
    modules: [
      {
        title: 'Learning & Communication',
        description: 'Habits and techniques that transfer across every subject.',
        lessons: [
          {
            title: 'Spaced & Retrieval Practice',
            durationMinutes: 30,
            content:
              "# Spaced & Retrieval Practice\n\n### Why rereading fails\n\nRereading feels productive because the material is *familiar*. Familiarity is not memory. **Recognition** is easy; **recall** is what exams test — and only recall builds durable memory.\n\n### Two techniques that work\n\n**Spaced practice** — review at widening intervals: same day, +2 days, +1 week, +1 month. Each successful recall before the memory fades strengthens it for longer.\n\n**Retrieval practice** — close the book and reconstruct the idea from memory, then check. Recall, then verify.\n\n### A simple weekly plan\n\n| Day | Task | Time |\n| --- | --- | --- |\n| Mon | New lesson + 5 flashcards | 40 min |\n| Tue | Retrieval quiz on Mon | 20 min |\n| Thu | New lesson + 5 flashcards | 40 min |\n| Sat | Full mixed review | 60 min |\n| Sun | Rest | — |\n\n### Technique versus effort\n\nPractice with full attention for 25 minutes beats distracted work for three hours. If you cannot state the last thing you learned after a session, it was probably a distraction problem rather than a time problem.",
          },
          {
            title: 'Answering Questions Clearly',
            durationMinutes: 30,
            content:
              "# Answering Questions Clearly\n\n### Structuring any answer\n\n1. **State the point** — the single sentence that answers the question\n2. **Support it** — evidence, an example, a calculation\n3. **Finish** — link back to the question\n\n> **Question:** Why did the cell become turgid?\n> **Weak:** Water went in because of osmosis and then it pushed out.\n> **Strong:** The cell became turgid because water entered by osmosis from the surrounding pure water. The incoming water increased the pressure of the cytoplasm, which pushed against the rigid cell wall and made the cell firm.\n\n### The same structure for interviews\n\nBehavioural questions use **STAR**:\n\n- **Situation** — what was the context?\n- **Task** — what was your responsibility?\n- **Action** — what did *you* specifically do?\n- **Result** — what changed, with a number if you have one?\n\n> **Weak:** *\"I was in a team project.\"*\n> **Strong:** *\"In a four-person team project with a two-week deadline, I was responsible for the analysis section. I built a shared spreadsheet and ran a daily check-in. We submitted on day twelve and received the highest grade in the group.\"*\n\n### The most common mistake\n\nSaying \"we\" throughout. Interviewers are listening for **\"I\"** — what you personally did.",
          },
        ],
      },
    ],
  },
];
