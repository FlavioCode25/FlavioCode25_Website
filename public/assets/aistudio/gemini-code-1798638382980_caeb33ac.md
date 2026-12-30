Build a modern, responsive, single-page developer portfolio website designed to serve as a GitHub Pages presentation site for Flavio (@FlavioCode25), an aspiring Data Scientist and Mobile/Kotlin Developer.

### 1. Visual Identity & Color Palette
Use a dark-mode-first developer aesthetic ("Midnight IDE" theme) accented by signature colors from Android, Kotlin, and Python:
- **Backgrounds:** Deep slate/charcoal (`#0F172A` primary background, `#1E293B` elevated cards and code blocks).
- **Text:** Crisp off-white (`#F8FAFC`) for headings, soft slate (`#94A3B8`) for body text.
- **Brand Accents:**
  - **Kotlin:** Purple-to-orange/pink gradient (`#7F52FF` to `#F88909`) for primary CTAs, hero highlights, and Kotlin badges.
  - **Android:** Android Green (`#3DDC84`) for mobile development tags, status indicators ("Open to opportunities"), and active hover states.
  - **Python:** Python Blue (`#3776AB`) and Yellow (`#FFD43B`) for data science badges, charts/data accents, and secondary highlights.
- **Typography:** Clean geometric sans-serif (`Inter` or `Plus Jakarta Sans`) for UI text paired with a developer monospace font (`JetBrains Mono` or `Fira Code`) for code snippets, tags, and technical headers.

### 2. Layout & Sections

#### A. Sticky Navigation Bar
- **Left:** Brand logo/handle `FlavioCode25` styled like a terminal prompt or Kotlin tag.
- **Right:** Smooth-scroll links (`About`, `Skills`, `Code Profile`, `Content`, `Connect`) + a primary button linking to GitHub (`https://github.com/FlavioCode25`).

#### B. Hero Section
- **Greeting Badge:** Pill badge with an Android-green dot: `Hi there, I'm Flavio! 👋`
- **Headline:** "Aspiring Data Scientist & Kotlin Software Developer"
- **Subheadline:** "Building data-driven solutions with Python, SQL, and Machine Learning, while crafting cross-platform applications with Kotlin & Android."
- **Primary Actions:** 
  - Button 1 (Kotlin gradient): "Explore GitHub (@FlavioCode25)" -> `https://github.com/FlavioCode25`
  - Button 2 (Outlined): "Watch Flavio Code on YouTube" -> `https://www.youtube.com/@FlavioCode`

#### C. About Me & Dual-Track Focus (2-Column Grid)
- **Narrative Bio:** Present my story clearly: *"Hello! I am Flavio, and I am currently on my journey to become a Data Analyst and Software Developer. I love Data Science and creating data-driven solutions using databases, statistics, and data analysis, alongside tools like Machine Learning and Artificial Intelligence. On the software development side, I am aiming to specialize in Kotlin—exploring not just Android development, but every possible application of this versatile language, including mobile, web, desktop, backend, and more. I also enjoy sharing my learning process on YouTube through my channel, Flavio Code. In this GitHub profile, you will find repositories of my coding projects and learning materials."*
- **Focus Cards (Side-by-side or stacked next to bio):**
  - **Card 1 (Data Science & Analytics - Python Blue/Yellow accent):** Highlight Data Analysis, Data Science, Data Engineering, Statistics, Databases, ML & AI.
  - **Card 2 (Software & Mobile Dev - Android Green/Kotlin Purple accent):** Highlight Android Development, Kotlin Multiplatform (Mobile, Web, Desktop, Backend).

#### D. Interactive "About Me in Kotlin" Code Showcase
- Create an IDE-style window (with macOS-style window dots, file tab `Developer.kt`, and a working "Copy Code" button + "Run `main()`" interactive button that displays the console output `Welcome to Flavio's GitHub Profile!`).
- Display the exact Kotlin snippet with proper syntax highlighting:
```kotlin
data class Developer(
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
        linkedIn = "[https://www.linkedin.com/in/flaviogarces](https://www.linkedin.com/in/flaviogarces)",
        youtube = "[https://www.youtube.com/@FlavioCode](https://www.youtube.com/@FlavioCode)",
        github = "[https://github.com/FlavioCode25](https://github.com/FlavioCode25)"
    )

    println("Welcome to ${flavioCode25.name}'s GitHub Profile!")
}