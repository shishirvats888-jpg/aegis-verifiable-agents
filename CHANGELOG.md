# Changelog

## v1.0.1 — Dec 14, 2026
- Fixed transaction hash interpolation in passport confirmation output.
- Updated `/api/t3-did` to provision unique `did:t3n:...` agent identities with default agent cards under `AEGIS-ZK` org without failing on zero-balance org transfers.
- Documented sequencer grace period, duplicate DID protection, and enclave cost trade-offs in `docs/THREAT_MODEL.md`.

## v1.0.0 — Dec 14, 2026
- Deployed `AegisAgentSecurityPassport.sol` to Base Sepolia (`0xe4bff855aba58fe4e97fd13761f6c5d2ba992772`).
- Integrated `@terminal3/t3n-sdk` testnet authentication and agent DID provisioning.
- Added unified multi-chain firewall dashboard and Slither + Foundry CI workflows.
