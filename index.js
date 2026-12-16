import { ChatGroq } from "@langchain/groq"
import promptSync from "prompt-sync"

import dotenv from "dotenv"
dotenv.config()

let prompt = promptSync()

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apikey: process.env.GROQ_API_KEY,
})

while (true) {

    let input = prompt("Enter your question: ")

    const response = await llm.stream([
        {
            role: "user",
            content: input
        },
    ])

    for await (const chunk of response) {
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n\n")
}