param(
    [string]$ManifestPath = (Join-Path $PSScriptRoot "github-demo-dataset.json")
)

$failures = [System.Collections.Generic.List[string]]::new()

function Add-Failure {
    param([string]$Message)

    $script:failures.Add($Message)
}

if (-not (Test-Path -LiteralPath $ManifestPath -PathType Leaf)) {
    Write-Error "Dataset manifest not found: $ManifestPath"
    exit 1
}

try {
    $rawManifest = Get-Content -LiteralPath $ManifestPath -Raw
    $manifest = $rawManifest | ConvertFrom-Json -Depth 20
}
catch {
    Write-Error "Dataset manifest is not valid JSON: $($_.Exception.Message)"
    exit 1
}

$expectedCategories = @(
    "category-connectivity",
    "category-collaboration",
    "category-endpoint"
)
$expectedPriorities = @(
    "priority-high",
    "priority-medium",
    "priority-low"
)
$expectedLabels = @($expectedCategories + $expectedPriorities)
$labels = @($manifest.labels)
$issues = @($manifest.issues)

if ($manifest.manualOnly -ne $true) {
    Add-Failure "Manifest must declare manualOnly as true."
}

if ($labels.Count -ne 6) {
    Add-Failure "Expected exactly 6 label definitions; found $($labels.Count)."
}

$actualLabelNames = @($labels | ForEach-Object { $_.name })
foreach ($labelName in $expectedLabels) {
    if ($labelName -notin $actualLabelNames) {
        Add-Failure "Missing label definition: $labelName."
    }
}

foreach ($label in $labels) {
    if ([string]::IsNullOrWhiteSpace($label.description)) {
        Add-Failure "Label '$($label.name)' has no description."
    }
    if ($label.color -notmatch '^[0-9a-fA-F]{6}$') {
        Add-Failure "Label '$($label.name)' must have a six-digit hexadecimal color."
    }
}

if ($issues.Count -ne 60) {
    Add-Failure "Expected exactly 60 issue definitions; found $($issues.Count)."
}

$expectedSequence = 1..60
$creationOrder = @($issues | ForEach-Object { [int]$_.creationOrder })
$expectedNumbers = @($issues | ForEach-Object { [int]$_.expectedIssueNumber })
if ((Compare-Object $expectedSequence $creationOrder).Count -ne 0) {
    Add-Failure "Creation order must contain each integer from 1 through 60 exactly once."
}
if ((Compare-Object $expectedSequence $expectedNumbers).Count -ne 0) {
    Add-Failure "Expected issue numbers must contain each integer from 1 through 60 exactly once."
}

for ($index = 0; $index -lt $issues.Count; $index++) {
    $issue = $issues[$index]
    $expectedPosition = $index + 1

    if ($issue.creationOrder -ne $expectedPosition -or $issue.expectedIssueNumber -ne $expectedPosition) {
        Add-Failure "Manifest entry $expectedPosition must have matching creationOrder and expectedIssueNumber."
    }
    if ([string]::IsNullOrWhiteSpace($issue.title)) {
        Add-Failure "Issue #$expectedPosition has no title."
    }
    if ([string]::IsNullOrWhiteSpace($issue.body)) {
        Add-Failure "Issue #$expectedPosition has no body."
    }
    if ($issue.state -notin @("open", "closed")) {
        Add-Failure "Issue #$expectedPosition has invalid state '$($issue.state)'."
    }
    if ($issue.category -notin $expectedCategories) {
        Add-Failure "Issue #$expectedPosition has invalid category '$($issue.category)'."
    }
    if ($issue.priority -notin $expectedPriorities) {
        Add-Failure "Issue #$expectedPosition has invalid priority '$($issue.priority)'."
    }

    $initialLabels = @($issue.initialLabels)
    if ($expectedPosition -in 25..30) {
        if ($initialLabels.Count -ne 0) {
            Add-Failure "Demo target #$expectedPosition must start without labels."
        }
    }
    else {
        if ($initialLabels.Count -ne 2 -or $issue.category -notin $initialLabels -or $issue.priority -notin $initialLabels) {
            Add-Failure "Issue #$expectedPosition must start with its intended category and priority labels."
        }
    }

    if ($issue.state -eq "closed" -and [string]::IsNullOrWhiteSpace($issue.resolutionComment)) {
        Add-Failure "Closed issue #$expectedPosition must have a resolution comment."
    }
    if ($issue.state -eq "open" -and -not [string]::IsNullOrWhiteSpace($issue.resolutionComment)) {
        Add-Failure "Open issue #$expectedPosition must not have a resolution comment."
    }
}

