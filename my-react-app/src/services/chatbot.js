import { chatbotService } from "./api";

export async function askHospitalChatbot(message, language = "en") {
  if (!message.trim()) {
    throw new Error("Please enter your question.");
  }

  const response = await chatbotService.ask(message, language);
  return response.data.answer;
}