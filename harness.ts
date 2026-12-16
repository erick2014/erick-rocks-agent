import { createInterface } from "node:readline/promises";
import { type Message, LllamaCpp } from "../llama-sdk/src/index.ts";
import { stdin, stdout } from "node:process";

const terminal = createInterface({input: stdin,output: stdout});
const client = new LllamaCpp({ baseUrl: "http://localhost:8080/v1" });
const messages: Message[] = [
 {
    role: "assistant",
    content: "You are a helpful coding assistant."
  }
]
  
  while (true) {
    const ask = await terminal.question("\nyou> ");
    if(!ask.trim()){
      continue
    }
    if(ask.trim().toLowerCase() === "exit") {
      break;
    }

    messages.push({role: "user",content: ask })
    const response = await client.messages.create({messages});
    // Add the assistant's response to the messages array
    messages.push({role: "assistant",content: response.content })
    console.log("assistant>",response.content);
  }
