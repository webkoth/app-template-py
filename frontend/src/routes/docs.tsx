import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { api, unwrap } from "@/api/client"
import { MarkdownView } from "@/components/markdown-view"
import { PageMain } from "@/components/page-main"
import { RequestFailure } from "@/components/request-failure"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Имена — те же, что в разрешённом списке бэкенда (DOCUMENTS в
// features/meta/router.py). Сверять их глазами не нужно: имя уезжает в путь
// запроса, а тип пути сгенерирован из схемы. Проверено зондом — строка
// { name: "выдуманное" } в этом списке роняет tsc на вызове api.GET.
const DOCUMENTS = [
  { name: "onboarding", label: "Первый запуск" },
  { name: "checklist", label: "Что умеет" },
  { name: "agents", label: "Правила" },
] as const

type DocumentName = (typeof DOCUMENTS)[number]["name"]

export function DocsPage() {
  const [current, setCurrent] = useState<DocumentName>("onboarding")

  // Переменная зовётся doc, а не document: имя document занято глобальным
  // объектом страницы, и внутри компонента оно бы его перекрыло — код,
  // который дальше захочет настоящий document, молча получит ответ запроса.
  const doc = useQuery({
    queryKey: ["docs", current],
    // unwrap, а не `.data ?? null`: отказ иначе неотличим от пустого
    // документа. Документы тут не косметика — это правила, по которым
    // пишут код, и «правил нет» вместо «сервер не отдал» читается как
    // разрешение.
    queryFn: async () =>
      unwrap(
        await api.GET("/api/meta/docs/{name}", {
          params: { path: { name: current } },
        })
      ),
  })

  return (
    <PageMain>
      <h1 className="text-3xl font-semibold">Работа с ИИ</h1>
      <Tabs
        value={current}
        onValueChange={(v) => setCurrent(v as DocumentName)}
        className="mt-6 overflow-x-auto overflow-y-hidden"
      >
        <TabsList>
          {DOCUMENTS.map((item) => (
            <TabsTrigger key={item.name} value={item.name}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="mt-8">
        {doc.isPending ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : doc.isError ? (
          <RequestFailure error={doc.error} />
        ) : (
          <MarkdownView content={doc.data.content} />
        )}
      </div>
    </PageMain>
  )
}
