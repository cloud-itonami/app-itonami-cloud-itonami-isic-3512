export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityrenewableenergyoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3512" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Renewable Energy Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3512 community energy operations covering site intake, grid interconnection, battery dispatch, and settlement finalization for renewable-energy assets." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-renewable-energy-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnergySite": "siteId",
  "GridInterconnection": "interconnectionId",
  "BatteryDispatch": "dispatchId",
  "SettlementRecord": "settlementId",
  "EnergyAsset": "assetId",
  "GridPolicyGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "register-energy-site": {
    "objectType": "EnergySite",
    "primaryKey": "siteId"
  },
  "verify-grid-tariff": {
    "objectType": "GridInterconnection",
    "primaryKey": "interconnectionId"
  },
  "screen-battery-dispatch": {
    "objectType": "BatteryDispatch",
    "primaryKey": "dispatchId"
  },
  "finalize-settlement": {
    "objectType": "SettlementRecord",
    "primaryKey": "settlementId"
  },
  "activate-grid-policy": {
    "objectType": "GridPolicyGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
