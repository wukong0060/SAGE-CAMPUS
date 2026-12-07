# GitHub Copilot Workflow

1. Open the repository root in VS Code.
2. Use GitHub Copilot Chat in Agent mode.
3. Confirm the repository custom instructions are loaded from `.github/copilot-instructions.md`.
4. Start with the kickoff prompt in the parent archive's `KICKOFF-COPILOT.md`.
5. Run one prompt file at a time from `.github/prompts/`.
6. Review diffs before accepting changes. Reject broad unexplained rewrites.
7. Run the documented checks locally and inspect the final application on desktop and a narrow mobile viewport.
8. Commit each accepted building block separately with a meaningful message.

Do not paste API keys into chat. Configure secrets only through the appropriate backend/provider secret manager.
