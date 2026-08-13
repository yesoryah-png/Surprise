export async function onRequestGet(context) {
  const message = context.env.PROPOSAL_MESSAGE;

  if (!message) return new Response("Proposal not configured.", {status:500});

  const safe = message.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>A Little Something ❤️</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:linear-gradient(135deg,#160b12,#2b101c);color:#fff7f0;font-family:Arial,sans-serif}.page{min-height:100vh;display:grid;place-items:center;padding:24px}.card{width:min(92vw,720px);padding:clamp(30px,7vw,65px);text-align:center;border:1px solid rgba(231,200,139,.25);border-radius:28px;background:rgba(36,16,27,.9);box-shadow:0 30px 80px #0008}.message{font-family:Georgia,serif;font-size:clamp(1.35rem,3vw,1.75rem);line-height:1.4}.message p{margin:0 0 16px}.to-you{color:#f5dfad;font-size:1.7em;font-weight:600}.divider{margin:30px 0;color:#e75c7c}.transition{color:#d7c4c9;font-style:italic}.question,h2{font-family:Georgia,serif}.question{font-size:clamp(3rem,9vw,5.8rem);margin:0}.ring{font-size:3rem;margin:22px}.buttons{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}button{border:0;border-radius:14px;padding:14px 20px;font-weight:bold;cursor:pointer}.yes{background:#8e2446;color:white}.think{background:#ffffff18;color:white}.answer{color:#f5dfad;min-height:28px}
</style>
</head>
<body><main class="page"><section class="card">
<div class="message">${safe}</div>
<div class="divider">♥</div>
<p class="transition">And after all these feelings, there is only one question left…</p>
<h2>Will the Beauty<br>marry the Beast?</h2>
<p>Saji,</p>
<p class="question">Will you marry me?</p>
<div class="ring">💍</div>
<div class="buttons"><button class="yes" onclick="yes()">Yes ❤️</button><button class="think" onclick="think()">I need to think 😭</button></div>
<p id="answer" class="answer"></p>
</section></main>
<script>
function think(){document.getElementById("answer").textContent="Okay… I'll wait. But I'm really hoping for that YES. 🥹❤️";}
function yes(){document.getElementById("answer").textContent="You just made the Beast the happiest person alive. ❤️";}
</script>
</body></html>`;

  return new Response(html, {
    headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"private, no-store",
      "X-Content-Type-Options":"nosniff",
      "X-Frame-Options":"DENY",
      "Referrer-Policy":"no-referrer"
    }
  });
}
