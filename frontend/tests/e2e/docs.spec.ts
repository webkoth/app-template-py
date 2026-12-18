import { expect, test } from "@playwright/test"

test("справка открывает первый запуск без списка служебных команд", async ({
  page,
}) => {
  await page.goto("/login")
  await page.getByLabel("Логин").fill("admin")
  await page.getByLabel("Пароль").fill("admin")
  await page.getByRole("button", { name: "Войти" }).click()
  await page.waitForURL("/")
  await page.goto("/docs")

  await expect(page.getByRole("tab")).toHaveText([
    "Первый запуск",
    "Что умеет",
    "Правила",
  ])
  await expect(page.getByText("/onboarding", { exact: true })).toBeVisible()
  await expect(page.getByText("$app-onboarding", { exact: true })).toBeVisible()
  await expect(page.getByText("brainstorming", { exact: true })).toBeVisible()
  await expect(page.getByText(/новую сессию/i)).toBeVisible()
  await expect(
    page.getByText(/(?:\/|\$app-)(?:check|status|logs|ship|rollback)\b/)
  ).toHaveCount(0)
})
