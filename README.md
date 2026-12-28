
# Devolution Site

Each team member has their own branch with a dedicated preview site that updates automatically after changes are pushed.

## Preview Sites

| Member / Branch | Site |
| :--- | :--- |
| `master` | <https://master-devolution.446944.xyz> |
| `anam` | <https://anam-devolution.446944.xyz> |
| `geet` | <https://geet-devolution.446944.xyz> |
| `swarali` | <https://swarali-devolution.446944.xyz> |
| `aayushi` | <https://aayushi-devolution.446944.xyz> |
| `naman` | <https://naman-devolution.446944.xyz> |

## Getting Started

1. **[Install pnpm](https://pnpm.io/installation)**

2. **Clone the repo and switch to your branch**

```shell
git checkout <your-branch-name>
```

1. **Pull the latest changes from master**

```shell
git fetch origin
git rebase origin/master
```

1. **Install dependencies**

```shell
pnpm install
```

(Rerun `pnpm install` whenever a pull changes `package.json` or `pnpm-lock.yaml`, or just do that in case you get a node module not found error or something)

1. **Run local previews**

```shell
pnpm dev
```

(open <http://localhost:3000/> on your browser)

## Git Rules & Workflow

- **Work on your own branch first:** Always commit changes to your personal branch.
- **Sync `master` often:** Run `git pull --rebase origin master` on your branch regularly—especially before opening a PR—to keep conflicts small.
- You're **required** to open a PR (pull request) before merging to master for major changes, though feel free to merge to master for minor changes
- All team members have write access to `master` so you don't need approval to merge PRs.

### Example Workflow: Minor Changes (Direct Merge)

Use this for typos, small tweaks, or quick styling updates:

```shell
# 1. Switch to your branch and commit your changes
git checkout <your-branch>
# ... edit files ...
git add .
git commit -m "Update hero section padding"
git push origin <your-branch>

# 2. Merge directly into master
git checkout master
git pull origin master
git merge --no-ff <your-branch> -m "Merge branch '<your-branch>'"
git push origin master

# 3. Back to your branch, synced with everyone's work
git checkout <your-branch>
git pull --rebase origin master
```

### ### Example Workflow: Major Changes (Pull Request)

Use this for new features, structural updates, or larger refactors(see Minor vs Major above for which applies).

1. **Commit your work and sync with master**

```shell
git switch <your-branch># ... edit files ...git add .git commit -m "Add responsive navigation drawer"git pull --rebase origin mastergit push origin <your-branch># if you rebased, push with: git push --force-with-lease origin <your-branch>
```

1. **Open a Pull Request on GitHub** from `<your-branch>` into `master`. Describe what changed and why; add a screenshot if it's visual.

2. **Check the preview** at `https://<your-branch>-devolution.446944.xyz` — it redeploys on every push, so verify your changes before merging.

3. **Merge with "Create a merge commit"** (the default).

4. **Sync your branch** so it has everyone's latest work:

```shell
git pull --rebase origin master
```

---

## Note: Terms

**Minor — merge straight to master:**

- Copy, typos, text edits
- Styling tweaks confined to your own pages
- Anything touching only files nobody else works on

**Major — open a PR:**

- Shared files: layouts, global styles, config, routing,`package.json` / lockfile
- New features, structural changes, refactors
- When in doubt: open the PR. It costs one click.

### Handling Merge Conflicts

- Force push rule:

```shell
git push --force-with-lease origin <branch>
```

---

## Recommended Reading

- [Setting up git](https://www.theodinproject.com/lessons/foundations-setting-up-git)

- [Git basics](https://www.theodinproject.com/lessons/foundations-git-basics)

- [How to Write a Git Commit Message](https://cbea.ms/git-commit/)

- [On Commit Messages](https://who-t.blogspot.com/2009/12/on-commit-messages.html)
