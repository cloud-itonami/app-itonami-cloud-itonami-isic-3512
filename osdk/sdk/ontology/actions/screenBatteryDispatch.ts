import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenBatteryDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchDirection: {
      displayName: 'DispatchDirection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dispatchedKwh: {
      displayName: 'DispatchedKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dispatchId: {
      displayName: 'DispatchId';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isScreened: {
      displayName: 'IsScreened';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stabilityScreenScore: {
      displayName: 'StabilityScreenScore';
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
   * Applies grid-instability screening to a dispatch event and records the stability score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchDirection: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dispatchedKwh: ActionParam.PrimitiveType<'double'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isScreened?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stabilityScreenScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies grid-instability screening to a dispatch event and records the stability score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenBatteryDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenBatteryDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies grid-instability screening to a dispatch event and records the stability score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchDirection
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"double">} dispatchedKwh
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isScreened]
 * @param {ActionParam.PrimitiveType<"double">} stabilityScreenScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenBatteryDispatch extends ActionDefinition<screenBatteryDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenBatteryDispatch';
    description: 'Applies grid-instability screening to a dispatch event and records the stability score.';
    displayName: 'Screen Battery Dispatch';
    modifiedEntities: {
      BatteryDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: screenBatteryDispatch.ParamsDefinition;
    rid: 'ri.action.screen-battery-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-battery-dispatch';

    signatures: screenBatteryDispatch.Signatures;
  };
  apiName: 'screenBatteryDispatch';
  type: 'action';
  unsanitizedApiName: 'screen-battery-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenBatteryDispatch: screenBatteryDispatch = {
  apiName: 'screenBatteryDispatch',
  type: 'action',
  unsanitizedApiName: 'screen-battery-dispatch',
  osdkMetadata: $osdkMetadata,
};
