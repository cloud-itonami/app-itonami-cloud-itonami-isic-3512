import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3512 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnergySite = defineObject({
  apiName: "EnergySite",
  displayName: "Energy Site",
  pluralDisplayName: "Energy Sites",
  description: "A physical location hosting renewable-energy generation or storage assets, registered under ISIC 3512 transmission and distribution.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    latitude: dbl(),
    longitude: dbl(),
    capacityKw: dbl(),
    commissionedAt: ts(),
    isActive: bool(),
    dispatchId: str(),
    settlementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridInterconnection = defineObject({
  apiName: "GridInterconnection",
  displayName: "Grid Interconnection",
  pluralDisplayName: "Grid Interconnections",
  description: "An interconnection agreement linking an energy site to the transmission and distribution grid, including tariff verification status.",
  primaryKeyPropertyApiName: "interconnectionId",
  titlePropertyApiName: "interconnectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    interconnectionId: str(),
    gridOperatorCode: str(),
    tariffClass: str(),
    verifiedAt: ts(),
    isVerified: bool(),
    voltageLevelKv: int(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBatteryDispatch = defineObject({
  apiName: "BatteryDispatch",
  displayName: "Battery Dispatch",
  pluralDisplayName: "Battery Dispatchs",
  description: "A dispatch event for stored energy from a battery asset, tracking charge/discharge cycles and grid-stability screening results.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    dispatchedKwh: dbl(),
    dispatchDirection: str(),
    stabilityScreenScore: dbl(),
    dispatchedAt: ts(),
    isScreened: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A financial settlement record finalizing energy transactions for a given period, including community-benefit accounting.",
  primaryKeyPropertyApiName: "settlementId",
  titlePropertyApiName: "settlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    settlementId: str(),
    settlementPeriod: str(),
    totalAmountYen: dbl(),
    communityBenefitScore: dbl(),
    finalizedAt: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyAsset = defineObject({
  apiName: "EnergyAsset",
  displayName: "Energy Asset",
  pluralDisplayName: "Energy Assets",
  description: "A physical generation or storage asset (solar panel, battery unit, etc.) deployed at an energy site.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    assetType: str(),
    ratedCapacityKw: dbl(),
    installedAt: ts(),
    isOperational: bool(),
    maintenanceIntervalDays: int(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridPolicyGovernor = defineObject({
  apiName: "GridPolicyGovernor",
  displayName: "Grid Policy Governor",
  pluralDisplayName: "Grid Policy Governors",
  description: "A governance policy record that constrains dispatch and settlement decisions based on grid-stability and regulatory requirements.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyName: str(),
    stabilityThreshold: dbl(),
    effectiveFrom: ts(),
    isActive: bool(),
    reviewIntervalDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasAsset = defineLink({
  apiName: "siteHasAsset",
  one: {
    object: objEnergySite,
    metadata: {
      apiName: "assets",
      displayName: "assets",
      pluralDisplayName: "assets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergyAsset,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteConnectedToGrid = defineLink({
  apiName: "siteConnectedToGrid",
  one: {
    object: objEnergySite,
    metadata: {
      apiName: "interconnections",
      displayName: "interconnections",
      pluralDisplayName: "interconnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGridInterconnection,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkDispatchBelongsToSite = defineLink({
  apiName: "dispatchBelongsToSite",
  one: {
    object: objBatteryDispatch,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySite,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const linkSettlementCoversPeriod = defineLink({
  apiName: "settlementCoversPeriod",
  one: {
    object: objSettlementRecord,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySite,
    metadata: {
      apiName: "siteRef4",
      displayName: "siteRef4",
      pluralDisplayName: "siteRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "settlementId",
});

export const linkGovernorConstrainsDispatch = defineLink({
  apiName: "governorConstrainsDispatch",
  one: {
    object: objGridPolicyGovernor,
    metadata: {
      apiName: "constrainedDispatches",
      displayName: "constrainedDispatches",
      pluralDisplayName: "constrainedDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBatteryDispatch,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionRegisterEnergySite = defineCreateObjectAction({
  objectType: objEnergySite,
  apiName: "register-energy-site",
  displayName: "Register Energy Site",
  description: "Registers a new renewable-energy site with geographic coordinates, capacity, and commissioning date.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyGridTariff = defineCreateObjectAction({
  objectType: objGridInterconnection,
  apiName: "verify-grid-tariff",
  displayName: "Verify Grid Tariff",
  description: "Marks an interconnection record as tariff-verified after regulatory review.",
  status: "active",
  parameterConfiguration: {
    interconnectionId: reqStr(),
    gridOperatorCode: reqStr(),
    tariffClass: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenBatteryDispatch = defineCreateObjectAction({
  objectType: objBatteryDispatch,
  apiName: "screen-battery-dispatch",
  displayName: "Screen Battery Dispatch",
  description: "Applies grid-instability screening to a dispatch event and records the stability score.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    dispatchedKwh: reqDbl(),
    dispatchDirection: reqStr(),
    stabilityScreenScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSettlement = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "finalize-settlement",
  displayName: "Finalize Settlement",
  description: "Finalizes a settlement record by computing the community-benefit score and locking the financial amount.",
  status: "active",
  parameterConfiguration: {
    settlementId: reqStr(),
    settlementPeriod: reqStr(),
    totalAmountYen: reqDbl(),
    communityBenefitScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGridPolicy = defineCreateObjectAction({
  objectType: objGridPolicyGovernor,
  apiName: "activate-grid-policy",
  displayName: "Activate Grid Policy",
  description: "Activates a grid-policy governor record to begin constraining dispatch decisions.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    policyName: reqStr(),
    stabilityThreshold: reqDbl(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
