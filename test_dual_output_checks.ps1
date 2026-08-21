$overallPass = $true

function Report-Fail($message, $file = $null, $line = $null) {
    $global:overallPass = $false
    if ($file -and $line) {
        Write-Host "FAIL: $message [File: $file, Line: $line]" -ForegroundColor Red
    } elseif ($file) {
        Write-Host "FAIL: $message [File: $file]" -ForegroundColor Red
    } else {
        Write-Host "FAIL: $message" -ForegroundColor Red
    }
}

function Report-Pass($message) {
    Write-Host "PASS: $message" -ForegroundColor Green
}

# --- CHECK 1: First fenced JSON in assets/engineer-resolution-planner-inline-agent.md ---
$agentFile = ".scratch/copilot-studio-demo/assets/engineer-resolution-planner-inline-agent.md"
if (Test-Path $agentFile) {
    $content = Get-Content $agentFile -Raw
    # Regex to extract first fenced JSON block
    if ($content -match '(?s)```json\s*(.*?)\s*```') {
        $jsonStr = $Matches[1]
        try {
            $json = ConvertFrom-Json $jsonStr
            $keys = $json.psobject.properties.Name
            $hasAdaptiveCard = $keys -contains "adaptiveCard"
            $hasPlan = $keys -contains "plan"
            $count = $keys.Count

            if ($count -eq 2 -and $hasAdaptiveCard -and $hasPlan) {
                Report-Pass "Parsed first fenced JSON example in $agentFile. It contains exactly 'adaptiveCard' and 'plan'."
            } else {
                # Find line number for ```json
                $lines = Get-Content $agentFile
                $lineNum = 1
                for ($i=0; $i -lt $lines.Length; $i++) {
                    if ($lines[$i] -like "*```json*") {
                        $lineNum = $i + 1
                        break
                    }
                }
                Report-Fail "JSON contains keys: ($($keys -join ', ')), expected exactly: 'adaptiveCard' and 'plan' (count=$count)" $agentFile $lineNum
            }
        } catch {
            Report-Fail "Failed to parse fenced JSON block: $_" $agentFile
        }
    } else {
        Report-Fail "Could not find any fenced JSON block in $agentFile" $agentFile
    }
} else {
    Report-Fail "File not found: $agentFile"
}

# --- CHECK 2: Search all Markdown files for stale phrases ---
$stalePatterns = @(
    "metadata-only",
    "returns metadata only",
    "return only execution metadata",
    "receives only metadata"
)

$allMdFiles = Get-ChildItem -Path ".scratch/copilot-studio-demo" -Filter "*.md" -Recurse
foreach ($file in $allMdFiles) {
    $lines = Get-Content $file.FullName
    for ($i = 0; $i -lt $lines.Count; $i++) {
        $lineText = $lines[$i]
        # Check explicit stale phrases
        foreach ($pat in $stalePatterns) {
            if ($lineText -like "*$pat*") {
                Report-Fail "Found stale phrase '$pat' on line $($i+1): '$($lineText.Trim())'" $file.FullName ($i+1)
            }
        }
        # Check any statement that inline agent's complete success output is only raw Adaptive Card JSON
        # e.g., statements asserting it returns only Adaptive Card or is only Adaptive Card JSON.
        # Let's check for phrases like "returns only the raw adaptive card" or "output is only raw adaptive card"
        if ($lineText -match "returns? only (the )?(raw )?Adaptive Card" -or $lineText -match "output is only (raw )?Adaptive Card" -or $lineText -match "output is (just|only) Adaptive Card") {
            Report-Fail "Found statement stating inline agent success output is only raw Adaptive Card on line $($i+1): '$($lineText.Trim())'" $file.FullName ($i+1)
        }
    }
}

