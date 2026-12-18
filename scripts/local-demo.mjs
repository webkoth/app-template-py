// Подготовка пустой копии на личном компьютере. Никаких подключений к VPS.
import { execFileSync } from "node:child_process"
import { randomBytes } from "node:crypto"
import { existsSync, writeFileSync } from "node:fs"
import { userInfo } from "node:os"

const target = new URL("../.env", import.meta.url)
const fail = (message) => {
  console.error(message)
  process.exit(1)
}
if (existsSync(target)) fail("Файл .env уже есть. Оставляю его как есть.")
if (process.env.DATABASE_URL || process.env.DATABASE_URL_E2E || process.env.APP_ENV) {
  fail("Откройте чистый терминал без переменных другого приложения.")
}
const login = process.env.PGUSER || userInfo().username
const port = process.env.PGPORT || "5432"
if (!/^\d{1,5}$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
  fail("Проверьте номер локального порта PGPORT.")
}
if (process.env.PGSERVICE || process.env.PGHOSTADDR || process.env.PGSERVICEFILE) {
  fail("Откройте терминал без внешней конфигурации PostgreSQL.")
}
const prefix = "demo_py_" + randomBytes(5).toString("hex")
const base = "postgresql://" + encodeURIComponent(login) + "@127.0.0.1:" + port + "/"
const names = [prefix + "_dev", prefix + "_e2e"]
for (const name of names) {
  try {
    execFileSync("createdb", ["-w", "-h", "127.0.0.1", "-p", port, "-U", login, name], {
      stdio: "inherit",
    })
    console.log("Создана локальная база", name)
  } catch {
    fail("Нужны createdb и право создавать базы в локальном PostgreSQL. Проверьте подключение по инструкции в README.")
  }
}
writeFileSync(target, [
  "APP_ENV=local",
  "COOKIE_SECURE=false",
  "APP_AUTH_SECRET=" + randomBytes(32).toString("hex"),
  "DATABASE_URL=" + base + names[0],
  "DATABASE_URL_E2E=" + base + names[1],
  "",
].join("\n"), { flag: "wx", mode: 0o600 })
console.log("Готово. Два адреса и ключ сохранены в .env. Не показывайте его в записи.")
