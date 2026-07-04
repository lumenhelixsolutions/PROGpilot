import TronCard, { TronCardContent, TronCardHeader, TronCardTitle } from "@/components/tron-card"
import TronButton from "@/components/tron-button"
import Link from "next/link"

export default function SetupAlert() {
  return (
    <div className="mx-auto max-w-3xl w-full">
      <div className="mb-6 p-4 border-2 border-orange-500/30 bg-orange-500/10 rounded-lg backdrop-blur-sm">
        <div className="text-orange-400 font-mono font-bold mb-2">⚠️ DATABASE NOT CONFIGURED</div>
        <div className="text-orange-300 text-sm">
          PREVIEW MODE ACTIVE • DATABASE_URL REQUIRED FOR FULL FUNCTIONALITY
          <br />
          AUTHENTICATION: DEMO MODE • DATA OPERATIONS: DISABLED
        </div>
      </div>

      <TronCard glowColor="orange">
        <TronCardHeader>
          <TronCardTitle>SYSTEM INITIALIZATION REQUIRED</TronCardTitle>
        </TronCardHeader>
        <TronCardContent className="text-sm grid gap-4">
          <ol className="list-decimal ml-6 grid gap-2 font-mono text-cyan-300">
            <li>CREATE NEON POSTGRES DATABASE</li>
            <li className="ml-4">
              VERCEL PROJECT SETTINGS → ENVIRONMENT VARIABLES:
              <ul className="list-disc ml-6 mt-1 space-y-1 text-cyan-400">
                <li>DATABASE_URL = postgres://user:password@host/db</li>
                <li>APP_SECRET = [RANDOM_STRING_32_CHARS]</li>
                <li>NEXT_PUBLIC_VERCEL_URL = yourapp.vercel.app</li>
                <li>FACEBOOK_APP_ID + FACEBOOK_APP_SECRET</li>
                <li>GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET</li>
              </ul>
            </li>
            <li>EXECUTE scripts/init-db.sql IN DATABASE</li>
            <li>REDEPLOY → FULL SYSTEM ACTIVATION</li>
          </ol>
          <div className="pt-4">
            <TronButton asChild>
              <Link href="https://neon.tech">OPEN NEON DATABASE</Link>
            </TronButton>
          </div>
        </TronCardContent>
      </TronCard>
    </div>
  )
}
