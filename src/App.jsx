import { useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  RotateCcw,
  Map,
  BarChart3,
  NotebookPen,
  Target,
  Plus,
  Check,
  Clock,
  Flame,
  Search,
  Trash2,
  ExternalLink,
  X,
  ChevronRight,
  Zap,
  CircleHelp,
  Brain,
  Trophy,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './App.css';

const TOPICS = [
  'Arrays',
  'Strings',
  'Searching',
  'Sorting',
  'Hashing',
  'Two Pointers',
  'Sliding Window',
  'Recursion',
  'Linked Lists',
  'Stacks',
  'Queues',
  'Trees',
  'Binary Search Trees',
  'Heaps',
  'Graphs',
  'Dynamic Programming',
  'Greedy',
  'Backtracking',
];

const INTERVALS = [1, 3, 7, 14];

const SEED_QUESTIONS = [
  [
    'Two Sum',
    'Arrays',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/two-sum/',
  ],
  [
    'Best Time to Buy and Sell Stock',
    'Arrays',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
  ],
  [
    'Contains Duplicate',
    'Arrays',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/contains-duplicate/',
  ],
  [
    'Maximum Subarray',
    'Arrays',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/maximum-subarray/',
  ],
  [
    'Product of Array Except Self',
    'Arrays',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/product-of-array-except-self/',
  ],
  [
    'Valid Anagram',
    'Strings',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/valid-anagram/',
  ],
  [
    'Valid Palindrome',
    'Two Pointers',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/valid-palindrome/',
  ],
  [
    '3Sum',
    'Two Pointers',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/3sum/',
  ],
  [
    'Longest Substring Without Repeating Characters',
    'Sliding Window',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
  ],
  [
    'Binary Search',
    'Searching',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/binary-search/',
  ],
  [
    'Search in Rotated Sorted Array',
    'Searching',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/search-in-rotated-sorted-array/',
  ],
  [
    'Merge Intervals',
    'Sorting',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/merge-intervals/',
  ],
  [
    'Reverse Linked List',
    'Linked Lists',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/reverse-linked-list/',
  ],
  [
    'Linked List Cycle',
    'Linked Lists',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/linked-list-cycle/',
  ],
  [
    'Valid Parentheses',
    'Stacks',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/valid-parentheses/',
  ],
  [
    'Implement Queue using Stacks',
    'Queues',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/implement-queue-using-stacks/',
  ],
  [
    'Maximum Depth of Binary Tree',
    'Trees',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
  ],
  [
    'Invert Binary Tree',
    'Trees',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/invert-binary-tree/',
  ],
  [
    'Number of Islands',
    'Graphs',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/number-of-islands/',
  ],
  [
    'Climbing Stairs',
    'Dynamic Programming',
    'Easy',
    'LeetCode',
    'https://leetcode.com/problems/climbing-stairs/',
  ],
  [
    'Coin Change',
    'Dynamic Programming',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/coin-change/',
  ],
  [
    'Jump Game',
    'Greedy',
    'Medium',
    'LeetCode',
    'https://leetcode.com/problems/jump-game/',
  ],
];

const uid = () => Date.now() + Math.random();
const localDate = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};
const shiftDate = (date, days) => {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + days);
  return localDate(d);
};
const read = (key, fallback) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
};

const seedQuestions = SEED_QUESTIONS.map((q, i) => ({
  id: i + 1,
  title: q[0],
  topic: q[1],
  difficulty: q[2],
  company: q[3],
  link: q[4],
  status: 'Not Started',
}));

const nav = [
  ['Overview', LayoutDashboard],
  ['Question Bank', BookOpen],
  ['Daily Practice', Target],
  ['Weekly Planner', CalendarDays],
  ['Smart Revision', RotateCcw],
  ['Topic Roadmap', Map],
  ['Analytics', BarChart3],
  ['Notes', NotebookPen],
];

