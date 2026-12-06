/**
 * Cloudflare Pages Edge Middleware
 * 1. Consolidates www.netpayscale.uk -> https://netpayscale.uk/ via single-hop 301 Permanent Redirect.
 * 2. Permanently 301-redirects retired programmatic /calculator/* role-region spokes (and /calculator/)
 *    to their canonical /roles/<roleSlug>/ pillar pages (single hop, consolidating crawl budget & equity).
 * 3. Protects *.pages.dev preview hosts from search engine indexation with X-Robots-Tag: noindex, nofollow.
 */

const VALID_ROLE_SLUGS = new Set([
  "acp",
  "advanced-paramedic",
  "assistant-practitioner",
  "associate-director",
  "chief-operating-officer",
  "chief-pharmacist",
  "clinical-director",
  "clinical-manager",
  "clinical-support-worker",
  "consultant-psychologist",
  "consultant-scientist",
  "deputy-director-nursing",
  "director-of-nursing",
  "director-of-operations",
  "emergency-care-assistant",
  "head-of-nursing",
  "head-of-service",
  "healthcare-assistant",
  "matron",
  "midwife",
  "nurse",
  "nurse-consultant",
  "nursing-associate",
  "occupational-therapist",
  "paramedic",
  "pharmacist",
  "pharmacy-assistant",
  "pharmacy-technician",
  "phlebotomist",
  "physiotherapist",
  "psychologist",
  "radiographer",
  "senior-healthcare-assistant",
  "senior-matron",
  "senior-paramedic",
  "service-manager",
  "sister-charge-nurse",
  "specialist-midwife",
  "specialist-physiotherapist",
  "specialist-radiographer",
  "ward-manager",
]);

function resolveCalculatorRedirect(pathname) {
  if (pathname === "/calculator" || pathname === "/calculator/") {
    return "/roles/";
  }
  if (!pathname.startsWith("/calculator/")) {
    return null;
  }
  const rest = pathname.slice("/calculator/".length).replace(/\/+$/, "");
  const slug = rest.split("/")[0];
  const match = slug.match(/^band-(?:\d+[a-d]?)-(.+)-salary-[a-z-]+$/i);
  if (match) {
    const roleSlug = match[1].toLowerCase();
    if (VALID_ROLE_SLUGS.has(roleSlug)) {
      return `/roles/${roleSlug}/`;
    }
  }
  return "/roles/";
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  // Single-hop 301 for retired /calculator/* programmatic spokes (on both apex and www)
  const calcTarget = resolveCalculatorRedirect(url.pathname);
  if (calcTarget) {
    return Response.redirect(`https://netpayscale.uk${calcTarget}`, 301);
  }

  // Enforce apex domain over www subdomain (single-hop 301, preserving trailing-slash parity)
  if (host === "www.netpayscale.uk") {
    let targetPath = url.pathname;
    const hasExtension = /\.[a-z0-9]{1,8}$/i.test(targetPath);
    if (!hasExtension && !targetPath.endsWith("/")) {
      targetPath += "/";
    }
    const destination = `https://netpayscale.uk${targetPath}${url.search}`;
    return Response.redirect(destination, 301);
  }

  // Pass through to static asset / Next.js export
  const response = await context.next();

  // Prevent search indexation of *.pages.dev staging/preview mirrors
  if (host.endsWith(".pages.dev")) {
    const newResponse = new Response(response.body, response);
    newResponse.headers.set("X-Robots-Tag", "noindex, nofollow");
    return newResponse;
  }

  return response;
}
