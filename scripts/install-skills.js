/**
 * Installs agent skills for this project. Runs automatically via the postinstall hook.
 *
 * Default (no flags): on first install, fetches the latest skills and commits them;
 * on later installs, restores from skills-lock.json.
 *
 * Manual usage:
 *   node ./scripts/install-skills.js           # same as postinstall
 *   node ./scripts/install-skills.js --force    # reinstall latest skills (ignores lock file)
 *   node ./scripts/install-skills.js --update   # update installed skills to latest versions
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const lockFile = path.join(rootDir, "skills-lock.json");
const skillsDir = path.join(rootDir, ".agents", "skills");

const skillsToInstall = [
    {
        repo: "https://github.com/vercel/components.build",
        skill: "building-components",
    },
    {
        repo: "https://github.com/vercel/next.js",
        skill: "next-dev-loop",
    },
    {
        repo: "https://github.com/vercel-labs/agent-skills",
        skill: "vercel-composition-patterns",
    },
    {
        repo: "https://github.com/vercel-labs/agent-skills",
        skill: "vercel-react-view-transitions",
    },
    {
        repo: "https://github.com/shadcn-ui/ui",
        skill: "shadcn",
    },
];

const isCi = Boolean(process.env.CI);
const forceInstall = process.argv.includes("--force");
const updateOnly = process.argv.includes("--update");

function run(command, args, options = {}) {
    const result = spawnSync(command, args, {
        cwd: rootDir,
        stdio: "inherit",
        ...options,
    });

    if (result.error) {
        throw result.error;
    }

    if (result.status !== 0) {
        throw new Error(
            `\`${command} ${args.join(" ")}\` exited with code ${result.status}`,
        );
    }
}

function isGitRepo() {
    const result = spawnSync("git", ["rev-parse", "--git-dir"], {
        cwd: rootDir,
        encoding: "utf8",
    });

    return result.status === 0;
}

function hasPendingSkillChanges() {
    const result = spawnSync(
        "git",
        ["status", "--porcelain", ".agents", "skills-lock.json"],
        {
            cwd: rootDir,
            encoding: "utf8",
        },
    );

    return result.status === 0 && result.stdout.trim().length > 0;
}

function installSkill({ repo, skill }) {
    // eslint-disable-next-line no-console
    console.log(`\nInstalling skill "${skill}" from ${repo}...`);

    run("npx", [
        "skills",
        "add",
        repo,
        "--skill",
        skill,
        "--agents cursor, claude",
        "--yes",
    ]);
}

function restoreFromLockFile() {
    // eslint-disable-next-line no-console
    console.log("Restoring project skills from skills-lock.json...");

    run("npx", ["skills", "experimental_install", "--yes"]);
}

function updateSkills() {
    // eslint-disable-next-line no-console
    console.log("Updating project skills to their latest versions...");

    run("npx", ["skills", "update", "--yes", "--project"]);
}

function commitInstalledSkills() {
    if (!isGitRepo()) {
        // eslint-disable-next-line no-console
        console.log(
            "Skipping git commit because this directory is not a git repository.",
        );
        return;
    }

    if (!hasPendingSkillChanges()) {
        // eslint-disable-next-line no-console
        console.log("No skill file changes to commit.");
        return;
    }

    // eslint-disable-next-line no-console
    console.log("Committing installed agent skills...");

    run("git", ["add", ".agents", "skills-lock.json"]);

    const commit = spawnSync(
        "git",
        [
            "commit",
            "-m",
            "chore: install agent skills\n\nInstalled via scripts/install-skills.js during postinstall.",
        ],
        {
            cwd: rootDir,
            stdio: "inherit",
        },
    );

    if (commit.status !== 0) {
        // eslint-disable-next-line no-console
        console.warn(
            "Could not auto-commit agent skills. Commit them manually when ready:\n" +
                "  git add .agents skills-lock.json\n" +
                '  git commit -m "chore: install agent skills"',
        );
    }
}

async function main() {
    if (isCi) {
        // eslint-disable-next-line no-console
        console.log(
            "Skipped installing agent skills because process is running in a Continuous Integration environment.",
        );
        return;
    }

    const hasLockFile = existsSync(lockFile);
    const hasInstalledSkills = existsSync(skillsDir);

    if (updateOnly) {
        if (!hasLockFile) {
            throw new Error(
                "No skills-lock.json found. Run `node ./scripts/install-skills.js --force` first.",
            );
        }

        updateSkills();
        commitInstalledSkills();
        return;
    }

    if (hasLockFile && hasInstalledSkills && !forceInstall) {
        restoreFromLockFile();
        return;
    }

    // eslint-disable-next-line no-console
    console.log("Installing latest agent skills for this project...");

    for (const skill of skillsToInstall) {
        installSkill(skill);
    }

    const isFirstInstall = !hasLockFile || !hasInstalledSkills;
    if (isFirstInstall) {
        commitInstalledSkills();
    }
}

main().catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
});
