#Requires -Version 7
<#
Seeds the Workplace Support Triage Agent demo repository from the canonical
manifest using the GitHub CLI. Creates issues strictly in creationOrder and
asserts each returned number matches expectedIssueNumber to preserve the
numbering contract.
#>
[CmdletBinding()]
param(
    [string]$Repo = 'dudelis/copilot-demo-01',
    [string]$ManifestPath = "$PSScriptRoot\github-demo-dataset.json"
)

$ErrorActionPreference = 'Stop'

function Invoke-Gh {
    param([string[]]$GhArgs)
    $out = & gh @GhArgs 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "gh $($GhArgs -join ' ') failed: $out"
    }
    return $out
}

Write-Host "Loading manifest: $ManifestPath"
$dataset = Get-Content -Raw -LiteralPath $ManifestPath | ConvertFrom-Json
$issues = $dataset.issues | Sort-Object creationOrder

# --- Pre-flight: repo must be empty of issues and PRs ---
Write-Host "Pre-flight: verifying repo $Repo has no issues or pull requests..."
$existingIssues = & gh issue list --repo $Repo --state all --limit 1 --json number 2>$null | ConvertFrom-Json
$existingPrs = & gh pr list --repo $Repo --state all --limit 1 --json number 2>$null | ConvertFrom-Json
if ($existingIssues.Count -gt 0) { throw "Repo already has issues. Aborting to protect numbering contract." }
if ($existingPrs.Count -gt 0) { throw "Repo already has pull requests. Aborting to protect numbering contract." }
Write-Host "Pre-flight OK: repo is empty."

# --- 1. Create the six required labels ---
# GitHub caps label descriptions at 100 chars; truncate longer manifest text.
Write-Host "`n=== Creating labels ==="
foreach ($label in $dataset.labels) {
    $desc = $label.description
    if ($desc.Length -gt 100) { $desc = $desc.Substring(0, 99).TrimEnd() + [char]0x2026 }
    Invoke-Gh @('label','create',$label.name,'--repo',$Repo,'--color',$label.color,'--description',$desc,'--force') | Out-Null
    Write-Host "  label: $($label.name)"
}

# --- 2. Create all issues in creationOrder, verifying numbers ---
Write-Host "`n=== Creating $($issues.Count) issues ==="
$tmp = New-TemporaryFile
try {
    foreach ($issue in $issues) {
        [System.IO.File]::WriteAllText($tmp.FullName, $issue.body)
        $ghArgs = @('issue','create','--repo',$Repo,'--title',$issue.title,'--body-file',$tmp.FullName)
        foreach ($l in $issue.initialLabels) { $ghArgs += @('--label',$l) }

        $url = (Invoke-Gh $ghArgs | Select-Object -Last 1).ToString().Trim()
        $num = [int]($url -split '/')[-1]
        if ($num -ne $issue.expectedIssueNumber) {
            throw "Numbering mismatch: created #$num but expected #$($issue.expectedIssueNumber) for '$($issue.title)'. Seed a fresh empty repo."
        }
        Write-Host ("  #{0,-3} {1}" -f $num, $issue.title)
    }
} finally {
    Remove-Item -LiteralPath $tmp.FullName -ErrorAction SilentlyContinue
}

# --- 3. Historical record: comment + close intended-closed issues in ascending order ---
$closed = $issues | Where-Object { $_.state -eq 'closed' } | Sort-Object expectedIssueNumber
Write-Host "`n=== Preparing $($closed.Count) historical (closed) issues ==="
$tmpC = New-TemporaryFile
try {
    foreach ($issue in $closed) {
        if ([string]::IsNullOrEmpty($issue.resolutionComment)) {
            throw "Closed issue #$($issue.expectedIssueNumber) has no resolutionComment."
        }
        [System.IO.File]::WriteAllText($tmpC.FullName, $issue.resolutionComment)
        Invoke-Gh @('issue','comment',[string]$issue.expectedIssueNumber,'--repo',$Repo,'--body-file',$tmpC.FullName) | Out-Null
        Invoke-Gh @('issue','close',[string]$issue.expectedIssueNumber,'--repo',$Repo) | Out-Null
        Write-Host "  closed #$($issue.expectedIssueNumber)"
    }
} finally {
    Remove-Item -LiteralPath $tmpC.FullName -ErrorAction SilentlyContinue
}

Write-Host "`nDONE. Created $($issues.Count) issues, $($dataset.labels.Count) labels, closed $($closed.Count)."
