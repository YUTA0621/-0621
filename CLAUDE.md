# CLAUDE.md - AI Assistant Guide for -0621 Repository

## Repository Overview

**Repository Name:** -0621
**Type:** Personal Technical Learning Journal
**Primary Language:** Japanese (日本語)
**Purpose:** Documentation repository for tracking daily technical learning progress, focused on Git, GitHub, and Markdown skills development.

**Owner's Learning Goals:**
- Practice GitHub operations and Git version control
- Learn Markdown syntax and documentation formatting
- Maintain daily learning records
- Summarize knowledge in own words

---

## Repository Structure

```
-0621/
├── README.md                    # Main project overview and latest progress
├── github-learning.md           # GitHub-specific learning documentation
├── daily-notes/                 # Directory for dated learning entries
│   └── YYYY-MM-DD.md           # Daily study logs (ISO date format)
├── CLAUDE.md                    # This file - AI assistant guide
└── .git/                        # Git repository metadata
```

### Directory Purposes

- **Root Level:** Core documentation files (README, topic-specific learning files)
- **daily-notes/:** Chronological daily learning logs organized by date
- **Future Expansion:** May include additional topic-specific directories as learning progresses

---

## File Naming Conventions

### Strict Conventions to Follow

1. **Daily Notes:** `daily-notes/YYYY-MM-DD.md` (ISO 8601 date format)
   - Example: `daily-notes/2025-10-30.md`
   - Always use 4-digit year, 2-digit month, 2-digit day
   - Use hyphens as separators

2. **Topic Files:** `topic-learning.md` (kebab-case)
   - Example: `github-learning.md`
   - Use lowercase, hyphens for multi-word topics
   - End with `-learning.md` for learning topic files

3. **All Files:** Use `.md` extension exclusively
   - This is a documentation-only repository
   - No code files expected

---

## Content Structure Standards

### Required Sections for Daily Notes

Every daily note file should follow this structure:

```markdown
# YYYY年MM月DD日の学習記録

## 今日やったこと
- Bullet point list of activities

## 感想
Brief reflection on the day's learning

## 次にやること
- Action items for next session (optional)
```

### Required Sections for Topic Learning Files

Topic-specific files (like `github-learning.md`) should use:

```markdown
# [Topic]学習記録

## YYYY年MM月DD日

### 今日やったこと
- Specific activities related to this topic

### 学んだ用語
- **用語名**: 説明文
- **Term**: Definition

### 感想
Reflections on learning this topic

### 次にやること
- Next steps and future learning goals
```

### README.md Structure

The README should maintain these sections:
- Repository title and description
- このリポジトリについて (About this repository)
- 学習中のテーマ (Learning themes)
- 目標 (Goals)
- Latest progress update with date (e.g., "YYYY年MM月DD日の進捗")

---

## Language Guidelines

### Primary Language: Japanese

- **All documentation content:** Write in Japanese
- **Commit messages:** Use Japanese for consistency with existing history
- **Technical terms:** Use Japanese when available, English technical terms in katakana when appropriate
  - Example: リポジトリ (repository), コミット (commit), Markdown

### Markdown Formatting

