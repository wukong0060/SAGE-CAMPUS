import { initialRecoveryItems, type RecoveryItem } from "./academic";

const STORAGE_KEY = "sage-campus:recovery";
const LEGACY_STORAGE_KEY = "sage-campus:recovery:v1";
const CURRENT_SCHEMA_VERSION = 2;

type StoredRecoveryEnvelope = {
  schemaVersion: number;
  updatedAt: string;
  items: RecoveryItem[];
};

export type RecoveryLoadResult = {
  items: RecoveryItem[];
  status: "ready" | "migrated" | "recovery_needed" | "unavailable";
  message?: string;
  rawData?: string;
};

export type RecoverySaveResult = {
  ok: boolean;
  message?: string;
};

function isRecoveryItem(value: unknown): value is RecoveryItem {
  if (!value || typeof value !== "object") return false;

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.detail === "string" &&
    (item.status === "open" || item.status === "in_progress" || item.status === "resolved") &&
    (item.priority === "high" || item.priority === "normal") &&
    typeof item.owner === "string"
  );
}

function isRecoveryItemArray(value: unknown): value is RecoveryItem[] {
  return Array.isArray(value) && value.every(isRecoveryItem);
}

function writeEnvelope(items: RecoveryItem[]): RecoverySaveResult {
  try {
    const envelope: StoredRecoveryEnvelope = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      items,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(envelope));
    return { ok: true };
  } catch {
    return {
      ok: false,
      message: "Browser storage is unavailable or full. Your current changes may not survive a reload.",
    };
  }
}

export function loadRecoveryItems(): RecoveryLoadResult {
  if (typeof window === "undefined") {
    return { items: initialRecoveryItems, status: "unavailable" };
  }

  let raw: string | null;
  let legacy = false;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      legacy = raw !== null;
    }
  } catch {
    return {
      items: initialRecoveryItems,
      status: "unavailable",
      message: "Browser storage could not be read. Changes may only last for this session.",
    };
  }

  if (raw === null) return { items: initialRecoveryItems, status: "ready" };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return {
      items: initialRecoveryItems,
      status: "recovery_needed",
      message: "Saved recovery data is not valid JSON. It has been preserved and will not be overwritten automatically.",
      rawData: raw,
    };
  }

  // Migrate the original v1 array format only after every record passes validation.
  if (legacy && isRecoveryItemArray(parsed)) {
    const migration = writeEnvelope(parsed);
    if (migration.ok) {
      try {
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch {
        // The new copy is already saved; leave the legacy copy as a harmless backup.
      }
      return { items: parsed, status: "migrated" };
    }
    return {
      items: parsed,
      status: "unavailable",
      message: migration.message ?? "Legacy recovery data could not be migrated. The original has been preserved.",
      rawData: raw,
    };
  }

  if (!legacy && isRecoveryItemArray(parsed)) {
    // Accept a validated array at the current key as a pre-envelope development snapshot.
    const migration = writeEnvelope(parsed);
    return {
      items: parsed,
      status: migration.ok ? "migrated" : "unavailable",
      message: migration.message,
    };
  }

  if (!parsed || typeof parsed !== "object") {
    return {
      items: initialRecoveryItems,
      status: "recovery_needed",
      message: "Saved recovery data has an unsupported format. It has been preserved and will not be overwritten automatically.",
      rawData: raw,
    };
  }

  const envelope = parsed as Partial<StoredRecoveryEnvelope>;
  if (typeof envelope.schemaVersion === "number" && envelope.schemaVersion > CURRENT_SCHEMA_VERSION) {
    return {
      items: initialRecoveryItems,
      status: "recovery_needed",
      message: `Saved recovery data uses a newer format (version ${envelope.schemaVersion}). It has been preserved to prevent data loss.`,
      rawData: raw,
    };
  }

  if (
    envelope.schemaVersion === CURRENT_SCHEMA_VERSION &&
    typeof envelope.updatedAt === "string" &&
    isRecoveryItemArray(envelope.items)
  ) {
    return { items: envelope.items, status: "ready" };
  }

  return {
    items: initialRecoveryItems,
    status: "recovery_needed",
    message: "Saved recovery data could not be validated. It has been preserved and will not be overwritten automatically.",
    rawData: raw,
  };
}

export function saveRecoveryItems(items: RecoveryItem[]): RecoverySaveResult {
  if (typeof window === "undefined") {
    return { ok: false, message: "Recovery data can only be saved in a browser session." };
  }

  if (!isRecoveryItemArray(items)) {
    return { ok: false, message: "Recovery data failed validation and was not saved." };
  }

  return writeEnvelope(items);
}

export function downloadRecoveryBackup(rawData: string): void {
  if (typeof window === "undefined") return;

  const blob = new Blob([rawData], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sage-campus-recovery-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
