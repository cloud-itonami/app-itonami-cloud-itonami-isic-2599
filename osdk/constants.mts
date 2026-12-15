export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2599" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-259-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metalfabplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2599" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Fabrication Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2599 metal-fabrication shop plant operations covering production-batch logging, press-line maintenance scheduling, safety-concern flagging, and outbound fabricated-metal-produc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/metal-fab-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "PressLineEquipment": "equipmentId",
  "MaintenanceSchedule": "scheduleId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "shipmentId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
