import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeSupplyOrder {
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
    expectedDelivery: {
      displayName: 'ExpectedDelivery';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderQuantity: {
      displayName: 'OrderQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCostYen: {
      displayName: 'UnitCostYen';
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
   * Creates a new supply order for raw materials or consumables needed by scheduled processing tasks, with cost and delivery tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly orderStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly unitCostYen: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new supply order for raw materials or consumables needed by scheduled processing tasks, with cost and delivery tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new supply order for raw materials or consumables needed by scheduled processing tasks, with cost and delivery tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expectedDelivery]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} orderQuantity
 * @param {ActionParam.PrimitiveType<"string">} [orderStatus]
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"double">} unitCostYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeSupplyOrder extends ActionDefinition<placeSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeSupplyOrder';
    description: 'Creates a new supply order for raw materials or consumables needed by scheduled processing tasks, with cost and delivery tracking.';
    displayName: 'Place Supply Coordination Order';
    modifiedEntities: {
      SupplyCoordinationOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeSupplyOrder.ParamsDefinition;
    rid: 'ri.action.place-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-supply-order';

    signatures: placeSupplyOrder.Signatures;
  };
  apiName: 'placeSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'place-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeSupplyOrder: placeSupplyOrder = {
  apiName: 'placeSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'place-supply-order',
  osdkMetadata: $osdkMetadata,
};
