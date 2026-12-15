import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logMachineOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    machineId: {
      displayName: 'MachineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    malfunctionFlag: {
      displayName: 'MalfunctionFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatingTimestamp: {
      displayName: 'OperatingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorEntityId: {
      displayName: 'OperatorEntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    throughputRate: {
      displayName: 'ThroughputRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records a machine operation event including throughput, operator identity, and any malfunction flags for the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly machineId: ActionParam.PrimitiveType<'string'>;

    readonly malfunctionFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorEntityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly throughputRate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a machine operation event including throughput, operator identity, and any malfunction flags for the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logMachineOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logMachineOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a machine operation event including throughput, operator identity, and any malfunction flags for the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} machineId
 * @param {ActionParam.PrimitiveType<"boolean">} [malfunctionFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} operatingTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [operatorEntityId]
 * @param {ActionParam.PrimitiveType<"double">} throughputRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logMachineOperation extends ActionDefinition<logMachineOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logMachineOperation';
    description: 'Records a machine operation event including throughput, operator identity, and any malfunction flags for the audit ledger.';
    displayName: 'Log Machine Operation Entry';
    modifiedEntities: {
      MachineOperationLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logMachineOperation.ParamsDefinition;
    rid: 'ri.action.log-machine-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-machine-operation';

    signatures: logMachineOperation.Signatures;
  };
  apiName: 'logMachineOperation';
  type: 'action';
  unsanitizedApiName: 'log-machine-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logMachineOperation: logMachineOperation = {
  apiName: 'logMachineOperation',
  type: 'action',
  unsanitizedApiName: 'log-machine-operation',
  osdkMetadata: $osdkMetadata,
};