$duplicateTitles = @(
    $issues |
        Group-Object title |
        Where-Object Count -gt 1 |
        ForEach-Object Name
)
if ($duplicateTitles.Count -gt 0) {
    Add-Failure "Issue titles must be unique; duplicates: $($duplicateTitles -join ', ')."
}

$openCount = @($issues | Where-Object state -eq "open").Count
$closedCount = @($issues | Where-Object state -eq "closed").Count
if ($openCount -ne 45 -or $closedCount -ne 15) {
    Add-Failure "Expected 45 open and 15 closed issues; found $openCount open and $closedCount closed."
}

foreach ($category in $expectedCategories) {
    $count = @($issues | Where-Object category -eq $category).Count
    if ($count -lt 15) {
        Add-Failure "Category '$category' needs realistic representation; found only $count issues."
    }
}

foreach ($priority in $expectedPriorities) {
    $count = @($issues | Where-Object priority -eq $priority).Count
    if ($count -lt 10) {
        Add-Failure "Priority '$priority' needs realistic representation; found only $count issues."
    }
}

foreach ($targetNumber in 25..30) {
    $target = $issues[$targetNumber - 1]
    $targetText = "$($target.title)`n$($target.body)"
    if ($target.state -ne "open" -or $target.category -ne "category-connectivity" -or $target.priority -ne "priority-medium") {
        Add-Failure "Demo target #$targetNumber must be open with intended connectivity/medium classification."
    }
    foreach ($evidence in @("Windows 11 24H2", "July 2026", "8.4.2", "VPN-201")) {
        if ($targetText -notmatch [regex]::Escape($evidence)) {
            Add-Failure "Demo target #$targetNumber is missing comparable VPN evidence '$evidence'."
        }
    }
}

$closedVpnCases = @(
    $issues | Where-Object {
        $_.state -eq "closed" -and
        "$($_.title)`n$($_.body)" -match '(?i)VPN' -and
        $_.resolutionComment -match '8\.4\.3' -and
        $_.resolutionComment -match 'VPN-201' -and
        $_.resolutionComment -match '(?i)internal test resource' -and
        $_.resolutionComment -match '(?i)disconnect.*reconnect'
    }
)
if ($closedVpnCases.Count -lt 3) {
    Add-Failure "Expected at least 3 closed VPN cases with guide-aligned resolution evidence; found $($closedVpnCases.Count)."
}

if ($rawManifest -match '(?i)(github_pat_|ghp_[A-Za-z0-9]{20,}|password\s*[=:]|token\s*[=:]|private[_ -]?key\s*[=:])') {
    Add-Failure "Manifest contains credential-like content."
}

if ($failures.Count -gt 0) {
    Write-Host "DATASET VALIDATION FAILED ($($failures.Count) error(s))" -ForegroundColor Red
    foreach ($failure in $failures) {
        Write-Host " - $failure"
    }
    exit 1
}

$categorySummary = ($expectedCategories | ForEach-Object {
    "$_=$(@($issues | Where-Object category -eq $_).Count)"
}) -join ", "
$prioritySummary = ($expectedPriorities | ForEach-Object {
    "$_=$(@($issues | Where-Object priority -eq $_).Count)"
}) -join ", "

Write-Host "DATASET VALIDATION PASSED"
Write-Host "Issues: 60 total, 45 open, 15 closed"
Write-Host "Categories: $categorySummary"
Write-Host "Priorities: $prioritySummary"
Write-Host "Targets: #25-#30 open, unlabeled, connectivity/medium"
Write-Host "Historical guide-aligned VPN cases: $($closedVpnCases.Count)"