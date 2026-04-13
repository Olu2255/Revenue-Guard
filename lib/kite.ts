import type { KiteEventType, KiteLog } from "@/types/revenue";

interface KiteAttestationInput {
  eventType: KiteEventType;
  relatedEntityId: string;
  anomalyId?: string;
  timestamp: string;
  summary: string;
  status?: KiteLog["status"];
}

const hashAttestation = (payload: KiteAttestationInput) => {
  const source = JSON.stringify(payload);
  let hash = 2166136261;

  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }

  return `0x${(hash >>> 0).toString(16).padStart(8, "0")}${source.length
    .toString(16)
    .padStart(8, "0")}`;
};

export const writeKiteAttestation = (input: KiteAttestationInput): KiteLog => ({
  id: `kite-${input.eventType}-${input.relatedEntityId}`.toLowerCase(),
  eventType: input.eventType,
  relatedEntityId: input.relatedEntityId,
  anomalyId: input.anomalyId,
  timestamp: input.timestamp,
  attestationHash: hashAttestation(input),
  status: input.status ?? "confirmed",
  summary: input.summary
});
