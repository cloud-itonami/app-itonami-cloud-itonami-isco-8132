import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateGovernorReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorReasoning: {
      displayName: 'GovernorReasoning';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governorTimestamp: {
      displayName: 'GovernorTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    pipelineStage: {
      displayName: 'PipelineStage';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Triggers human-in-the-loop escalation when the governor pipeline detects a compliance or safety concern requiring operator intervention.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorReasoning?: ActionParam.PrimitiveType<'string'> | null;

    readonly governorTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly pipelineStage?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers human-in-the-loop escalation when the governor pipeline detects a compliance or safety concern requiring operator intervention.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateGovernorReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateGovernorReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers human-in-the-loop escalation when the governor pipeline detects a compliance or safety concern requiring operator intervention.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} escalationRequired
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorReasoning]
 * @param {ActionParam.PrimitiveType<"timestamp">} governorTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [pipelineStage]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateGovernorReview extends ActionDefinition<escalateGovernorReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateGovernorReview';
    description: 'Triggers human-in-the-loop escalation when the governor pipeline detects a compliance or safety concern requiring operator intervention.';
    displayName: 'Escalate Task for Governor Review';
    modifiedEntities: {
      GovernorApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateGovernorReview.ParamsDefinition;
    rid: 'ri.action.escalate-governor-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-governor-review';

    signatures: escalateGovernorReview.Signatures;
  };
  apiName: 'escalateGovernorReview';
  type: 'action';
  unsanitizedApiName: 'escalate-governor-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateGovernorReview: escalateGovernorReview = {
  apiName: 'escalateGovernorReview',
  type: 'action',
  unsanitizedApiName: 'escalate-governor-review',
  osdkMetadata: $osdkMetadata,
};