Use standard Markdown syntax:
- `#` for H1 headings
- `##` for H2 headings
- `###` for H3 headings
- `-` for bullet points
- `**bold**` for emphasis on key terms
- Maintain clean heading hierarchy (don't skip levels)

---

## Git Workflow and Conventions

### Commit Message Style

**Pattern:** Japanese descriptive messages explaining what was added/updated

**Examples from history:**
```
✓ 2025年11月2日の進捗を追加
✓ GitHub学習記録を追加
✓ Create 2025-10-30.md
✓ Update README.md
```

**Guidelines:**
- Use Japanese verbs: 追加 (add), 更新 (update), 作成 (create), 修正 (fix)
- Be specific about what was changed
- Include dates when adding dated content
- Keep messages concise but descriptive

### Branching Strategy

- **Development Branch:** `claude/claude-md-*` pattern for AI assistant work
- **Main Branch:** For stable, reviewed content
- Always develop on feature branches before merging

### Commit Workflow for AI Assistants

When making changes:

1. **Create new content** using Write tool
2. **Stage changes:** `git add <files>`
3. **Commit with Japanese message:** `git commit -m "Japanese message here"`
4. **Push to feature branch:** `git push -u origin <branch-name>`

Example workflow:
```bash
git add daily-notes/2025-11-16.md
git commit -m "2025年11月16日の学習記録を追加"
git push -u origin claude/claude-md-mi1c7orct5slu83f-01M87vEPTEtAJU3Eq1XY99b4
```

---

## Common Operations for AI Assistants

### Adding a New Daily Note

1. Create file: `daily-notes/YYYY-MM-DD.md` (use current date)
2. Use daily note template structure
3. Write content in Japanese
4. Commit with message: `YYYY年MM月DD日の学習記録を追加`

### Updating README Progress

1. Read current README.md
2. Update the latest progress section with new date
3. Add bullet points of recent activities
4. Commit with message: `README更新: YYYY年MM月DD日の進捗`

### Creating a New Topic Learning File

1. Name file: `[topic]-learning.md` (e.g., `git-learning.md`)
2. Use topic learning template structure
3. Date the first entry
4. Commit with message: `[Topic]学習記録を追加`

---

## Key Conventions and Patterns

### Date Formatting

- **In filenames:** `YYYY-MM-DD` (e.g., `2025-10-30`)
- **In content headings:** `YYYY年MM月DD日` (e.g., `2025年10月30日`)
- Always use Japanese date format (年月日) in content

### Content Organization Principles

1. **Chronological:** Daily notes organized by date
2. **Thematic:** Topic-specific files for deeper dives
3. **Progressive:** Document learning journey over time
4. **Reflective:** Include 感想 (reflections) sections
5. **Forward-looking:** Include 次にやること (next steps)

### Markdown Best Practices

- Use proper heading hierarchy (don't skip levels)
- Keep bullet points aligned and consistent
- Use bold (`**text**`) for terminology definitions
- Separate sections with blank lines for readability
- Keep line length reasonable (no hard limit but avoid very long lines)

---

## What NOT to Do

### Prohibited Actions

1. **Never** write code files - this is documentation-only
2. **Never** use English for content (except technical terms as needed)
3. **Never** skip the standard content structure sections
4. **Never** use incorrect date formats
5. **Never** commit directly to main branch without permission
6. **Never** create files without `.md` extension
7. **Never** use casual or informal commit messages

### Anti-Patterns to Avoid

- Creating unnested daily notes (always use `daily-notes/` directory)
- Using American date format (MM-DD-YYYY)
- Writing overly long or overly short entries (aim for meaningful content)
- Skipping reflection sections (感想)
- Not including learned terms (学んだ用語) when applicable

---

## Repository History and Context

### Timeline

- **2025-10-30:** Repository initialized
- **2025-10-30:** First learning records created
- **2025-11-02:** Local Git environment setup completed
- **Current:** Active learning repository with regular updates

### Current Learning Focus

Based on recent commits and content:
- Git installation and local environment setup
- Repository cloning and management
- Daily note-taking practice
- Markdown syntax proficiency
- GitHub workflow understanding

---

## AI Assistant Responsibilities

### When Working in This Repository

1. **Respect the learning journey:** This is a beginner's learning repo - keep things simple
2. **Maintain consistency:** Follow existing patterns and conventions strictly
3. **Use Japanese:** All content and commit messages in Japanese
4. **Be encouraging:** This repo tracks learning progress - maintain positive, growth-oriented tone in documentation
5. **Stay organized:** Keep files properly categorized and named
6. **Document thoroughly:** Include all required sections in new files

### Quality Checklist

Before committing changes, verify:

- [ ] File uses correct naming convention
- [ ] Content is in Japanese
- [ ] All required sections are present
- [ ] Date formatting is correct (年月日 in content, YYYY-MM-DD in filenames)
- [ ] Markdown syntax is valid
- [ ] Commit message is in Japanese and descriptive
- [ ] Files are in correct directory
- [ ] Content follows established templates

---

## Technical Details

### Repository Configuration

- **Remote:** Origin pointing to local proxy server (development environment)
- **Git Signing:** SSH key signing enabled
- **User:** Claude
- **Default Branch:** Main (not specified in current status)
- **Active Branch:** `claude/claude-md-mi1c7orct5slu83f-01M87vEPTEtAJU3Eq1XY99b4`

### No Build Tools or CI/CD

This repository has:
- No package managers (npm, pip, etc.)
- No build scripts
- No automated testing
- No GitHub Actions workflows
- Pure documentation/content management

---

## Future Expansion Considerations

### Potential Growth Areas

Based on the owner's learning goals and "次にやること" sections:

1. **Additional topic files:** May add more `*-learning.md` files for new topics
2. **Folder organization:** May create additional categorization directories
3. **More detailed notes:** Learning notes may become more comprehensive over time
4. **Visual content:** May add diagrams or images (though none currently present)

### Maintaining Scalability

As the repository grows:
- Keep daily notes in `daily-notes/` directory
- Consider sub-directories for different learning areas if needed
- Maintain consistent naming and structure
- Update README with new learning themes as they emerge
- Consider monthly or topical index files if volume increases

---

## Quick Reference

### Essential Commands

```bash
# Add daily note
git add daily-notes/2025-11-16.md
git commit -m "2025年11月16日の学習記録を追加"

# Update topic file
git add github-learning.md
git commit -m "GitHub学習記録を更新"

# Update README progress
git add README.md
git commit -m "README更新: 最新の進捗を追加"

# Push to branch
git push -u origin <branch-name>
```

### Template Quick Copy

**Daily Note Template:**
```markdown
# YYYY年MM月DD日の学習記録

## 今日やったこと
-

## 感想


## 次にやること
-
```

**Topic Entry Template:**
```markdown
## YYYY年MM月DD日

### 今日やったこと
-

### 学んだ用語
- **用語**: 説明

### 感想


### 次にやること
-
```

---

## Summary for AI Assistants

This is a **Japanese-language personal learning journal** for documenting Git, GitHub, and Markdown learning progress. Maintain:

1. **Japanese language** throughout
2. **Consistent file naming** (ISO dates for daily notes, kebab-case for topics)
3. **Structured content** (required sections in all files)
4. **Chronological organization** (daily-notes directory)
5. **Meaningful commit messages** (Japanese, descriptive)
6. **Learning-focused tone** (encouraging, reflective)

Always follow existing patterns, respect the beginner learning context, and maintain the clean, organized structure that has been established.

---

**Last Updated:** 2025-11-16
**Document Version:** 1.0
**Maintained for:** AI Assistant guidance in repository operations
