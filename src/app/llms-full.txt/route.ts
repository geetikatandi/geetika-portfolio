import { llms } from "@/lib/llms";

export function GET() {
  return llms(true);
}
