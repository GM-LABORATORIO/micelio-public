# Micelio CaaS | Public Developer Hub

Welcome to the public repository of **Micelio**, the high-frequency settlement engine for climate assets. This repository provides the tools and documentation necessary to integrate environmental compensation directly into your retail checkout or enterprise application.

## 🌿 What is Micelio?

Micelio is a Carbon-as-a-Service (CaaS) infrastructure that converts heavy climate assets (Tonnages) into granular units (Grams). This allows for **Just-in-Time (JIT) Liquidation**, enabling micro-compensations at the point of sale.

## 📦 Contents

- **`api-spec.yaml`**: Full OpenAPI 3.0 specification for the Micelio Gateway.
- **`sdk/`**: Source code for the Micelio SDK (Node.js/Javascript).
- **`audit/`**: Verification tools to audit transaction hashes on-chain.

## 🚀 Getting Started

### 1. Obtain an API Key
To interact with our infrastructure, you need an API key.
- **Sandbox (Testnet)**: Register at [(https://micelio-caas.vercel.app/)]([https://micelio.app/dev](https://micelio-caas.vercel.app/docs) to get your sandbox key immediately.
- **Production (Mainnet)**: Requires an institutional verification process (KYB).

### 2. Basic Integration (Javascript)

```javascript
import { MicelioClient } from '@micelio/sdk';

const micelio = new MicelioClient({
  apiKey: 'your_api_key_here',
  environment: 'sandbox'
});

// Settle 5000 COP worth of carbon
const settlement = await micelio.settle({
  amount: 5000,
  currency: 'COP',
  project: 'P-32-KUMAVI'
});

console.log(`Settled! Audit Hash: ${settlement.hash}`);
```

## 🛡️ Trust & Transparency

Every transaction processed by Micelio generates an immutable record. You can verify any transaction hash using our public audit tool:
👉 [(https://micelio-caas.vercel.app/))

## 🏛️ License

The Micelio SDK is licensed under the MIT License. Documentation is licensed under CC BY 4.0.

---
*Micelio is a project by GM Labs.*
