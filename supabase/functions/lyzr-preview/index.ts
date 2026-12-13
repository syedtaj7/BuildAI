import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// Calls the Lyzr build-preview agent on the server, so the Lyzr API key
// never reaches the browser. Set it with: supabase secrets set LYZR_API_KEY=...

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const AGENT_ID = "686514cd7850942a343f5112";

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const apiKey = Deno.env.get('LYZR_API_KEY');
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'LYZR_API_KEY is not set' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const { idea, prompt } = await req.json();

    const lyzrResponse = await fetch('https://agent-prod.studio.lyzr.ai/v3/inference/chat/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({
        user_id: "build-preview",
        agent_id: AGENT_ID,
        session_id: `${AGENT_ID}-${Date.now()}`,
        message: `Project: ${idea}\n\nRequirements: ${prompt}\n\nGenerate the following files for this project:\n- index.html: A complete HTML file referencing style.css and, if needed, Main.java.\n- style.css: CSS for the HTML.\n- Main.java: A Java file relevant to the project.\n\nReturn ONLY the response as a JSON object with this exact structure and nothing else:\n{\n  \"files\": {\n    \"index.html\": \"HTML code\",\n    \"style.css\": \"CSS code\",\n    \"Main.java\": \"Java code\"\n  },\n  \"instructions\": \"setup instructions\"\n}\nDO NOT include any explanations, markdown, or extra text. Only output the JSON object.`,
      }),
    });

    const text = await lyzrResponse.text();
    return new Response(JSON.stringify({ ok: lyzrResponse.ok, text }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
