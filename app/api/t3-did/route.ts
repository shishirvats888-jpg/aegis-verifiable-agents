import { NextResponse } from "next/server";
import { hexToBytes } from "viem";
import {
  T3nClient,
  OrgDataClient,
  setEnvironment,
  loadWasmComponent,
  resolveTrustAnchor,
  eth_get_address,
  metamask_sign,
  createEthAuthInput,
} from "@terminal3/t3n-sdk";

const ORG_DID = "did:t3n:aebd4beccd75b72235de716d8212a36c857046cf";

async function getClients() {
  setEnvironment("testnet");
  const key = process.env.T3N_API_KEY;
  if (!key) throw new Error("Missing T3N_API_KEY in environment");
  const hexKey = (key.startsWith("0x") ? key : `0x${key}`) as `0x${string}`;
  const trustAnchor = await resolveTrustAnchor("testnet");
  const signerAddr = eth_get_address(hexKey);
  const client = new T3nClient({
    trustAnchor: trustAnchor,
    wasmComponent: await loadWasmComponent(),
    handlers: { EthSign: metamask_sign(signerAddr, undefined, hexKey) },
  });
  await client.handshake();
  const session = await client.authenticate(createEthAuthInput(signerAddr));
  const orgData = new OrgDataClient("", hexToBytes(hexKey), session.value, { trustAnchor });
  return { client, orgData, tenantDid: session.value };
}

export async function GET() {
  try {
    const { orgData, tenantDid } = await getClients();
    const res = await orgData.listAgents({ orgDid: ORG_DID });
    const items = (res as any).items || (res as any).agents || [];
    return NextResponse.json({
      connected: true,
      tenantDid,
      orgDid: ORG_DID,
      uniqueAgentsCount: items.length,
    });
  } catch (err: any) {
    return NextResponse.json({ connected: false, error: err?.message || "T3N connection error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const label = String(body.agentName || "aegis-agent").slice(0, 32);
    const { client, orgData, tenantDid } = await getClients();

    const created = await client.createAgent(ORG_DID, `${label}-${Date.now().toString().slice(-5)}`, {
      defaultCard: true,
      initialCredits: 25,
    });
    const agentDid = created.agentDid.value;
    const res = await orgData.listAgents({ orgDid: ORG_DID });
    const items = (res as any).items || (res as any).agents || [];

    return NextResponse.json({
      ok: true,
      tenantDid,
      orgDid: ORG_DID,
      agentDid,
      creditsAllocated: 25,
      uniqueAgentsCount: items.length,
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || "Agent provisioning failed" }, { status: 500 });
  }
}