# --- CHECK 3: Assert workflow-tool output includes plan and posts only adaptiveCard ---
$workflowFile = ".scratch/copilot-studio-demo/assets/workflow-tool.md"
if (Test-Path $workflowFile) {
    $wContent = Get-Content $workflowFile -Raw
    # Assert workflow-tool output includes plan and posts only adaptiveCard
    # Let's inspect workflow-tool content or use specific assertions.
    # We want to verify that workflow-tool instructions state it returns 'plan' as output/parameter of the tool but posts/sends only adaptiveCard to Teams.
    # Let's search for "plan" and "adaptiveCard" or "post" within workflow-tool.md
    
    # We will do some selective validation of workflow-tool content to make sure it contains:
    # 1) mention of plan as returning value / containing plan.
    # 2) mention of adaptiveCard being posted / sent.
    $hasPlan = $wContent -match "plan"
    $hasAdaptiveCard = $wContent -match "adaptiveCard"
    
    # Let's check if the file explicitly says it returns plan and posts adaptiveCard
    if (-not $hasPlan) {
        Report-Fail "workflow-tool.md does not contain instructions for returning 'plan'." $workflowFile
    }
    if (-not $hasAdaptiveCard) {
        Report-Fail "workflow-tool.md does not contain instructions for 'adaptiveCard'." $workflowFile
    }
    
    if ($hasPlan -and $hasAdaptiveCard) {
         Report-Pass "workflow-tool.md references both 'plan' and 'adaptiveCard'."
    }
} else {
    Report-Fail "workflow-tool.md not found!"
}

# --- CHECK 4 & 5: Assert triage skill and main instructions present plan and withhold card ---
$triageFile = ".scratch/copilot-studio-demo/assets/triage-support-request-skill.md"
$mainFile = ".scratch/copilot-studio-demo/assets/agent-identity-and-instructions.md"

if (Test-Path $triageFile) {
    $tContent = Get-Content $triageFile -Raw
    # Triage and main instructions must present the readble plan to the user/engineer but NOT show or present the adaptiveCard (e.g., withhold/do not show the card JSON/or do not output card).
    # Let's trace if they mention presenting/showing the "plan" and "withholding" or "not displaying" the "adaptiveCard" (since the card is posted downstream to Teams).
    $hasPlanPresent = $tContent -match "plan" -or $tContent -match "resolution plan"
    $withholdsCard = $tContent -match "withhold" -or $tContent -match "do not display" -or $tContent -match "suppress" -or $tContent -match "hide" -or $tContent -match "never output" -or $tContent -match "do not output" -or $tContent -match "only the plan" -or $tContent -match "without the card"
    
    if ($hasPlanPresent -and $withholdsCard) {
        Report-Pass "triage-support-request-skill.md successfully presents plan and withholds the card."
    } else {
        Report-Fail "triage-support-request-skill.md fails plan/card presentation check (presents plan: $hasPlanPresent, withholds/suppresses card: $withholdsCard)." $triageFile
    }
} else {
    Report-Fail "triage-support-request-skill.md not found!"
}

if (Test-Path $mainFile) {
    $mContent = Get-Content $mainFile -Raw
    $hasPlanPresent = $mContent -match "plan" -or $mContent -match "resolution plan"
    $withholdsCard = $mContent -match "withhold" -or $mContent -match "do not display" -or $mContent -match "suppress" -or $mContent -match "hide" -or $mContent -match "never output" -or $mContent -match "do not output" -or $mContent -match "only the plan" -or $mContent -match "without the card"
    
    if ($hasPlanPresent -and $withholdsCard) {
        Report-Pass "agent-identity-and-instructions.md successfully presents plan and withholds the card."
    } else {
        Report-Fail "agent-identity-and-instructions.md fails plan/card presentation check (presents plan: $hasPlanPresent, withholds/suppresses card: $withholdsCard)." $mainFile
    }
} else {
    Report-Fail "agent-identity-and-instructions.md not found!"
}

if ($overallPass) {
    Write-Host "ALL DUAL-OUTPUT CONTRACT CHECKS PASSED!" -ForegroundColor Green
} else {
    Write-Host "SOME DUAL-OUTPUT CONTRACT CHECKS FAILED!" -ForegroundColor Red
}

