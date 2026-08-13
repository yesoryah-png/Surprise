export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.pathname === "/proposal") {
    const cookie = context.request.headers.get("Cookie") || "";
    const expected = `proposal_session=${encodeURIComponent(context.env.PROPOSAL_SESSION_TOKEN)}`;

    if (!cookie.split(";").map(v => v.trim()).includes(expected)) {
      return Response.redirect(new URL("/", context.request.url).toString(), 303);
    }
  }

  return context.next();
}
