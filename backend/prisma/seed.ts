import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ── Badges ──────────────────────────────────────────────────────────────
  const badges = await Promise.all([
    prisma.badge.upsert({ where: { id: 'badge-streak-7' }, update: {}, create: { id: 'badge-streak-7', name: '7-Day Streak', description: 'Logged in 7 days in a row', icon: '🔥', condition: '7_day_streak' } }),
    prisma.badge.upsert({ where: { id: 'badge-streak-30' }, update: {}, create: { id: 'badge-streak-30', name: '30-Day Streak', description: 'Logged in 30 days in a row', icon: '⚡', condition: '30_day_streak' } }),
    prisma.badge.upsert({ where: { id: 'badge-first-course' }, update: {}, create: { id: 'badge-first-course', name: 'First Steps', description: 'Completed your first course', icon: '🎓', condition: 'first_course' } }),
    prisma.badge.upsert({ where: { id: 'badge-quiz-master' }, update: {}, create: { id: 'badge-quiz-master', name: 'Quiz Master', description: 'Passed 10 quizzes', icon: '🧠', condition: 'quiz_master' } }),
    prisma.badge.upsert({ where: { id: 'badge-speed-learner' }, update: {}, create: { id: 'badge-speed-learner', name: 'Speed Learner', description: 'Completed 3 courses in a week', icon: '🚀', condition: 'speed_learner' } }),
  ]);
  console.log(`✅ ${badges.length} badges seeded`);

  // ── Skills ───────────────────────────────────────────────────────────────
  const webFund = await prisma.skill.upsert({ where: { id: 'skill-web-fund' }, update: {}, create: { id: 'skill-web-fund', name: 'Web Fundamentals', description: 'HTML, CSS & the basics of the web', icon: '🌐', color: '#6366f1' } });
  const jsFund = await prisma.skill.upsert({ where: { id: 'skill-js' }, update: {}, create: { id: 'skill-js', name: 'JavaScript', description: 'Core JS concepts & ES6+', icon: '⚡', color: '#f59e0b' } });
  const reactFund = await prisma.skill.upsert({ where: { id: 'skill-react' }, update: {}, create: { id: 'skill-react', name: 'React', description: 'Build UIs with React & hooks', icon: '⚛️', color: '#06b6d4' } });
  const nextjsFund = await prisma.skill.upsert({ where: { id: 'skill-nextjs' }, update: {}, create: { id: 'skill-nextjs', name: 'Next.js', description: 'Full-stack React framework', icon: '▲', color: '#8b5cf6' } });
  const pyFund = await prisma.skill.upsert({ where: { id: 'skill-python' }, update: {}, create: { id: 'skill-python', name: 'Python Basics', description: 'Python fundamentals & syntax', icon: '🐍', color: '#10b981' } });
  const pyOop = await prisma.skill.upsert({ where: { id: 'skill-py-oop' }, update: {}, create: { id: 'skill-py-oop', name: 'Python OOP', description: 'Object-oriented programming in Python', icon: '🔷', color: '#3b82f6' } });
  const ds = await prisma.skill.upsert({ where: { id: 'skill-ds' }, update: {}, create: { id: 'skill-ds', name: 'Data Structures', description: 'Arrays, trees, graphs & algorithms', icon: '🌲', color: '#ef4444' } });
  console.log('✅ Skills seeded');

  // ── Skill Prerequisites ──────────────────────────────────────────────────
  const prereqs = [
    { skillId: jsFund.id, prereqId: webFund.id },
    { skillId: reactFund.id, prereqId: jsFund.id },
    { skillId: nextjsFund.id, prereqId: reactFund.id },
    { skillId: pyOop.id, prereqId: pyFund.id },
    { skillId: ds.id, prereqId: pyOop.id },
  ];
  for (const p of prereqs) {
    await prisma.skillPrereq.upsert({ where: { skillId_prereqId: p }, update: {}, create: p });
  }
  console.log('✅ Skill prerequisites seeded');

  // ── Admin User ───────────────────────────────────────────────────────────
  const adminHash = await bcrypt.hash('Admin@123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@skillup.com' },
    update: {},
    create: { email: 'admin@skillup.com', passwordHash: adminHash, name: 'SkillUp Admin', role: 'ADMIN', skillTags: [] },
  });
  await prisma.loginStreak.upsert({ where: { userId: admin.id }, update: {}, create: { userId: admin.id } });
  console.log('✅ Admin user: admin@skillup.com / Admin@123456');

  // ── Sample Courses ────────────────────────────────────────────────────────
  const courses = [
    { id: 'course-web-fund-1', title: 'HTML & CSS Mastery', description: 'Learn HTML5 semantics and modern CSS3 including Flexbox and Grid.', skillId: webFund.id, difficulty: 'Beginner', duration: 90, isPublished: true },
    { id: 'course-js-1', title: 'JavaScript Essentials', description: 'Master core JavaScript: variables, functions, closures, async/await.', skillId: jsFund.id, difficulty: 'Beginner', duration: 120, isPublished: true },
    { id: 'course-react-1', title: 'React for Beginners', description: 'Build modern UIs with React hooks, state management, and component patterns.', skillId: reactFund.id, difficulty: 'Intermediate', duration: 150, isPublished: true },
    { id: 'course-nextjs-1', title: 'Full-Stack with Next.js', description: 'Server components, API routes, and deployment with Next.js 14.', skillId: nextjsFund.id, difficulty: 'Advanced', duration: 180, isPublished: true },
    { id: 'course-py-1', title: 'Python From Scratch', description: 'Start coding in Python: syntax, data types, control flow, and functions.', skillId: pyFund.id, difficulty: 'Beginner', duration: 100, isPublished: true },
    { id: 'course-py-oop-1', title: 'Python OOP Deep Dive', description: 'Classes, inheritance, dunder methods, and design patterns in Python.', skillId: pyOop.id, difficulty: 'Intermediate', duration: 120, isPublished: true },
    { id: 'course-ds-1', title: 'Data Structures & Algorithms', description: 'Arrays, linked lists, trees, graphs, and Big-O analysis.', skillId: ds.id, difficulty: 'Advanced', duration: 200, isPublished: true },
  ];

  for (const c of courses) {
    await prisma.course.upsert({ where: { id: c.id }, update: {}, create: c });
  }
  console.log('✅ Courses seeded');

  // ── Sessions + Quizzes for HTML/CSS course ────────────────────────────────
  const sessions = [
    {
      id: 'sess-web-1', courseId: 'course-web-fund-1', title: 'Introduction to HTML5', order: 1,
      youtubeUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
      content: [
        { type: 'text', value: '# Introduction to HTML5\n\nHTML (HyperText Markup Language) is the foundation of every web page. In this session, we cover semantic HTML5 elements.' },
        { type: 'code', language: 'html', value: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My First Page</title>\n</head>\n<body>\n  <header>\n    <nav>...</nav>\n  </header>\n  <main>\n    <article>\n      <h1>Hello World</h1>\n      <p>This is a paragraph.</p>\n    </article>\n  </main>\n  <footer>...</footer>\n</body>\n</html>' },
        { type: 'text', value: '## Key Semantic Elements\n\n- `<header>` - Page header\n- `<nav>` - Navigation links\n- `<main>` - Main content area\n- `<article>` - Self-contained content\n- `<footer>` - Page footer' },
      ]
    },
    {
      id: 'sess-web-2', courseId: 'course-web-fund-1', title: 'CSS Flexbox & Grid', order: 2,
      youtubeUrl: 'https://www.youtube.com/watch?v=phWxA89Dy94',
      content: [
        { type: 'text', value: '# CSS Flexbox & Grid\n\nModern CSS layout is driven by Flexbox and Grid. Here\'s how to use them.' },
        { type: 'code', language: 'css', value: '.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n\n.grid-layout {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem;\n}' },
        { type: 'text', value: '## When to Use Which\n\n- **Flexbox**: One-dimensional layouts (rows or columns)\n- **Grid**: Two-dimensional layouts (rows AND columns)' },
      ]
    },
  ];

  for (const s of sessions) {
    await prisma.session.upsert({ where: { id: s.id }, update: {}, create: s });
  }

  // Quizzes
  const quiz1 = await prisma.quiz.upsert({ where: { id: 'quiz-web-1' }, update: {}, create: { id: 'quiz-web-1', sessionId: 'sess-web-1' } });
  const quiz2 = await prisma.quiz.upsert({ where: { id: 'quiz-web-2' }, update: {}, create: { id: 'quiz-web-2', sessionId: 'sess-web-2' } });

  const questions = [
    { quizId: quiz1.id, text: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High Text Machine Language', 'Hyper Transfer Machine Language', 'HyperText Machine Language'], correctIndex: 0, explanation: 'HTML stands for HyperText Markup Language.' },
    { quizId: quiz1.id, text: 'Which element is used for the main content of a page?', options: ['<div>', '<section>', '<main>', '<body>'], correctIndex: 2, explanation: 'The <main> element represents the main content area.' },
    { quizId: quiz1.id, text: 'Which HTML element is self-contained content?', options: ['<section>', '<article>', '<aside>', '<div>'], correctIndex: 1, explanation: '<article> is for self-contained content like blog posts.' },
    { quizId: quiz1.id, text: 'What attribute is required on the <html> tag for accessibility?', options: ['charset', 'lang', 'dir', 'id'], correctIndex: 1, explanation: 'The lang attribute helps screen readers pronounce content correctly.' },
    { quizId: quiz1.id, text: 'Which DOCTYPE declaration is correct for HTML5?', options: ['<!DOCTYPE HTML PUBLIC>', '<!DOCTYPE html>', '<DOCTYPE html>', '<?html>'], correctIndex: 1, explanation: '<!DOCTYPE html> is the simple HTML5 doctype declaration.' },
    { quizId: quiz2.id, text: 'Which CSS property starts a flex container?', options: ['flex: 1', 'display: flex', 'position: flex', 'layout: flex'], correctIndex: 1, explanation: 'display: flex makes an element a flex container.' },
    { quizId: quiz2.id, text: 'What does justify-content do in flexbox?', options: ['Aligns items on cross axis', 'Sets flex direction', 'Aligns items on main axis', 'Sets item size'], correctIndex: 2, explanation: 'justify-content aligns flex children along the main axis.' },
    { quizId: quiz2.id, text: 'How do you create 3 equal columns in CSS Grid?', options: ['grid-template-columns: auto auto auto', 'grid-template-columns: repeat(3, 1fr)', 'grid-columns: 3', 'display: grid-3'], correctIndex: 1, explanation: 'repeat(3, 1fr) creates 3 equal fractional columns.' },
    { quizId: quiz2.id, text: 'Which is best for a navbar layout?', options: ['Grid', 'Flexbox', 'Float', 'Position'], correctIndex: 1, explanation: 'Flexbox is ideal for one-dimensional navbar layouts.' },
    { quizId: quiz2.id, text: 'What does gap do in CSS Grid?', options: ['Adds padding inside cells', 'Sets space between rows and columns', 'Aligns content', 'Sets grid size'], correctIndex: 1, explanation: 'gap sets the space between grid rows and columns.' },
  ];

  for (const q of questions) {
    await prisma.question.create({ data: q }).catch(() => {});
  }

  // Exam questions for HTML course
  const examQs = [
    { courseId: 'course-web-fund-1', text: 'Which semantic tag wraps page navigation?', options: ['<nav>', '<menu>', '<header>', '<ul>'], correctIndex: 0 },
    { courseId: 'course-web-fund-1', text: 'CSS Grid is best for?', options: ['1D layouts', '2D layouts', 'Animations', 'Text styling'], correctIndex: 1 },
    { courseId: 'course-web-fund-1', text: 'What does "fr" unit mean in CSS Grid?', options: ['Frame ratio', 'Fractional unit', 'Fixed row', 'Font ratio'], correctIndex: 1 },
    { courseId: 'course-web-fund-1', text: 'Which property aligns flex items vertically?', options: ['justify-content', 'align-content', 'align-items', 'flex-align'], correctIndex: 2 },
    { courseId: 'course-web-fund-1', text: 'What HTML5 element represents a standalone piece of content?', options: ['<section>', '<div>', '<article>', '<span>'], correctIndex: 2 },
  ];

  for (const eq of examQs) {
    await prisma.examQuestion.create({ data: eq }).catch(() => {});
  }

  // ── Machine Learning Specialisation ──────────────────────────────────────
  const mlSkill = await prisma.skill.upsert({
    where: { id: 'skill-ml' },
    update: {},
    create: {
      id: 'skill-ml',
      name: 'Machine Learning',
      description: 'Supervised, unsupervised learning & neural networks',
      icon: '🤖',
      color: '#a855f7',
    },
  });

  // ML prereq: Python OOP
  await prisma.skillPrereq.upsert({
    where: { skillId_prereqId: { skillId: mlSkill.id, prereqId: pyOop.id } },
    update: {},
    create: { skillId: mlSkill.id, prereqId: pyOop.id },
  });

  await prisma.course.upsert({
    where: { id: 'course-ml-1' },
    update: {},
    create: {
      id: 'course-ml-1',
      title: 'Machine Learning Specialisation',
      description: 'Master the fundamentals of machine learning with Andrew Ng — from linear regression and gradient descent to neural networks and beyond.',
      skillId: mlSkill.id,
      difficulty: 'Intermediate',
      duration: 240,
      isPublished: true,
    },
  });

  const mlSessions = [
    {
      id: 'sess-ml-1',
      courseId: 'course-ml-1',
      title: 'Supervised Learning & Linear Regression',
      order: 1,
      youtubeUrl: 'https://youtu.be/vStJoetOxJg?list=PLkDaE6sCZn6FNC6YRfRQc_FbeQrF8BwGI',
      content: [
        { type: 'text', value: '# Supervised Learning & Linear Regression\n\nIn this session, we explore the foundations of machine learning: supervised learning. You will learn how to train a linear regression model to predict continuous outcomes such as house prices.\n\n## What is Supervised Learning?\nSupervised learning involves training a model on labelled data — each training example comes with the correct answer. The model learns a mapping from input features (X) to output labels (y).\n\n## Linear Regression\nLinear regression models the relationship between a dependent variable y and one or more independent variables X using a straight line:\n\n  ŷ = wx + b\n\n- **w** (weight): slope of the line\n- **b** (bias): y-intercept\n\n## Cost Function (MSE)\nWe measure how well our model fits the data using the Mean Squared Error:\n\n  J(w, b) = (1/2m) Σ (ŷ⁽ⁱ⁾ - y⁽ⁱ⁾)²\n\nMinimising J(w, b) gives us the best-fitting line.' },
        { type: 'code', language: 'python', value: 'import numpy as np\n\ndef compute_cost(X, y, w, b):\n    m = len(y)\n    predictions = X * w + b\n    cost = (1 / (2 * m)) * np.sum((predictions - y) ** 2)\n    return cost\n\nX_train = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\ny_train = np.array([300, 500, 700, 900, 1100])\n\nw, b = 200, 100\nprint(f"Cost: {compute_cost(X_train, y_train, w, b):.2f}")' },
        { type: 'text', value: '## Key Takeaways\n- Supervised learning requires labelled training data.\n- Linear regression predicts continuous values.\n- The cost function measures model error — we minimise it during training.' },
      ],
    },
    {
      id: 'sess-ml-2',
      courseId: 'course-ml-1',
      title: 'Gradient Descent & Model Training',
      order: 2,
      youtubeUrl: 'https://youtu.be/wiNXzydta4c?list=PLkDaE6sCZn6FNC6YRfRQc_FbeQrF8BwGI',
      content: [
        { type: 'text', value: '# Gradient Descent & Model Training\n\nGradient descent is the algorithm that trains your model — it iteratively updates the weights to minimise the cost function.\n\n## The Algorithm\nRepeat until convergence:\n\n  w := w - α · (∂J/∂w)\n  b := b - α · (∂J/∂b)\n\n- **α (alpha)**: learning rate — controls the step size\n- **∂J/∂w**: partial derivative of cost with respect to w\n\n## Choosing the Learning Rate\n- Too large: overshoots and diverges\n- Too small: converges very slowly\n- Just right: smooth descent to the minimum.' },
        { type: 'code', language: 'python', value: 'import numpy as np\n\ndef gradient_descent(X, y, w, b, alpha, num_iters):\n    m = len(y)\n    for i in range(num_iters):\n        predictions = X * w + b\n        dw = (1 / m) * np.sum((predictions - y) * X)\n        db = (1 / m) * np.sum(predictions - y)\n        w -= alpha * dw\n        b -= alpha * db\n    return w, b\n\nX = np.array([1.0, 2.0, 3.0, 4.0, 5.0])\ny = np.array([300, 500, 700, 900, 1100])\nw_final, b_final = gradient_descent(X, y, 0, 0, alpha=0.01, num_iters=1000)\nprint(f"Trained w={w_final:.2f}, b={b_final:.2f}")' },
        { type: 'text', value: '## Key Takeaways\n- Gradient descent minimises the cost function iteratively.\n- The learning rate α is a critical hyperparameter.\n- Always monitor the cost curve — it should decrease each iteration.' },
      ],
    },
  ];

  for (const s of mlSessions) {
    await prisma.session.upsert({ where: { id: s.id }, update: {}, create: s });
  }

  const mlQuiz1 = await prisma.quiz.upsert({ where: { id: 'quiz-ml-1' }, update: {}, create: { id: 'quiz-ml-1', sessionId: 'sess-ml-1' } });
  const mlQuiz2 = await prisma.quiz.upsert({ where: { id: 'quiz-ml-2' }, update: {}, create: { id: 'quiz-ml-2', sessionId: 'sess-ml-2' } });

  const mlQuizQs = [
    { quizId: mlQuiz1.id, text: 'Which type of ML uses labelled training data?', options: ['Unsupervised Learning', 'Reinforcement Learning', 'Supervised Learning', 'Self-supervised Learning'], correctIndex: 2, explanation: 'Supervised learning trains on labelled input-output pairs.' },
    { quizId: mlQuiz1.id, text: 'In linear regression ŷ = wx + b, what does "b" represent?', options: ['Weight', 'Bias (intercept)', 'Learning rate', 'Cost'], correctIndex: 1, explanation: 'b is the bias term — the y-intercept of the line.' },
    { quizId: mlQuiz1.id, text: 'What does the cost function measure?', options: ['Model speed', 'Model error / fit quality', 'Training data size', 'Number of parameters'], correctIndex: 1, explanation: 'The cost function quantifies how far predictions are from true labels.' },
    { quizId: mlQuiz1.id, text: 'Which cost function is standard for linear regression?', options: ['Cross-entropy', 'Hinge loss', 'Mean Squared Error', 'KL Divergence'], correctIndex: 2, explanation: 'MSE = (1/2m) Σ (ŷ - y)² is the standard cost for linear regression.' },
    { quizId: mlQuiz1.id, text: 'What is the goal of training a linear regression model?', options: ['Maximise the cost', 'Minimise the cost', 'Maximise the weights', 'Minimise the features'], correctIndex: 1, explanation: 'Training minimises the cost function to find the best-fitting line.' },
    { quizId: mlQuiz2.id, text: 'What does the learning rate α control?', options: ['Number of training examples', 'Size of each parameter update step', 'Number of iterations', 'Shape of the cost function'], correctIndex: 1, explanation: 'α controls how large each gradient descent step is.' },
    { quizId: mlQuiz2.id, text: 'What happens if the learning rate is too large?', options: ['Converges slowly', 'Nothing changes', 'Overshoots and may diverge', 'Gradient becomes zero'], correctIndex: 2, explanation: 'A too-large α causes oscillation or divergence.' },
    { quizId: mlQuiz2.id, text: 'In gradient descent, how are parameters updated?', options: ['w += α · ∂J/∂w', 'w -= α · ∂J/∂w', 'w *= α · ∂J/∂w', 'w /= α · ∂J/∂w'], correctIndex: 1, explanation: 'We subtract the scaled gradient to move toward the minimum.' },
    { quizId: mlQuiz2.id, text: 'Batch gradient descent uses how many examples per update?', options: ['One random example', 'A mini-batch', 'All training examples', 'Half the dataset'], correctIndex: 2, explanation: 'Batch GD uses the entire dataset to compute gradients per step.' },
    { quizId: mlQuiz2.id, text: 'How do you know gradient descent is converging?', options: ['Cost increases each iteration', 'Cost decreases each iteration', 'Weights become zero', 'Learning rate increases'], correctIndex: 1, explanation: 'A decreasing cost curve confirms convergence.' },
  ];

  for (const q of mlQuizQs) {
    await prisma.question.create({ data: q }).catch(() => {});
  }

  const mlExamQs = [
    { courseId: 'course-ml-1', text: 'What distinguishes supervised from unsupervised learning?', options: ['Supervised uses labels, unsupervised does not', 'Unsupervised uses labels, supervised does not', 'Both require labels', 'Neither requires labels'], correctIndex: 0, explanation: 'Supervised uses labelled data; unsupervised discovers patterns without labels.' },
    { courseId: 'course-ml-1', text: 'In J(w,b) = (1/2m) Σ (ŷ-y)², what is "m"?', options: ['Number of features', 'Number of training examples', 'Model weight', 'Learning rate'], correctIndex: 1, explanation: 'm is the number of training examples used to normalise the cost.' },
    { courseId: 'course-ml-1', text: 'Which of the following is a learned parameter (not a hyperparameter)?', options: ['Learning rate', 'Number of iterations', 'Model weights w', 'Batch size'], correctIndex: 2, explanation: 'Model weights are learned during training; others are set by the developer.' },
    { courseId: 'course-ml-1', text: 'What problem occurs when α is set too small?', options: ['Divergence', 'Overfitting', 'Very slow convergence', 'Underfitting'], correctIndex: 2, explanation: 'A too-small learning rate causes tiny steps and very slow convergence.' },
    { courseId: 'course-ml-1', text: 'Linear regression predicts which type of output?', options: ['Categorical classes', 'Continuous values', 'Binary labels only', 'Probability distributions'], correctIndex: 1, explanation: 'Linear regression predicts continuous numeric values.' },
  ];

  for (const eq of mlExamQs) {
    await prisma.examQuestion.create({ data: eq }).catch(() => {});
  }

  console.log('✅ Machine Learning Specialisation course seeded');
  console.log('✅ Sessions, quizzes & exam questions seeded');
  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

