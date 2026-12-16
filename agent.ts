import { type Message, LllamaCpp } from "../llama-sdk/src/index.ts";
const client = new LllamaCpp({ baseUrl: "http://localhost:8080/v1" });

export async function runAgent(messages: Message[]) {
  const response = await client.messages.create({messages});
  console.log("assistant>",response.content);
}