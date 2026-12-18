// Одна инструкция на задачу. Проверяем ссылки для всех трёх редакторов
// даже в распакованном ZIP без Git, сервера и установленных библиотек.
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8")
const files = (path) => readdirSync(new URL("../" + path, import.meta.url)).sort()
const guide = read("COMMANDS.md")
const commands = files("docs/commands").filter((name) => name.endsWith(".md"))
const skills = files(".claude/skills").filter((name) => !name.startsWith("LICENSE"))
const entries = new Set()

function entry(name, target) {
  const id = "app-" + name
  const path = ".agents/skills/" + id + "/SKILL.md"
  const s = read(path)
  assert(!entries.has(id), "Повтор имени " + id)
  entries.add(id)
  assert(s.includes("\nname: " + id + "\n") && s.includes(target), path)
  assert(guide.includes("$" + id + "`") && guide.includes("](" + target + ")"), target)
}

for (const file of commands) {
  const name = file.slice(0, -3)
  const target = "docs/commands/" + file
  assert(read(target).startsWith("# /" + name + " "), target)
  for (const editor of [".claude", ".cursor"]) {
    const wrapper = editor + "/commands/" + file
    assert(read(wrapper).includes(target), wrapper)
  }
  entry(name, target)
}

for (const name of skills) {
  const target = ".claude/skills/" + name + "/SKILL.md"
  assert(read(target).includes("\nname: " + name + "\n"), target)
  entry(name, target)
}

for (const name of ["ship", "rollback"]) {
  assert(read(".claude/commands/" + name + ".md").includes("disable-model-invocation: true"))
  assert(read(".agents/skills/app-" + name + "/agents/openai.yaml").includes("allow_implicit_invocation: false"))
}
console.log("Проверены команды (" + commands.length + ") и навыки (" + skills.length + ")")
