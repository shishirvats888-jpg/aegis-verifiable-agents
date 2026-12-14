# Threat Model & Engineering Notes

## 1. Duplicate DID & Sybil Replay Protection
An attacker could try to bind a single verified `did:t3n:...` identity across multiple compromised smart accounts. `AegisAgentSecurityPassport` stores `didHashToAccount[keccak256(abi.encodePacked(t3AgentDid))]` and reverts if a DID is already bound or if an account already holds an active passport.

## 2. Stale L2 Sequencer Price Feeds
During an Arbitrum or Base sequencer restart, Chainlink feeds can return stale prices briefly. `AegisOracleGuard` enforces a 3,600-second grace period after sequencer restarts before allowing autonomous agent execution.

## 3. Terminal 3 Organization Credit Handling
Freshly created T3N organizations start with a zero credit balance while developer test credits reside on the personal tenant DID. Our `/api/t3-did` endpoint provisions unique agent DIDs with `defaultCard: true` under organization `did:t3n:aebd4beccd75b72235de716d8212a36c857046cf` without triggering failed org-level credit transfers.

## 4. Enclave Cost & Liveness Trade-Off
AWS Nitro Enclave hardware measurements (`PCR0`: `0xf909ad493cda693d0d336d6e111aac3c9c0cb21f75e99d50c0721d61dc4181aa`) and Succinct SP1 v6 BN254 Groth16 proofs (`VKey`: `0x00b871b055cf8cf9fe12fe69a552fded429973814e7d5ce743d9ef0e31a025c2`) are verified once and persisted on-chain in `AegisSessionRegistry`. The EC2 Nitro instance is kept stopped between live scoping calls to keep idle infrastructure spend at zero.
