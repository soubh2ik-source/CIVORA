# CivicTracker Workspace Instructions

## Installed Skills

This workspace includes the **UI/UX Pro Max** skill at `.agents/skills/ui-ux-pro-max/SKILL.md`.

### When to Activate `ui-ux-pro-max`
- Read and follow `.agents/skills/ui-ux-pro-max/SKILL.md` before designing, building, reviewing, or refactoring any UI, page, component, layout, design system, chart, typography, color palette, or accessibility behavior.
- Skip it for pure backend, infrastructure, or non-visual tasks.

### Running the Local Design Search CLI
From the project root (`d:\CivicTracker`), run:

```powershell
python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "CivicTracker"
python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain <domain>
python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --stack <stack>
```

- Requires Python 3 (standard library only, no third-party dependencies).
- If Python 3 is not installed in the environment, read `.agents/skills/ui-ux-pro-max/references/quick-reference.md` and `.agents/skills/ui-ux-pro-max/references/pro-rules.md` directly and note the fallback.
