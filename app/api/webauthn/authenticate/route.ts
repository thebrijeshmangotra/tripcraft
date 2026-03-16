import { generateAuthenticationOptions } from "@simplewebauthn/server"
import { NextResponse } from "next/server"

export async function POST() {
  const options = await generateAuthenticationOptions({
    rpID: process.env.WEBAUTHN_RP_ID!,
    userVerification: "preferred",
  })

  return NextResponse.json(options)
}
