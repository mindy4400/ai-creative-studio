import {planCreative} from "../../../lib/creative.mjs";
export async function POST(request) {
  try { return Response.json(planCreative(await request.json())); }
  catch { return Response.json({error:"Invalid creative request"},{status:400}); }
}
