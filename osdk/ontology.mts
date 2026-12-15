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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8132 under ADR-2608130100 and ADR-0093.",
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

export const objPhotoLabCrewMember = defineObject({
  apiName: "PhotoLabCrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual operator or technician assigned to the photographic products processing plant, tracked under ISCO-08 8132 occupational classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoOccupationCode: str(),
    certificationLevel: int(),
    shiftStart: ts(),
    activeDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingTask = defineObject({
  apiName: "ProcessingTask",
  displayName: "Processing Task",
  pluralDisplayName: "Processing Tasks",
  description: "A discrete film or photographic product processing job scheduled on the plant floor, linked to machine operations and chemical workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    priorityTier: int(),
    estimatedDurationMinutes: int(),
    scheduledStart: ts(),
    completionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalSafetyRecord = defineObject({
  apiName: "ChemicalSafetyRecord",
  displayName: "Chemical Safety Record",
  pluralDisplayName: "Chemical Safety Records",
  description: "A compliance record tracking chemical handling, exposure limits, and safety certifications for photographic processing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chemicalSubstance: str(),
    exposureLimitPpm: dbl(),
    lastInspection: ts(),
    complianceVerified: bool(),
    hazardClassification: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationOrder = defineObject({
  apiName: "SupplyCoordinationOrder",
  displayName: "Supply Coordination Order",
  pluralDisplayName: "Supply Coordination Orders",
  description: "A logistics order coordinating raw material and consumable supply for the photographic products plant, including film stock, chemicals, and packaging.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    orderQuantity: int(),
    unitCostYen: dbl(),
    expectedDelivery: ts(),
    orderStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineOperationLog = defineObject({
  apiName: "MachineOperationLog",
  displayName: "Machine Operation Log",
  pluralDisplayName: "Machine Operation Logs",
  description: "An audit-ledger entry recording machine state, throughput, and operational parameters for photographic products processing equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineId: str(),
    throughputRate: dbl(),
    operatingTimestamp: ts(),
    malfunctionFlag: bool(),
    operatorEntityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApprovalRecord = defineObject({
  apiName: "GovernorApprovalRecord",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An immutable audit entry from the PhotoLabCoordGovernor recording approval or escalation decisions in the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorTimestamp: ts(),
    escalationRequired: bool(),
    governorReasoning: str(),
    pipelineStage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedProcessingTask = defineLink({
  apiName: "assignedProcessingTask",
  one: {
    object: objPhotoLabCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingTask,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveredChemicalSafety = defineLink({
  apiName: "coveredChemicalSafety",
  one: {
    object: objProcessingTask,
    metadata: {
      apiName: "chemicalSafetyRecords",
      displayName: "chemicalSafetyRecords",
      pluralDisplayName: "chemicalSafetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChemicalSafetyRecord,
    metadata: {
      apiName: "coveredProcessingTasks",
      displayName: "coveredProcessingTasks",
      pluralDisplayName: "coveredProcessingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFulfilledSupplyOrder = defineLink({
  apiName: "fulfilledSupplyOrder",
  one: {
    object: objProcessingTask,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationOrder,
    metadata: {
      apiName: "fulfilledProcessingTasks",
      displayName: "fulfilledProcessingTasks",
      pluralDisplayName: "fulfilledProcessingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedMachineOperation = defineLink({
  apiName: "loggedMachineOperation",
  one: {
    object: objPhotoLabCrewMember,
    metadata: {
      apiName: "machineOperationLogs",
      displayName: "machineOperationLogs",
      pluralDisplayName: "machineOperationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineOperationLog,
    metadata: {
      apiName: "loggedCrewMembers",
      displayName: "loggedCrewMembers",
      pluralDisplayName: "loggedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedApproval = defineLink({
  apiName: "governedApproval",
  one: {
    object: objProcessingTask,
    metadata: {
      apiName: "governorApprovalRecords",
      displayName: "governorApprovalRecords",
      pluralDisplayName: "governorApprovalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "governedProcessingTasks",
      displayName: "governedProcessingTasks",
      pluralDisplayName: "governedProcessingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objPhotoLabCrewMember,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew Member to Processing Task",
  description: "Assigns a qualified crew member to a processing task, validating certification level against task requirements and chemical safety prerequisites.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    iscoOccupationCode: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorReview = defineCreateObjectAction({
  objectType: objGovernorApprovalRecord,
  apiName: "escalate-governor-review",
  displayName: "Escalate Task for Governor Review",
  description: "Triggers human-in-the-loop escalation when the governor pipeline detects a compliance or safety concern requiring operator intervention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorTimestamp: reqTs(),
    escalationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMachineOperation = defineCreateObjectAction({
  objectType: objMachineOperationLog,
  apiName: "log-machine-operation",
  displayName: "Log Machine Operation Entry",
  description: "Records a machine operation event including throughput, operator identity, and any malfunction flags for the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    machineId: reqStr(),
    throughputRate: reqDbl(),
    operatingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyChemicalCompliance = defineCreateObjectAction({
  objectType: objChemicalSafetyRecord,
  apiName: "verify-chemical-compliance",
  displayName: "Verify Chemical Safety Compliance",
  description: "Runs a compliance check against current regulatory thresholds and updates the complianceVerified flag for a chemical safety record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chemicalSubstance: reqStr(),
    exposureLimitPpm: reqDbl(),
    lastInspection: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyCoordinationOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Coordination Order",
  description: "Creates a new supply order for raw materials or consumables needed by scheduled processing tasks, with cost and delivery tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    orderQuantity: reqInt(),
    unitCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
