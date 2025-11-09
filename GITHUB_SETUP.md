# GitHub Setup Instructions

Follow these steps to push your Paradise Nursery project to GitHub:

## 1. Initialize Git Repository (if not already done)

```bash
cd final_project
git init
```

## 2. Add All Files

```bash
git add .
```

## 3. Create Initial Commit

```bash
git commit -m "Initial commit: Paradise Nursery Shopping Application"
```

## 4. Create a New Repository on GitHub

1. Go to https://github.com
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it: `paradise-nursery-shopping`
5. Make it **PUBLIC** (required for peer review)
6. DO NOT initialize with README (we already have one)
7. Click "Create repository"

## 5. Link Your Local Repository to GitHub

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/paradise-nursery-shopping.git
```

## 6. Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## 7. Verify Your Repository

1. Go to your GitHub repository URL
2. Make sure it's set to PUBLIC
3. Verify all files are uploaded
4. Check that the README.md displays correctly

## 8. Submit for Peer Review

Copy your repository URL (should look like):
```
https://github.com/YOUR_USERNAME/paradise-nursery-shopping
```

Submit this URL for peer review.

## Common Issues

### Authentication Error
If you get an authentication error, you may need to:
1. Use a Personal Access Token instead of password
2. Set up SSH keys
3. Use GitHub Desktop app

### Large Files Warning
The node_modules folder should be ignored (already in .gitignore)

### Permission Denied
Make sure you're logged into the correct GitHub account

## Optional: Add a License

Consider adding an MIT License file:
1. In GitHub, click "Add file" > "Create new file"
2. Name it `LICENSE`
3. Click "Choose a license template"
4. Select "MIT License"
5. Commit the file

## Need Help?

- GitHub Docs: https://docs.github.com
- Git Basics: https://git-scm.com/doc
