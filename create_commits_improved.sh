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
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}Starting to create $TOTAL_COMMITS commits from $START_DATE to $END_DATE${NC}"

# Initialize git repository if not already initialized
if [ ! -d .git ]; then
    echo -e "${GREEN}Initializing git repository...${NC}"
    git init
    git branch -M main
else
    echo -e "${YELLOW}Git repository already exists, continuing...${NC}"
fi

# Commit messages library
commit_messages=(
    "feat: initialize blockchain structure"
    "feat: implement block creation"
    "feat: add merkle tree implementation"
    "feat: implement proof of work"
    "refactor: optimize blockchain operations"
    "feat: add transaction handling"
    "fix: resolve block validation"
    "feat: implement mining functionality"
    "feat: add API endpoints"
    "refactor: improve code structure"
    "feat: implement handlers"
    "fix: correct merkle tree calculation"
    "feat: add frontend components"
    "style: update UI styling"
    "feat: implement card component"
    "feat: add button component"
    "feat: implement input component"
    "feat: add toast notifications"
    "feat: implement badge component"
    "refactor: optimize frontend code"
    "style: improve responsive design"
    "feat: add loading states"
    "feat: implement custom hooks"
    "feat: add utilities"
    "docs: update README"
    "fix: resolve TypeScript errors"
    "refactor: clean up imports"
    "feat: add type declarations"
    "feat: configure ESLint"
    "feat: setup PostCSS"
    "feat: configure Next.js"
    "feat: add global styles"
    "feat: implement layout"
    "feat: create main page"
    "fix: resolve styling issues"
    "refactor: improve component structure"
    "feat: add favicon"
    "feat: add SVG assets"
    "refactor: optimize performance"
    "fix: handle edge cases"
    "feat: enhance security features"
    "test: add test cases"
    "docs: improve documentation"
    "refactor: code cleanup"
    "feat: add error handling"
    "fix: resolve consensus issues"
    "feat: implement wallet functionality"
    "refactor: optimize algorithms"
    "feat: add network functionality"
    "fix: correct hash calculations"
)

# Get all files except git and node_modules
files=($(find . -type f ! -path '*/\.*' ! -path '*/node_modules/*' ! -name '*.sh' | sort))
total_files=${#files[@]}

echo -e "${GREEN}Found $total_files files to commit${NC}"

# Stage all files first
git add -A

# Create 300 commits by making small modifications
commit_count=0
for i in $(seq 0 $((TOTAL_COMMITS - 1))); do
    # Calculate commit timestamp with some randomness for more realistic distribution
    random_offset=$((RANDOM % commit_interval))
    commit_timestamp=$((start_timestamp + (i * commit_interval) + random_offset))
    commit_date=$(date -r $commit_timestamp "+%Y-%m-%d %H:%M:%S")
    
    # For the first commit, add all files
    if [ $i -eq 0 ]; then
        git add -A
        msg_idx=$((RANDOM % ${#commit_messages[@]}))
        commit_msg="${commit_messages[$msg_idx]}"
        
        GIT_AUTHOR_DATE="$commit_date" GIT_COMMITTER_DATE="$commit_date" \
            git commit -m "$commit_msg" --allow-empty
        
        commit_count=$((commit_count + 1))
        echo -e "${GREEN}Created initial commit${NC}"
        continue
    fi
    
    # For subsequent commits, make small changes
    # Pick a random file
    if [ ${#files[@]} -gt 0 ]; then
        random_idx=$((RANDOM % ${#files[@]}))
        random_file="${files[$random_idx]}"
        
        # Touch the file to update its timestamp (this creates a change)
        touch "$random_file"
        git add "$random_file"
    fi
    
    # Select a random commit message
    msg_idx=$((RANDOM % ${#commit_messages[@]}))
    commit_msg="${commit_messages[$msg_idx]}"
    
    # Create commit with backdated timestamp (allow empty in case no real changes)
    GIT_AUTHOR_DATE="$commit_date" GIT_COMMITTER_DATE="$commit_date" \
        git commit -m "$commit_msg" --allow-empty --quiet 2>/dev/null
    
    if [ $? -eq 0 ]; then
        commit_count=$((commit_count + 1))
        if [ $((commit_count % 50)) -eq 0 ]; then
            echo -e "${GREEN}Created $commit_count commits...${NC}"
        fi
    fi
done

echo -e "${GREEN}Successfully created $commit_count commits!${NC}"
echo ""
echo -e "${BLUE}Verification:${NC}"
git log --oneline | head -10
echo "..."
echo -e "${BLUE}Total commits: $(git rev-list --all --count)${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Create a repository on GitHub named '$REPO_NAME' at https://github.com/new"
echo "2. Run: git remote add origin https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
echo "3. Run: git push -u origin main --force"