function App() {
  const [page, setPage] = useState('Overview');
  const [questions, setQuestions] = useState(() =>
    read('flow_questions', seedQuestions),
  );
  const [revisions, setRevisions] = useState(() => read('flow_revisions', []));
  const [planner, setPlanner] = useState(() => read('flow_planner', []));
  const [tasks, setTasks] = useState(() => read('flow_tasks', []));
  const [notes, setNotes] = useState(() => read('flow_notes', []));
  const [goal, setGoal] = useState(() => read('flow_goal', 3));
  const [filterTopic, setFilterTopic] = useState('All');
  const [filterDifficulty, setFilterDifficulty] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState('');
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    topic: 'Arrays',
    difficulty: 'Easy',
    company: 'General',
    link: '',
  });
  const [newTask, setNewTask] = useState('');
  const [newPlan, setNewPlan] = useState({
    day: 'Monday',
    topic: 'Arrays',
    goal: 'Solve 3 problems',
  });
  const [newNote, setNewNote] = useState({ title: '', body: '' });
  const [selectedWeek, setSelectedWeek] = useState('This week');

  const today = localDate();

  useEffect(
    () => localStorage.setItem('flow_questions', JSON.stringify(questions)),
    [questions],
  );
  useEffect(
    () => localStorage.setItem('flow_revisions', JSON.stringify(revisions)),
    [revisions],
  );
  useEffect(
    () => localStorage.setItem('flow_planner', JSON.stringify(planner)),
    [planner],
  );
  useEffect(
    () => localStorage.setItem('flow_tasks', JSON.stringify(tasks)),
    [tasks],
  );
  useEffect(
    () => localStorage.setItem('flow_notes', JSON.stringify(notes)),
    [notes],
  );
  useEffect(
    () => localStorage.setItem('flow_goal', JSON.stringify(goal)),
    [goal],
  );

  const solved = questions.filter((q) => q.status === 'Solved').length;
  const attempted = questions.filter((q) => q.status === 'Attempted').length;
  const pendingRevisions = revisions.filter((r) => r.due <= today);
  const completedToday = tasks.filter((t) => t.date === today && t.done).length;
  const todayTasks = tasks.filter((t) => t.date === today);
  const dailyProgress = Math.min(
    100,
    Math.round((completedToday / Math.max(1, goal)) * 100),
  );

  const filteredQuestions = useMemo(
    () =>
      questions.filter(
        (q) =>
          (filterTopic === 'All' || q.topic === filterTopic) &&
          (filterDifficulty === 'All' || q.difficulty === filterDifficulty) &&
          (filterStatus === 'All' || q.status === filterStatus) &&
          q.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [questions, filterTopic, filterDifficulty, filterStatus, search],
  );

  const topicData = TOPICS.map((topic) => ({
    topic,
    total: questions.filter((q) => q.topic === topic).length,
    solved: questions.filter((q) => q.topic === topic && q.status === 'Solved')
      .length,
  }));

  const readiness = questions.length
    ? Math.round((solved / questions.length) * 100)
    : 0;

  function addQuestion(e) {
    e.preventDefault();
    if (!newQuestion.title.trim()) return;
    setQuestions((old) => [
      ...old,
      { ...newQuestion, id: uid(), status: 'Not Started' },
    ]);
    setNewQuestion({
      title: '',
      topic: 'Arrays',
      difficulty: 'Easy',
      company: 'General',
      link: '',
    });
    setModal('');
  }

  function changeQuestionStatus(id, status) {
    const question = questions.find((q) => q.id === id);
    setQuestions((old) => old.map((q) => (q.id === id ? { ...q, status } : q)));

    if (
      status === 'Solved' &&
      question &&
      !revisions.some((r) => r.questionId === id)
    ) {
      setRevisions((old) => [
        ...old,
        {
          id: uid(),
          questionId: id,
          title: question.title,
          topic: question.topic,
          step: 0,
          due: shiftDate(today, 1),
          lastReviewed: today,
        },
      ]);
    }
  }

  function deleteQuestion(id) {
    setQuestions((old) => old.filter((q) => q.id !== id));
  }

  function reviewRevision(id, result) {
    setRevisions((old) =>
      old.map((r) => {
        if (r.id !== id) return r;
        const nextStep =
          result === 'Again' ? 0 : Math.min(r.step + 1, INTERVALS.length - 1);
        return {
          ...r,
          step: nextStep,
          due: shiftDate(today, INTERVALS[nextStep]),
          lastReviewed: today,
        };
      }),
    );
  }

  function addTask(e) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((old) => [
      ...old,
      { id: uid(), title: newTask, date: today, done: false },
    ]);
    setNewTask('');
  }

  function addPlan(e) {
    e.preventDefault();
    setPlanner((old) => [...old, { ...newPlan, id: uid(), done: false }]);
  }

  function addNote(e) {
    e.preventDefault();
    if (!newNote.title.trim() || !newNote.body.trim()) return;
    setNotes((old) => [{ ...newNote, id: uid() }, ...old]);
    setNewNote({ title: '', body: '' });
  }

  function toggleTask(id) {
    setTasks((old) =>
      old.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function togglePlan(id) {
    setPlanner((old) =>
      old.map((p) => (p.id === id ? { ...p, done: !p.done } : p)),
    );
  }

  function resetData() {
    if (!window.confirm('Reset all your DSAFlow data? This cannot be undone.'))
      return;
    [
      'flow_questions',
      'flow_revisions',
      'flow_planner',
      'flow_tasks',
      'flow_notes',
      'flow_goal',
    ].forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  }

  const chartData = topicData.filter((t) => t.total > 0);
  const dueRevisions = pendingRevisions.sort((a, b) =>
    a.due.localeCompare(b.due),
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-mark">D</div>
          <div>
            <b>
              DSA<span>FLOW</span>
            </b>
            <small>INTERVIEW PREP</small>
          </div>
        </div>
        <div className="nav-caption">MENU</div>
        <nav className="navigation">
          {nav.map(([name, Icon]) => (
            <button
              key={name}
              className={page === name ? 'nav-link active' : 'nav-link'}
              onClick={() => setPage(name)}
            >
              <Icon size={18} />
              <span>{name}</span>
              {name === 'Smart Revision' && pendingRevisions.length > 0 && (
                <i>{pendingRevisions.length}</i>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="side-goal">
            <div className="side-goal-head">
              <span>DAILY TARGET</span>
              <Target size={15} />
            </div>
            <h2>
              {completedToday}/{goal}
            </h2>
            <div className="progress">
              <div style={{ width: `${dailyProgress}%` }} />
            </div>
            <small>{dailyProgress}% of your goal completed</small>
          </div>
          <button className="reset-button" onClick={resetData}>
            <Trash2 size={14} /> Reset all data
          </button>
          <div className="user-profile">
            <div className="avatar">B</div>
            <div>
              <b>My Preparation</b>
              <small>Future Developer</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="top-header">
          <div>
            <span>Workspace</span>
            <ChevronRight size={14} />
            <b>{page}</b>
          </div>
          <div className="header-right">
            <span className="online-dot" /> Your progress is saved locally{' '}
            <div className="avatar small-avatar">B</div>
          </div>
        </header>

        {page === 'Overview' && (
          <section className="content">
            <div className="hero">
              <div>
                <span className="eyebrow">
                  YOUR INTERVIEW PREPARATION COMMAND CENTER
                </span>
                <h1>
                  Make every day count. <span>⚡</span>
                </h1>
                <p>
                  Practice consistently. Revise intelligently. Become
                  interview-ready.
                </p>
                <div className="hero-date">
                  {new Date().toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
              </div>
              <div className="hero-symbol">
                <Brain size={65} />
                <small>THINK · SOLVE · REPEAT</small>
              </div>
            </div>

            <div className="stats-grid">
              <Stat
                icon={<BookOpen />}
                label="Problems solved"
                value={solved}
                note={`${attempted} attempted`}
              />
              <Stat
                icon={<RotateCcw />}
                label="Revisions due"
                value={pendingRevisions.length}
                note="Concepts to revisit"
              />
              <Stat
                icon={<Flame />}
                label="Today's progress"
                value={`${dailyProgress}%`}
                note={`${completedToday} tasks completed`}
              />
              <Stat
                icon={<Trophy />}
                label="Interview readiness"
                value={`${readiness}%`}
                note="Based on question bank"
              />
            </div>

            <div className="section-title">
              <div>
                <h2>Today's preparation</h2>
                <p>Your daily targets and activities.</p>
              </div>
              <button
                className="outline-button"
                onClick={() => setPage('Daily Practice')}
              >
                Manage tasks <ChevronRight size={14} />
              </button>
            </div>
            <div className="dashboard-grid">
              <div className="panel daily-panel">
                <div className="panel-title">
                  <h3>Daily checklist</h3>
                  <span className="soft-tag">
                    {completedToday}/{todayTasks.length} done
                  </span>
                </div>
                <form className="quick-add" onSubmit={addTask}>
                  <input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add today's study task..."
                  />
                  <button aria-label="Add task">
                    <Plus size={18} />
                  </button>
                </form>
                {todayTasks.map((t) => (
                  <Task key={t.id} task={t} toggle={toggleTask} />
                ))}
                {todayTasks.length === 0 && (
                  <Empty text="Add your first study task for today." />
                )}
              </div>
              <div className="panel target-panel">
                <div className="panel-title">
                  <h3>Daily problem target</h3>
                  <Target size={18} />
                </div>
                <div className="target-number">
                  {completedToday}
                  <span> / {goal}</span>
                </div>
                <p>Tasks completed today</p>
                <div className="progress large">
                  <div style={{ width: `${dailyProgress}%` }} />
                </div>
                <label>Set your daily target</label>
                <div className="goal-control">
                  <button onClick={() => setGoal((g) => Math.max(1, g - 1))}>
                    −
                  </button>
                  <strong>{goal}</strong>
                  <button onClick={() => setGoal((g) => Math.min(20, g + 1))}>
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="section-title">
              <div>
                <h2>Revision alerts</h2>
                <p>Do not let previously learned concepts fade away.</p>
              </div>
              <button
                className="outline-button"
                onClick={() => setPage('Smart Revision')}
              >
                Open revision <ChevronRight size={14} />
              </button>
            </div>
            <div className="panel revision-preview">
              {dueRevisions.slice(0, 4).map((r) => (
                <div className="revision-item" key={r.id}>
                  <div className="revision-icon">
                    <RotateCcw size={17} />
                  </div>
                  <div className="grow">
                    <b>{r.title}</b>
                    <small>
                      {r.topic} · {r.due < today ? 'Overdue' : 'Due today'}
                    </small>
                  </div>
                  <span className="due-label">Review now</span>
                </div>
              ))}
              {dueRevisions.length === 0 && (
                <Empty text="No revisions due. Great work!" />
              )}
            </div>
          </section>
        )}

        {page === 'Question Bank' && (
          <section className="content">
            <PageTitle
              title="DSA Question Bank"
              subtitle="Build your problem-solving foundation, one question at a time."
              action={
                <button
                  className="primary-button"
                  onClick={() => setModal('question')}
                >
                  <Plus size={16} /> Add question
                </button>
              }
            />
            <div className="stats-grid compact">
              <Stat
                label="Total questions"
                value={questions.length}
                icon={<BookOpen />}
              />
              <Stat label="Solved" value={solved} icon={<Check />} />
              <Stat label="Attempted" value={attempted} icon={<Clock />} />
              <Stat
                label="Not started"
                value={
                  questions.filter((q) => q.status === 'Not Started').length
                }
                icon={<CircleHelp />}
              />
            </div>
            <div className="panel bank-panel">
              <div className="filters">
                <div className="search-box">
                  <Search size={16} />
                  <input
                    placeholder="Search questions..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <select
                  value={filterTopic}
                  onChange={(e) => setFilterTopic(e.target.value)}
                >
                  <option>All</option>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                >
                  <option>All</option>
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option>All</option>
                  <option>Not Started</option>
                  <option>Attempted</option>
                  <option>Solved</option>
                </select>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>QUESTION</th>
                      <th>TOPIC</th>
                      <th>LEVEL</th>
                      <th>STATUS</th>
                      <th>RESOURCE</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQuestions.map((q) => (
                      <tr key={q.id}>
                        <td>
                          <b>{q.title}</b>
                          <small>{q.company}</small>
                        </td>
                        <td>{q.topic}</td>
                        <td>
                          <Difficulty value={q.difficulty} />
                        </td>
                        <td>
                          <select
                            className="status-select"
                            value={q.status}
                            onChange={(e) =>
                              changeQuestionStatus(q.id, e.target.value)
                            }
                          >
                            <option>Not Started</option>
                            <option>Attempted</option>
                            <option>Solved</option>
                          </select>
                        </td>
                        <td>
                          {q.link ? (
                            <a
                              href={q.link}
                              target="_blank"
                              rel="noreferrer"
                              className="resource-link"
                            >
                              Open <ExternalLink size={12} />
                            </a>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td>
                          <button
                            className="icon-button"
                            onClick={() => deleteQuestion(q.id)}
                            title="Delete"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredQuestions.length === 0 && (
                  <Empty text="No matching questions found." />
                )}
              </div>
            </div>
          </section>
        )}

        {page === 'Daily Practice' && (
          <section className="content">
            <PageTitle
              title="Daily Practice"
              subtitle="A focused daily checklist helps you build a strong routine."
            />
            <div className="stats-grid compact">
              <Stat
                label="Today's tasks"
                value={todayTasks.length}
                icon={<Target />}
              />
              <Stat label="Completed" value={completedToday} icon={<Check />} />
              <Stat
                label="Remaining"
                value={todayTasks.filter((t) => !t.done).length}
                icon={<Clock />}
              />
              <Stat label="Daily goal" value={goal} icon={<Trophy />} />
            </div>
            <div className="panel daily-panel">
              <div className="panel-title">
                <h3>Today's checklist</h3>
                <span className="soft-tag">{today}</span>
              </div>
              <form className="quick-add" onSubmit={addTask}>
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Example: Solve 2 array problems"
                />
                <button>
                  <Plus size={18} />
                </button>
              </form>
              {todayTasks.map((t) => (
                <Task
                  key={t.id}
                  task={t}
                  toggle={toggleTask}
                  remove={() =>
                    setTasks((old) => old.filter((x) => x.id !== t.id))
                  }
                />
              ))}
              {todayTasks.length === 0 && (
                <Empty text="Start by adding your first task." />
              )}
            </div>
          </section>
        )}

        {page === 'Weekly Planner' && (
          <section className="content">
            <PageTitle
              title="Weekly Study Planner"
              subtitle="Give every day a purpose. Plan your preparation in advance."
            />
            <form className="panel planner-form" onSubmit={addPlan}>
              <div>
                <label>Day</label>
                <select
                  value={newPlan.day}
                  onChange={(e) =>
                    setNewPlan({ ...newPlan, day: e.target.value })
                  }
                >
                  {[
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday',
                  ].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Topic</label>
                <select
                  value={newPlan.topic}
                  onChange={(e) =>
                    setNewPlan({ ...newPlan, topic: e.target.value })
                  }
                >
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="plan-goal">
                <label>Target</label>
                <input
                  value={newPlan.goal}
                  onChange={(e) =>
                    setNewPlan({ ...newPlan, goal: e.target.value })
                  }
                  placeholder="Solve 3 problems"
                />
              </div>
              <button className="primary-button">
                <Plus size={16} /> Add plan
              </button>
            </form>
            <div className="week-grid">
              {[
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
              ].map((day) => (
                <div className="panel day-card" key={day}>
                  <div className="day-heading">
                    <b>{day}</b>
                    <span>
                      {planner.filter((p) => p.day === day && p.done).length}/
                      {planner.filter((p) => p.day === day).length}
                    </span>
                  </div>
                  {planner
                    .filter((p) => p.day === day)
                    .map((p) => (
                      <div className="plan-item" key={p.id}>
                        <button
                          className={
                            p.done ? 'mini-check checked' : 'mini-check'
                          }
                          onClick={() => togglePlan(p.id)}
                        >
                          {p.done ? '✓' : ''}
                        </button>
                        <div>
                          <b>{p.topic}</b>
                          <small>{p.goal}</small>
                        </div>
                        <button
                          className="icon-button"
                          onClick={() =>
                            setPlanner((old) =>
                              old.filter((x) => x.id !== p.id),
                            )
                          }
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  {planner.filter((p) => p.day === day).length === 0 && (
                    <small className="muted">No plans yet</small>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'Smart Revision' && (
          <section className="content">
            <PageTitle
              title="Smart Revision Center"
              subtitle="Spaced repetition helps you remember concepts for longer."
            />
            <div className="revision-explainer">
              <div className="revision-icon big">
                <Brain size={24} />
              </div>
              <div>
                <b>Your revision cycle</b>
                <p>
                  After marking a problem solved, it enters your revision queue
                  automatically.
                </p>
                <div className="intervals">
                  {INTERVALS.map((n, i) => (
                    <span key={n}>
                      {n} day{i ? 's' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="stats-grid compact">
              <Stat
                label="Total scheduled"
                value={revisions.length}
                icon={<RotateCcw />}
              />
              <Stat
                label="Due now"
                value={pendingRevisions.length}
                icon={<Clock />}
              />
              <Stat
                label="Up next"
                value={revisions.filter((r) => r.due > today).length}
                icon={<CalendarDays />}
              />
              <Stat
                label="Mastered cycles"
                value={revisions.filter((r) => r.step === 3).length}
                icon={<Trophy />}
              />
            </div>
            <div className="section-title">
              <div>
                <h2>Due for revision</h2>
                <p>Review each problem and rate your recall.</p>
              </div>
            </div>
            <div className="revision-list">
              {dueRevisions.map((r) => (
                <div className="panel revision-card" key={r.id}>
                  <div className="revision-icon">
                    <RotateCcw />
                  </div>
                  <div className="grow">
                    <b>{r.title}</b>
                    <small>
                      {r.topic} · {r.due < today ? 'Overdue' : 'Due today'} ·
                      Cycle {r.step + 1}/4
                    </small>
                    <div className="cycle-track">
                      {INTERVALS.map((n, i) => (
                        <span
                          className={i <= r.step ? 'cycle-active' : ''}
                          key={n}
                        >
                          {n}d
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="review-actions">
                    <button
                      className="again-button"
                      onClick={() => reviewRevision(r.id, 'Again')}
                    >
                      Again
                    </button>
                    <button
                      className="good-button"
                      onClick={() => reviewRevision(r.id, 'Good')}
                    >
                      Got it ✓
                    </button>
                  </div>
                </div>
              ))}
              {dueRevisions.length === 0 && (
                <div className="panel">
                  <Empty text="Nothing due today. Solve a problem and it will appear here for revision." />
                </div>
              )}
            </div>
            <div className="section-title">
              <div>
                <h2>Upcoming revisions</h2>
                <p>Your future revision schedule.</p>
              </div>
            </div>
            <div className="panel revision-preview">
              {revisions
                .filter((r) => r.due > today)
                .sort((a, b) => a.due.localeCompare(b.due))
                .map((r) => (
                  <div className="revision-item" key={r.id}>
                    <div className="revision-icon">
                      <CalendarDays size={17} />
                    </div>
                    <div className="grow">
                      <b>{r.title}</b>
                      <small>{r.topic}</small>
                    </div>
                    <span className="due-label">{r.due}</span>
                  </div>
                ))}
              {revisions.filter((r) => r.due > today).length === 0 && (
                <Empty text="No upcoming revisions yet." />
              )}
            </div>
          </section>
        )}

        {page === 'Topic Roadmap' && (
          <section className="content">
            <PageTitle
              title="DSA Topic Roadmap"
              subtitle="Follow the learning path from fundamentals to advanced problem solving."
            />
            <div className="roadmap-banner">
              <div>
                <small>QUESTION BANK COMPLETION</small>
                <h2>{readiness}%</h2>
                <p>
                  {solved} of {questions.length} questions solved
                </p>
              </div>
              <div className="roadmap-progress">
                <div style={{ width: `${readiness}%` }} />
              </div>
            </div>
            <div className="topic-grid">
              {topicData.map((t, i) => (
                <div className="panel topic-card" key={t.topic}>
                  <div className="topic-index">
                    MODULE {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3>{t.topic}</h3>
                  <p>
                    {t.solved} / {t.total} questions solved
                  </p>
                  <div className="progress">
                    <div
                      style={{
                        width: `${t.total ? (t.solved / t.total) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <div className="topic-foot">
                    <span>
                      {t.total ? Math.round((t.solved / t.total) * 100) : 0}%
                      complete
                    </span>
                    <button
                      onClick={() => {
                        setFilterTopic(t.topic);
                        setPage('Question Bank');
                      }}
                    >
                      Practice <ChevronRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'Analytics' && (
          <section className="content">
            <PageTitle
              title="Performance Analytics"
              subtitle="Understand your progress and identify topics that need more attention."
            />
            <div className="stats-grid compact">
              <Stat
                label="Total questions"
                value={questions.length}
                icon={<BookOpen />}
              />
              <Stat label="Solved" value={solved} icon={<Check />} />
              <Stat label="Attempted" value={attempted} icon={<Clock />} />
              <Stat
                label="Readiness"
                value={`${readiness}%`}
                icon={<Trophy />}
              />
            </div>
            <div className="analytics-grid">
              <div className="panel chart-panel">
                <h3>Topic-wise problem solving</h3>
                <p>Compare solved questions across topics.</p>
                <div className="chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#293044" />
                      <XAxis
                        dataKey="topic"
                        tick={{ fill: '#9299ad', fontSize: 10 }}
                        interval={0}
                        angle={-25}
                        textAnchor="end"
                        height={65}
                      />
                      <YAxis
                        tick={{ fill: '#9299ad', fontSize: 10 }}
                        allowDecimals={false}
                      />
                      <Tooltip
                        contentStyle={{
                          background: '#171c2b',
                          border: '1px solid #333b50',
                          borderRadius: 8,
                        }}
                      />
                      <Bar
                        dataKey="solved"
                        fill="#9678ff"
                        radius={[5, 5, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="panel chart-panel">
                <h3>Question status</h3>
                <p>Distribution of your question bank.</p>
                <div className="chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Solved', value: solved },
                          { name: 'Attempted', value: attempted },
                          {
                            name: 'Not Started',
                            value: questions.length - solved - attempted,
                          },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={90}
                        paddingAngle={4}
                      >
                        {['#43d6a0', '#f0b65e', '#6e7790'].map((c) => (
                          <Cell key={c} fill={c} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: '#171c2b',
                          border: '1px solid #333b50',
                          borderRadius: 8,
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="legend">
                  <span>● Solved</span>
                  <span>● Attempted</span>
                  <span>● Not started</span>
                </div>
              </div>
            </div>
            <div className="panel weakness-panel">
              <h3>Topics needing attention</h3>
              <p>Start with topics where you haven't solved any questions.</p>
              {topicData
                .filter((t) => t.total > 0)
                .sort(
                  (a, b) =>
                    a.solved / Math.max(1, a.total) -
                    b.solved / Math.max(1, b.total),
                )
                .slice(0, 5)
                .map((t) => (
                  <div className="weak-row" key={t.topic}>
                    <b>{t.topic}</b>
                    <div className="progress">
                      <div
                        style={{ width: `${(t.solved / t.total) * 100}%` }}
                      />
                    </div>
                    <span>
                      {t.solved}/{t.total}
                    </span>
                    <button
                      onClick={() => {
                        setFilterTopic(t.topic);
                        setPage('Question Bank');
                      }}
                    >
                      Practice
                    </button>
                  </div>
                ))}
              {chartData.length === 0 && (
                <Empty text="Add questions to see your topic analytics." />
              )}
            </div>
          </section>
        )}

        {page === 'Notes' && (
          <section className="content">
            <PageTitle
              title="My DSA Notes"
              subtitle="Save patterns, approaches, time complexities and interview tips."
            />
            <form className="panel note-form" onSubmit={addNote}>
              <input
                placeholder="Note title"
                value={newNote.title}
                onChange={(e) =>
                  setNewNote({ ...newNote, title: e.target.value })
                }
                required
              />
              <textarea
                placeholder="Write your concept, approach, time complexity, or key takeaway..."
                value={newNote.body}
                onChange={(e) =>
                  setNewNote({ ...newNote, body: e.target.value })
                }
                required
              />
              <button className="primary-button">
                <Plus size={15} /> Save note
              </button>
            </form>
            <div className="notes-grid">
              {notes.map((n) => (
                <div className="panel note-card" key={n.id}>
                  <div className="note-head">
                    <NotebookPen size={17} />
                    <button
                      className="icon-button"
                      onClick={() =>
                        setNotes((old) => old.filter((x) => x.id !== n.id))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <h3>{n.title}</h3>
                  <p>{n.body}</p>
                </div>
              ))}
            </div>
            {notes.length === 0 && (
              <div className="panel">
                <Empty text="Your personal DSA notes will appear here." />
              </div>
            )}
          </section>
        )}

        <footer className="footer">
          DSAFLOW · Your consistency is your competitive advantage.
        </footer>
      </main>

      {modal === 'question' && (
        <div className="modal-backdrop" onClick={() => setModal('')}>
          <form
            className="modal"
            onSubmit={addQuestion}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>Add a question</h2>
                <p>Add your own interview practice question.</p>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setModal('')}
              >
                <X />
              </button>
            </div>
            <label>Question title</label>
            <input
              required
              value={newQuestion.title}
              onChange={(e) =>
                setNewQuestion({ ...newQuestion, title: e.target.value })
              }
              placeholder="Enter question name"
            />
            <label>Topic</label>
            <select
              value={newQuestion.topic}
              onChange={(e) =>
                setNewQuestion({ ...newQuestion, topic: e.target.value })
              }
            >
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <label>Difficulty</label>
            <select
              value={newQuestion.difficulty}
              onChange={(e) =>
                setNewQuestion({ ...newQuestion, difficulty: e.target.value })
              }
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
            <label>Company / Source</label>
            <input
              value={newQuestion.company}
              onChange={(e) =>
                setNewQuestion({ ...newQuestion, company: e.target.value })
              }
              placeholder="e.g. TCS, Infosys, LeetCode"
            />
            <label>Problem URL</label>
            <input
              value={newQuestion.link}
              onChange={(e) =>
                setNewQuestion({ ...newQuestion, link: e.target.value })
              }
              placeholder="https://..."
            />
            <button className="primary-button full-button">
              Add to question bank
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Stat({ icon, label, value, note }) {
  return (
    <div className="panel stat-card">
      <div className="stat-icon">{icon}</div>
      <small>{label}</small>
      <h2>{value}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}
function PageTitle({ title, subtitle, action }) {
  return (
    <div className="page-title">
      <div>
        <span className="eyebrow">YOUR WORKSPACE</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
function Task({ task, toggle, remove }) {
  return (
    <div className="task-line">
      <button
        className={task.done ? 'task-check done' : 'task-check'}
        onClick={() => toggle(task.id)}
      >
        {task.done ? <Check size={13} /> : null}
      </button>
      <span className={task.done ? 'task-done' : 'task-name'}>
        {task.title}
      </span>
      {remove && (
        <button className="icon-button" onClick={remove}>
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
}
function Difficulty({ value }) {
  return <span className={`difficulty ${value.toLowerCase()}`}>{value}</span>;
}
function Empty({ text }) {
  return (
    <div className="empty">
      <CircleHelp size={23} />
      <p>{text}</p>
    </div>
  );
}

export default App;
