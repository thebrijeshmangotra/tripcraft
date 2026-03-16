import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import AppleProvider from "next-auth/providers/apple"
import CredentialsProvider from "next-auth/providers/credentials"
import { verifyAuthenticationResponse } from "@simplewebauthn/server"

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    AppleProvider({
      clientId: process.env.APPLE_ID!,
      clientSecret: process.env.APPLE_PRIVATE_KEY!,
    }),
    CredentialsProvider({
      id: "webauthn",
      name: "WebAuthn",
      credentials: {},
      async authorize(credentials: any) {
        const { response, expectedChallenge } = credentials
        
        try {
          const verification = await verifyAuthenticationResponse({
            response,
            expectedChallenge,
            expectedOrigin: process.env.WEBAUTHN_ORIGIN!,
            expectedRPID: process.env.WEBAUTHN_RP_ID!,
            authenticator: {
              credentialID: response.id,
              credentialPublicKey: Buffer.from(response.publicKey, 'base64'),
              counter: 0,
            },
          })

          if (verification.verified) {
            return {
              id: response.userHandle,
              email: `${response.userHandle}@passkey.local`,
            }
          }
        } catch (error) {
          console.error("WebAuthn verification failed:", error)
        }
        return null
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      // Auto-create user account on first sign-in
      return true
    },
    async session({ session, token }) {
      return session
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
}
