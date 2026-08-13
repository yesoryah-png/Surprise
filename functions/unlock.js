export async function onRequestPost(context) {
  const form = await context.request.formData();
  const password = String(form.get("password") || "");

  if (password !== context.env.PROPOSAL_PASSWORD) {
    return new Response(
      '<!doctype html><html><body style="background:#160b12;color:white;text-align:center;padding:20vh 10%;font-family:Arial"><h1>Not quite ❤️</h1><p><a style="color:#e7c88b" href="/">Try again</a></p></body></html>',
      {status:401, headers:{"Content-Type":"text/html; charset=UTF-8","Cache-Control":"no-store"}}
    );
  }

  return new Response(null, {
    status:303,
    headers:{
      "Location":"/proposal",
      "Set-Cookie":`proposal_session=${encodeURIComponent(context.env.PROPOSAL_SESSION_TOKEN)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=1800`,
      "Cache-Control":"no-store"
    }
  });
}
