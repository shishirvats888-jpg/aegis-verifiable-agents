import { NextResponse } from "next/server";
import {
  T3nClient,
  setEnvironment,
  loadWasmComponent,
  resolveTrustAnchor,
  eth_get_address,
  metamask_sign,
  createEthAuthInput,
} from "@terminal3/t3n-sdk";

const ORG_DID = "did:t3n:aebd4beccd75b72235de716d8212a36c857046cf";

async function getClient() {
  setEnvironment("testnet");
  const key = process.env.T3N_API_KEY;
  if (!key) throw new Error("Missing T3N_API_KEY in environment");
  const hexKey = (key.startsWith("0x") ? key : `0x${key}`) as `0x${string}`;
  const trustAnchor = await resolveTrustAnchor("testnet");
  const signerAddr = eth_get_address(hexKey);
  const client = new T3nClient({
    trustAnchor,
    wasmComponent: await loadWasmComponent(),
    handlers: { EthSign: metamask_sign(signerAddr, undefined, hexKey) },
  });
  await client.handshake();
  const session = await client.authenticate(createEthAuthInput(signerAddr));
  return { client, tenantDid: session.value };
}

export async function GET() {
  try {
    const { tenantDid } = await getClient();
    return NextResponse.json({ connected: true, tenantDid, orgDid: ORG_DID });
  } catch (err: any) {
    return NextResponse.json({ connected: false, error: err?.message || "T3N connection error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const label = String(body.agentName || "aegis-agent").slice(0, 32);
    const { client, tenantDid } = await getClient();
    const created = await client.createAgent(ORG_DID, `${label}-${Date.now().toString().slice(-5)}`, {
      defaultCard: true,
    });
    const agentDid = created.agentDid.value;
    return NextResponse.json({
      ok: true,
      tenantDid,
      orgDid: ORG_DID,
      agentDid,
      creditsAllocated: "20,000 Tenant Pool",
      uniqueAgentsCount: "Active",
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || "Agent provisioning failed" }, { status: 500 });
  }
}
