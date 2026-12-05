import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabaseAdmin'
import {
  authenticateDevice,
  deviceFailureResponse,
  isDeviceFailure,
  readJson,
  resolveBabyForDevice,
} from '@/lib/deviceAuth'
import { toggleNursing } from '@/lib/device/server'

// La puerta que usa un Shortcut de iOS para alternar la lactancia sin login:
// "L" o "R" arranca, corta o cambia de lado, igual que los botones del
// dashboard. Se autentica con un token de dispositivo con scope quick_nurse
// (device_tokens, 0007). Lo normal es clavarlo al bebé:
// `pnpm device-token create --family <uuid> --baby <uuid> --label ... --scope quick_nurse`.
//
// Expected request:
//   POST /api/quick/nurse
//   Header: Authorization: Bearer <token de dispositivo>
//   Body: { side: 'left' | 'right', baby_id? }
//
// Response body always has a `message` string meant to be read back
// via the Shortcut's "Show Notification" / "Show Result" step, e.g.
// "Nursing (left) started — 6:42 PM".

export async function POST(req: NextRequest) {
  const supabase = createAdminClient()
  const identity = await authenticateDevice(req, supabase, 'quick_nurse')
  if (isDeviceFailure(identity)) return deviceFailureResponse(identity)

  const body = await readJson<{ side?: unknown; baby_id?: unknown }>(req)
  const side = body?.side
  if (side !== 'left' && side !== 'right') {
    return NextResponse.json({ error: "side must be 'left' or 'right'" }, { status: 400 })
  }

  const target = await resolveBabyForDevice(supabase, identity, body?.baby_id)
  if (isDeviceFailure(target)) return deviceFailureResponse(target)

  const result = await toggleNursing(supabase, target.babyId, side)
  if (isDeviceFailure(result)) return deviceFailureResponse(result)

  return NextResponse.json({ ok: true, ...result })
}
