// Работает и в ZIP без Git, установленных пакетов и базы данных.
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8")
const files = (path) => readdirSync(new URL("../" + path, import.meta.url)).sort()
const entry = "docs/commands/onboarding.md"
const rules = read("AGENTS.md")

assert.deepEqual(files("docs/commands"), ["onboarding.md"])
for (const editor of [".claude", ".cursor"]) {
  const dir = editor + "/commands"
  assert.deepEqual(files(dir), ["onboarding.md"], dir)
  assert(read(dir + "/onboarding.md").includes(entry), dir)
}

const codex = ".agents/skills"
const projectEntries = files(codex).filter((name) => name.startsWith("app-"))
assert.deepEqual(projectEntries, ["app-onboarding"])
const wrapper = read(codex + "/app-onboarding/SKILL.md")
assert(wrapper.includes("\nname: app-onboarding\n") && wrapper.includes(entry))
// Установка заканчивается входом. Сбор требований относится к новой сессии.
const setup = read(entry)
assert(
  setup.includes("scripts/local-demo.mjs") &&
    setup.includes("первого администратора")
)
assert(
  !/CHECKLIST|brainstorming|workflows\/check|начать со своей задачи|реализуй первый сценарий/i.test(
    setup,
  )
)
for (const command of [
  "uv sync --frozen --group lint",
  "npm ci",
  "make migrate",
  "make dev",
  "python -m app.worker",
]) {
  assert(setup.includes(command), command)
}
for (const path of ["AGENTS.md", "README.md", "COMMANDS.md", "ONBOARDING.md"]) {
  const text = read(path)
  assert(
    /нов(ую|ой|ая) сесси/iu.test(text) &&
      text.includes("brainstorming") &&
      text.includes("Superpowers"),
    path,
  )
}
assert(
  rules.includes("docs/superpowers/specs/") &&
    rules.includes("docs/superpowers/plans/")
)

for (const name of ["check", "status", "logs", "ship", "rollback"]) {
  const path = "docs/workflows/" + name + ".md"
  assert(rules.includes(path) && read(path).startsWith("# "), path)
}
for (const name of ["brainstorming", "writing-plans", "executing-plans",
  "test-driven-development", "systematic-debugging", "shadcn"]) {
  const path = ".claude/skills/" + name + "/SKILL.md"
  const header = read(path).split("---")[1]
  assert(header.includes("user-invocable: false") && rules.includes(path), path)
}
for (const path of ["README.md", "COMMANDS.md", "AGENTS.md", entry, "CLAUDE.md", ".cursor/rules/project.mdc"]) {
  const text = read(path)
  assert(!/(?:^|[\s`(])(?:\/|\$app-)(check|status|logs|ship|rollback)\b/m.test(text), path)
  if (["README.md", "COMMANDS.md"].includes(path)) {
    assert(text.includes("/onboarding") && text.includes("$app-onboarding"), path)
  }
}
console.log("Проверены запуск, пять внутренних инструкций и шесть навыков")
