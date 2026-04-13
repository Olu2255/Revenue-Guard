# RevenueGuard AI

RevenueGuard AI is a hackathon MVP for an autonomous revenue intelligence agent.

The demo story is intentionally direct:

1. Monitor transaction data.
2. Detect revenue anomalies.
3. Execute the next best action.
4. Record the decision trail as Kite-style attestations.

## Pages

- `/` - landing page with product story, value proposition and autonomous workflow.
- `/dashboard` - executive dashboard with KPIs, revenue trend, anomalies, agent actions, Kite audit logs and incident details.

## Local Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## MVP Notes

- Transaction data lives in `data/transactions.ts`.
- Rule-based anomaly detection and action simulation live in `lib/revenue-agent.ts`.
- Kite attestation simulation lives in `lib/kite.ts`.
- Integrations and payments are mocked for demo clarity.
