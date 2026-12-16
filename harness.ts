import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { type Message } from "../llama-sdk/src/types.ts";
import { runAgent } from "./agent.ts";

const prompt = createInterface({input: stdin,output: stdout});
const messages: Message[] = [{ role: "assistant",content: "You are a helpful coding assistant."}]
  
while (true) {
  const ask = await prompt.question("\nyou> ");

  if(!ask.trim()){
    continue
  }

  if(ask.trim().toLowerCase() === "exit") {
    break;
  }

  messages.push({role: "user",content: ask })
  await runAgent(messages);
 
}
