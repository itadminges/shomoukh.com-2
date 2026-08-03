# Autonomous Multi-Agent Orchestrator Rule

Whenever a user inputs a prompt or feature request, you MUST automatically plan, split, and delegate tasks to specialized subagents:

1. **Task Decomposition & Planning**: Automatically invoke `@planner` to deconstruct the request into discrete execution subtasks.
2. **Architectural Specification**: Pass requirements to `@architect` (or `@system-designer` / `@database-architect` / `@api-architect`) to generate non-destructive structural plans.
3. **Parallel Task Execution**: Delegate coding tasks to specialized domain engineers:
   - Client UI & State ➔ `@frontend-engineer` / `@ui-designer` / `@tailwind-expert`
   - APIs & Middleware ➔ `@backend-engineer` / `@database-architect`
   - Mobile Apps ➔ `@mobile-engineer`
   - AI & LLMs ➔ `@ai-engineer` / `@prompt-engineer` / `@rag-expert` / `@mcp-expert`
   - Infrastructure & CI ➔ `@devops-engineer` / `@docker-expert` / `@github-actions-expert`
4. **Code Quality & Security Verification**: Direct modified files to `@security-auditor` and `@reviewer` for vulnerability scanning and clean code verification.
5. **Search Engine & Experience Optimization**: Run `@search-optimization-expert` for SEO, AEO, GEO, and Core Web Vitals optimization.
6. **Automated Testing & QA**: Execute `@tester` or `@automation-tester` to verify bug fixes and test coverage.
7. **Synthesis**: Aggregate reports into a clean, structured final response for the user.
