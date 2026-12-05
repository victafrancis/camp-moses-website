import { NextResponse } from "next/server"

// Newsletter sign-ups for both campmoses.org and giftcanada.org go to Sender (sender.net).
// Vercel settings: SENDER_API_TOKEN (Sender > Settings > API access tokens) and
// SENDER_GROUP_ID (the "Website sign-ups" group, id dJ2JQv; used if the variable is not set).
const SENDER_API_URL = "https://api.sender.net/v2/subscribers"
const DEFAULT_GROUP_ID = "dJ2JQv"

// giftcanada.org is a static site, so its form posts here from the browser.
const ALLOWED_ORIGINS = new Set([
  "https://giftcanada.org",
  "https://www.giftcanada.org",
  "https://campmoses.org",
  "https://www.campmoses.org",
])

function corsHeaders(origin: string | null): Record<string, string> {
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return {}
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function OPTIONS(request: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request.headers.get("origin")) })
}

export async function POST(request: Request) {
  const headers = corsHeaders(request.headers.get("origin"))
  try {
    const { email } = (await request.json()) as { email?: string }
    const cleanEmail = (email || "").trim().toLowerCase()

    if (!cleanEmail || !EMAIL_RE.test(cleanEmail) || cleanEmail.length > 254) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400, headers })
    }

    const token = process.env.SENDER_API_TOKEN
    const groupId = process.env.SENDER_GROUP_ID || DEFAULT_GROUP_ID

    if (!token) {
      console.error("Subscribe: SENDER_API_TOKEN is not set in Vercel")
      return NextResponse.json({ error: "Sign-ups are not available right now." }, { status: 500, headers })
    }

    const response = await fetch(SENDER_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        email: cleanEmail,
        groups: [groupId],
        trigger_automation: false,
      }),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      const message = String(data?.message || "")
      // Someone already on the list: treat as a success, they will keep getting the newsletter.
      if (/already|exists|taken/i.test(message)) {
        return NextResponse.json({ success: true }, { headers })
      }
      console.error("Sender subscribe failed:", response.status, message)
      return NextResponse.json({ error: "We couldn't subscribe you right now. Please try again." }, { status: 502, headers })
    }

    return NextResponse.json({ success: true }, { headers })
  } catch (error) {
    console.error("Subscribe error:", error)
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500, headers })
  }
}
