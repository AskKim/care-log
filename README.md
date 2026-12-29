# `@askkim/care-log`

Care Log plugin for The Free Pedigree Project — consolidating Care Log entry/view logic (formerly Care Journal, renamed to match `care_logs` and avoid confusion with the separate Personal Journal route), the printable **Withdrawal Hold Poster**, and the **Veterinary Visit Packet**.

- **Version:** `0.1.0-alpha.5` (Alpha V1)
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Included modules:** Care Log (`HerdCareJournal.tsx`, `useHerdCareLogForm.ts`, `WeightTrendSvg.tsx`), `withdrawal-poster` (`WithdrawalPoster.tsx`, `withdrawalHoldPoster.ts`), `vet-visit-packet` (`VetPacketButton.tsx`, `vetVisitPacket.ts`) — 8 source files under `src/plugin/`

## Architectural Boundaries

- Basic animal `weightGrams` and the `care_logs` schema/types stay in core / `@askkim/pedigree-host`.
- **Herd** (desk view) and **Bench** (future gloved cageside view) share the same Care Log logic and validation from this plugin.
- Optional `showLegEarned` checkbox stays behind a prop/slot gated on the `shows` module.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
