# AEGIS Verifiable Agents

Verifiable agent identity and on-chain execution guardrails built on top of our multi-chain firewall (`https://github.com`).

Each autonomous agent is provisioned an isolated Terminal 3 (`T3N`) Decentralized Identifier (`did:t3n:...`), bound to an ERC-7579 smart account, AWS Nitro Enclave hardware measurement (`PCR0`), Succinct SP1 v6 verification key, and a 50/50 `AEGIS-BENCH-50` pass score on Base Sepolia (`84532`).

## Live Deployments (Base Sepolia — Chain ID 84532)
- **AegisAgentSecurityPassport:** `0xe4bff855aba58fe4e97fd13761f6c5d2ba992772`
- **AegisSessionRegistry (SP1 v6 + Nitro):** `0xb6DA5F3FF5224eafF7bf6A0D0EaB733E40591FaD`
- **AegisX402PaymentGuard:** `0x35f9E54442c5f4CDd0BABf5447222327aD0B6ecF`
- **AegisOracleGuard:** `0xD88Ae2c9Fc6c0C1dF2C42bB420d344E0EFFA6D60`
- **AegisExecutionHook:** `0x7673B12d5ec4EC4B26c961206ee498347e2b63a2`

## Documentation
- [Threat Model & Engineering Trade-Offs](docs/THREAT_MODEL.md)
- [Changelog](CHANGELOG.md)

## Local Development
```bash
export T3N_API_KEY="your_t3n_testnet_key"
npm install
npm run dev
```
