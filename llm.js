import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"
dotenv.config()

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apikey: process.env.GROQ_API_KEY,
    temperature: 0,
});

let response = async (prompt) => {
    let msg = await llm.stream([
        {
            role: "user",
            content: prompt
        },
    ])

    return msg
}

export default response

