import PromptSync from "prompt-sync"
import response from "./llm.js"
import { getVectorStore } from "./pinecone.js"


let prompt = PromptSync()

let vectorStore = await getVectorStore();


while (true) {

    let input = prompt("Enter your question: ")

    const results = await vectorStore.similaritySearch(input, 3)
    const context = results.map((doc) => doc.pageContent).join("\n\n")

    const finalprompt = `You are a helpful assistant. Use the following context to answer the question.\n\nContext:\n${context}\n\nQuestion: ${input}\nAnswer:`

    let msg = await response(finalprompt)

    for await (const chunk of msg) {
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n\n")
}
