export function planCreative(input) {
  if (!input || typeof input.topic !== "string" || !input.topic.trim()) throw new Error("Topic is required");
  const duration = input.duration ?? 30;
  if (![15,30,60].includes(duration)) throw new Error("Unsupported duration");
  const ratio = input.ratio ?? "16:9";
  if (!["16:9","9:16"].includes(ratio)) throw new Error("Unsupported ratio");
  return { mode: "mock", topic: input.topic.trim(), duration, ratio, scenes: ["Opening","Development","Conflict","Resolution","Reveal","Ending"].map((beat,i)=>({number:i+1,beat,start:i*duration/6,end:(i+1)*duration/6})) };
}
