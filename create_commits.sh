#!/bin/bash

# Configuration
REPO_NAME="blockchain-project"
GITHUB_USERNAME="hamza112-A"
START_DATE="2025-11-01"
END_DATE="2026-01-15"
TOTAL_COMMITS=300

# Calculate date range
start_timestamp=$(date -j -f "%Y-%m-%d" "$START_DATE" +%s)
end_timestamp=$(date -j -f "%Y-%m-%d" "$END_DATE" +%s)
date_range=$((end_timestamp - start_timestamp))
commit_interval=$((date_range / TOTAL_COMMITS))

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Starting to create $TOTAL_COMMITS commits from $START_DATE to $END_DATE${NC}"

# Initialize git repository if not already initialized
if [ ! -d .git ]; then
    echo -e "${GREEN}Initializing git repository...${NC}"
    git init
    git branch -M main
fi

# Get all files
files=($(find . -type f ! -path '*/\.*' ! -path '*/node_modules/*' ! -name 'create_commits.sh' | sort))
total_files=${#files[@]}

echo -e "${GREEN}Found $total_files files to commit${NC}"

# Create commits
commit_count=0
for i in $(seq 0 $((TOTAL_COMMITS - 1))); do
    # Calculate commit timestamp
    commit_timestamp=$((start_timestamp + (i * commit_interval)))
    commit_date=$(date -r $commit_timestamp "+%Y-%m-%d %H:%M:%S")
    
    # Select files for this commit (distribute files across commits)
    files_per_commit=$((total_files / TOTAL_COMMITS + 1))
    start_idx=$((i * files_per_commit % total_files))
    end_idx=$(((start_idx + files_per_commit) % total_files))
    
    # Add random files or modifications
    if [ $i -lt $total_files ]; then
        # First pass: add files one by one or in small groups
        file_idx=$((i % total_files))
        git add "${files[$file_idx]}" 2>/dev/null
    else
        # Later commits: add random files
        num_files=$((RANDOM % 5 + 1))
        for j in $(seq 1 $num_files); do
            random_idx=$((RANDOM % total_files))
            git add "${files[$random_idx]}" 2>/dev/null
        done
    fi
    
    # Check if there are changes to commit
    if git diff --staged --quiet; then
        # No staged changes, add all remaining files
        git add .
    fi
    
    # Create commit messages
    commit_messages=(
        "feat: implement blockchain core functionality"
        "fix: resolve merkle tree calculation"
        "refactor: improve proof of work algorithm"
        "feat: add frontend components"
        "style: update UI styling"
        "docs: update README"
        "feat: implement transaction handling"
        "fix: correct block validation"
        "refactor: optimize blockchain operations"
        "feat: add API endpoints"
        "feat: implement wallet functionality"
        "fix: resolve consensus issues"
        "test: add unit tests"
        "feat: enhance security features"
        "refactor: clean up code structure"
        "feat: add new UI components"
        "fix: handle edge cases"
        "docs: improve documentation"
        "feat: implement mining functionality"
        "refactor: optimize performance"
    )
    
    msg_idx=$((RANDOM % ${#commit_messages[@]}))
    commit_msg="${commit_messages[$msg_idx]}"
    
    # Create commit with backdated timestamp
    GIT_AUTHOR_DATE="$commit_date" GIT_COMMITTER_DATE="$commit_date" \
        git commit -m "$commit_msg" --quiet 2>/dev/null
    
    if [ $? -eq 0 ]; then
        commit_count=$((commit_count + 1))
        if [ $((commit_count % 50)) -eq 0 ]; then
            echo -e "${GREEN}Created $commit_count commits...${NC}"
        fi
    fi
done

echo -e "${GREEN}Successfully created $commit_count commits!${NC}"
echo -e "${BLUE}Now you need to:${NC}"
echo "1. Create a repository on GitHub named '$REPO_NAME'"
echo "2. Run: git remote add origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
echo "3. Run: git push -u origin main"
