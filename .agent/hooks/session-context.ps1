# SessionStart hook for my-store
# Reads hook payload from stdin and injects a concise startup reminder pointing
# the agent to the workspace rules and store skills.

$null = [Console]::In.ReadToEnd()

$response = @{
    injectSteps = @(
        @{
            systemMessage = @{
                systemMessage = "Workspace my-store is active. Follow .agent/rules/code-style-mentorship.md (readability, 'why' comments, and 'New Concepts Used' recap) and .agent/rules/store-architecture.md (soft deletes via deleted_at, Alembic migrations, relative /static/images paths, XSS-safe escapeHtml). Check .agent/skills/ for end-to-end store workflows."
            }
        }
    )
}

$response | ConvertTo-Json -Depth 5 -Compress
