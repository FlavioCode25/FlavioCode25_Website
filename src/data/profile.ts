export const PROFILE = {
  handle: 'FlavioCode25',
  name: 'Flavio',
  fullName: 'Flavio Garces',
  greeting: "Hi there, I'm Flavio! 👋",
  headline: 'Aspiring Data Scientist & Kotlin Software Developer',
  subheadline:
    'Building data-driven solutions with Python, SQL, and Machine Learning, while crafting cross-platform applications with Kotlin & Android.',
  githubUrl: 'https://github.com/FlavioCode25',
  linkedinUrl: 'https://www.linkedin.com/in/flaviogarces/',
  linkedinCodeUrl: 'https://www.linkedin.com/in/flaviogarces',
  youtubeUrl: 'https://www.youtube.com/@FlavioCode',
  youtubeChannel: 'Flavio Code',
  bio: 'Hello! I am Flavio, and I am currently on my journey to become a Data Analyst and Software Developer. I love Data Science and creating data-driven solutions using databases, statistics, and data analysis, alongside tools like Machine Learning and Artificial Intelligence. On the software development side, I am aiming to specialize in Kotlin—exploring not just Android development, but every possible application of this versatile language, including mobile, web, desktop, backend, and more. I also enjoy sharing my learning process on YouTube through my channel, Flavio Code. In this GitHub profile, you will find repositories of my coding projects and learning materials.',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Code Profile', href: '#code-profile' },
  { label: 'Content', href: '#content' },
  { label: 'Connect', href: '#connect' },
] as const;

export const KOTLIN_RAW_CODE = `data class Developer(
    val name: String,
    val programmingLanguages: List<String>,
    val areasOfExpertise: List<String>,
    val linkedIn: String,
    val youtube: String,
    val github: String
)

fun main() {
    val flavioCode25 = Developer(
        name = "Flavio",
        programmingLanguages = listOf("Python", "Kotlin", "SQL"),
        areasOfExpertise = listOf(
            "Data Analysis",
            "Data Science",
            "Data Engineering",
            "Android Development",
            "Kotlin Multiplatform"
        ),
        linkedIn = "https://www.linkedin.com/in/flaviogarces",
        youtube = "https://www.youtube.com/@FlavioCode",
        github = "https://github.com/FlavioCode25"
    )

    println("Welcome to \${flavioCode25.name}'s GitHub Profile!")
}`;

export type SkillCategoryKey = 'all' | 'languages' | 'data' | 'mobile';

export interface SkillGroup {
  id: Exclude<SkillCategoryKey, 'all'>;
  title: string;
  description: string;
  accent: 'kotlin' | 'python' | 'android';
  skills: Array<{
    name: string;
    detail: string;
    tone: 'python' | 'kotlin' | 'android' | 'sql';
  }>;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Core Languages',
    description: 'Primary languages powering my data pipelines, database queries, and cross-platform software.',
    accent: 'kotlin',
    skills: [
      { name: 'Python', detail: 'Analytics, ML & scripting', tone: 'python' },
      { name: 'Kotlin', detail: 'Android & multiplatform apps', tone: 'kotlin' },
      { name: 'SQL', detail: 'Queries, joins & schema design', tone: 'sql' },
    ],
  },
  {
    id: 'data',
    title: 'Data & AI',
    description: 'Turning raw datasets into clear insights, statistical models, and reliable data foundations.',
    accent: 'python',
    skills: [
      { name: 'Data Analysis', detail: 'Exploratory analysis & storytelling', tone: 'python' },
      { name: 'Data Science', detail: 'End-to-end modeling workflows', tone: 'python' },
      { name: 'Data Engineering', detail: 'Pipelines & structured data flow', tone: 'python' },
      { name: 'Statistics', detail: 'Inference, probability & testing', tone: 'python' },
      { name: 'Machine Learning', detail: 'Supervised & unsupervised models', tone: 'python' },
      { name: 'Artificial Intelligence', detail: 'Applied intelligent systems', tone: 'python' },
      { name: 'Relational Databases', detail: 'Normalization & query tuning', tone: 'sql' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile & Multiplatform',
    description: 'Exploring Kotlin beyond Android across mobile, web, desktop, and backend targets.',
    accent: 'android',
    skills: [
      { name: 'Android Development', detail: 'Native mobile architecture & UI', tone: 'android' },
      {
        name: 'Kotlin Multiplatform',
        detail: 'Shared logic across Mobile, Web, Desktop & Backend',
        tone: 'kotlin',
      },
      { name: 'Mobile & Desktop UI', detail: 'Clean responsive client interfaces', tone: 'android' },
      { name: 'Web & Backend Services', detail: 'Versatile Kotlin server & web targets', tone: 'kotlin' },
    ],
  },
];

export interface RepoCardItem {
  id: string;
  title: string;
  track: string;
  description: string;
  stack: string[];
  accent: 'python' | 'kotlin' | 'sql';
  href: string;
  actionLabel: string;
}

export const FEATURED_REPOS: RepoCardItem[] = [
  {
    id: 'data-ml-notebooks',
    title: 'Data Analysis & ML Notebooks',
    track: 'Data Science Track',
    description:
      'Exploratory notebooks, statistical analysis walkthroughs, and Machine Learning experiments built while solving real-world datasets.',
    stack: ['Python', 'Statistics', 'Machine Learning'],
    accent: 'python',
    href: 'https://github.com/FlavioCode25',
    actionLabel: 'Browse on GitHub',
  },
  {
    id: 'kotlin-android-projects',
    title: 'Kotlin & Android Projects',
    track: 'Software & Mobile Track',
    description:
      'Hands-on Android applications and Kotlin Multiplatform practice repositories spanning mobile, desktop, web, and backend concepts.',
    stack: ['Kotlin', 'Android', 'Multiplatform'],
    accent: 'kotlin',
    href: 'https://github.com/FlavioCode25',
    actionLabel: 'Browse on GitHub',
  },
  {
    id: 'sql-database-materials',
    title: 'SQL & Database Learning Materials',
    track: 'Data Engineering Track',
    description:
      'Structured study notes, relational schema exercises, and practical SQL query collections created alongside my learning journey.',
    stack: ['SQL', 'Databases', 'Data Engineering'],
    accent: 'sql',
    href: 'https://github.com/FlavioCode25',
    actionLabel: 'Browse on GitHub',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@FlavioCode25',
    description: 'Explore repositories, code exercises, and upcoming data & Kotlin projects.',
    href: PROFILE.githubUrl,
    accent: 'kotlin' as const,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Flavio Garces',
    description: 'Connect professionally and follow my journey into data science and software engineering.',
    href: PROFILE.linkedinUrl,
    accent: 'python' as const,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'Flavio Code',
    description: 'Watch coding tutorials, data science explanations, and development study sessions.',
    href: PROFILE.youtubeUrl,
    accent: 'android' as const,
  },
];
