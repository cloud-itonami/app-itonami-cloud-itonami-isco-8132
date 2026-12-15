import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyChemicalCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chemicalSubstance: {
      displayName: 'ChemicalSubstance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceVerified: {
      displayName: 'ComplianceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exposureLimitPpm: {
      displayName: 'ExposureLimitPpm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardClassification: {
      displayName: 'HazardClassification';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs a compliance check against current regulatory thresholds and updates the complianceVerified flag for a chemical safety record.
   */
  export interface Params {
    readonly chemicalSubstance: ActionParam.PrimitiveType<'string'>;

    readonly complianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposureLimitPpm: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastInspection: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a compliance check against current regulatory thresholds and updates the complianceVerified flag for a chemical safety record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyChemicalCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyChemicalCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a compliance check against current regulatory thresholds and updates the complianceVerified flag for a chemical safety record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chemicalSubstance
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} exposureLimitPpm
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hazardClassification]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyChemicalCompliance extends ActionDefinition<verifyChemicalCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyChemicalCompliance';
    description: 'Runs a compliance check against current regulatory thresholds and updates the complianceVerified flag for a chemical safety record.';
    displayName: 'Verify Chemical Safety Compliance';
    modifiedEntities: {
      ChemicalSafetyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyChemicalCompliance.ParamsDefinition;
    rid: 'ri.action.verify-chemical-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-chemical-compliance';

    signatures: verifyChemicalCompliance.Signatures;
  };
  apiName: 'verifyChemicalCompliance';
  type: 'action';
  unsanitizedApiName: 'verify-chemical-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyChemicalCompliance: verifyChemicalCompliance = {
  apiName: 'verifyChemicalCompliance',
  type: 'action',
  unsanitizedApiName: 'verify-chemical-compliance',
  osdkMetadata: $osdkMetadata,
};
