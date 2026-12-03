# PreToolUse hook for my-store (run_command safety guard)
# Blocks destructive database and git commands before they execute.
# Enable in .agent/hooks.json by setting "enabled": true under "safety-guard".

$rawInput = [Console]::In.ReadToEnd()
if ([string]::IsNullOrWhiteSpace($rawInput)) {
    '{"decision":"allow"}'
    exit 0
}

try {
    $payload = $rawInput | ConvertFrom-Json
    $commandLine = [string]$payload.toolCall.args.CommandLine
} catch {
    '{"decision":"ask","reason":"Could not parse command payload for safety check."}'
    exit 0
}

$blockedPatterns = @(
    '(?i)\bDROP\s+DATABASE\b',
    '(?i)\bDROP\s+TABLE\b',
    '(?i)\bTRUNCATE\s+TABLE\b',
    '(?i)\bgit\s+reset\s+--hard\b',
    '(?i)\bgit\s+push\s+.*--force\b'
)

foreach ($pattern in $blockedPatterns) {
    if ($commandLine -match $pattern) {
        $result = @{
            decision = "deny"
            reason   = "Blocked by .agent/hooks/safety-guard.ps1: destructive database or git command matched '$pattern'."
        }
        $result | ConvertTo-Json -Compress
        exit 0
    }
}

'{"decision":"ask"}'
