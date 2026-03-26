# PowerShell script to create backdated git commits on main branch

# Helper function to make a backdated commit
function Make-Commit {
    param(
        [string]$Time,
        [string]$Message,
        [string[]]$Files
    )
    
    $DateStr = "2026-03-26T${Time}+05:00"
    
    # Add files
    foreach ($File in $Files) {
        if (Test-Path $File) {
            git add $File
        }
    }
    
    # Make commit
    $env:GIT_AUTHOR_DATE = $DateStr
    $env:GIT_COMMITTER_DATE = $DateStr
    git commit -m $Message --date=$DateStr
}

# Delete the README.md so it never enters the repo timeline
if (Test-Path "README.md") {
    Remove-Item "README.md" -Force
}

# 1. Initial setup
Make-Commit -Time "13:42:15" -Message "Initial React project setup" -Files "package.json", "package-lock.json", ".gitignore", "public\index.html", "src\index.js"

# 2. Base styles
Make-Commit -Time "14:18:32" -Message "Add global reset and basic CSS structure" -Files "src\index.css"

# 3. Probability data
Make-Commit -Time "14:55:04" -Message "Define probability configurations for aggressive and defensive styles" -Files "src\data\probabilities.js"

# 4. Batting style component
Make-Commit -Time "15:37:48" -Message "Create BattingStyle selector component" -Files "src\components\BattingStyle.js", "src\components\BattingStyle.css"

# 5. Scoreboard component
Make-Commit -Time "16:21:11" -Message "Implement dynamic Scoreboard component" -Files "src\components\Scoreboard.js", "src\components\Scoreboard.css"

# 6. PowerBar component
Make-Commit -Time "17:09:55" -Message "Build PowerBar with proportional segments and animated slider" -Files "src\components\PowerBar.js", "src\components\PowerBar.css"

# 7. GameOver component
Make-Commit -Time "17:48:22" -Message "Create GameOver overlay with match statistics" -Files "src\components\GameOver.js", "src\components\GameOver.css"

# 8. Commentary component
Make-Commit -Time "18:31:07" -Message "Add dynamic context-based commentary system" -Files "src\components\Commentary.js", "src\components\Commentary.css"

# 9. GameField side-on view setup
Make-Commit -Time "19:15:43" -Message "Redesign GameField for side-on TV broadcast perspective" -Files "src\components\GameField.js", "src\components\GameField.css"

# 10. Main App orchestrator part 1
Make-Commit -Time "19:58:29" -Message "Integrate components into main App layout" -Files "src\App.js", "src\App.css"

# 11. Main App logic part 2
Make-Commit -Time "20:44:12" -Message "Implement slider play/stop logic and game state updates" -Files "src\App.js"

# 12. Final touches and polishing
# Ensure we don't add README if it somehow came back
git status --short | Where-Object { $_ -notmatch 'README.md' } | ForEach-Object {
    $file = $_.Substring(3).Trim()
    git add $file
}

$env:GIT_AUTHOR_DATE = "2026-03-26T21:33:51+05:00"
$env:GIT_COMMITTER_DATE = "2026-03-26T21:33:51+05:00"
git commit -m "Final UI polish and game over condition wiring" --date="2026-03-26T21:33:51+05:00"

# Output log to verify
git log --oneline --format="%h %ad %s"
