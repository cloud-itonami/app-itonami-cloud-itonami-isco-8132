export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8132" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-813-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.photolabcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8132" as const;
export const ONTOLOGY_DISPLAY_NAME = "Photographic Products Plant Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8132 (Photographic Products Machine Operators): governs plant scheduling, crew task assignment, chemical safety compliance, and supply-chain coordination for a film/photo processi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/photo-lab-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PhotoLabCrewMember": "entityId",
  "ProcessingTask": "entityId",
  "ChemicalSafetyRecord": "entityId",
  "SupplyCoordinationOrder": "entityId",
  "MachineOperationLog": "entityId",
  "GovernorApprovalRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "PhotoLabCrewMember",
    "primaryKey": "entityId"
  },
  "escalate-governor-review": {
    "objectType": "GovernorApprovalRecord",
    "primaryKey": "entityId"
  },
  "log-machine-operation": {
    "objectType": "MachineOperationLog",
    "primaryKey": "entityId"
  },
  "verify-chemical-compliance": {
    "objectType": "ChemicalSafetyRecord",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyCoordinationOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
