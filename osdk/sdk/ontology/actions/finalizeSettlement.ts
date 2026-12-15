import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeSettlement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    communityBenefitScore: {
      displayName: 'CommunityBenefitScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finalizedAt: {
      displayName: 'FinalizedAt';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementPeriod: {
      displayName: 'SettlementPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAmountYen: {
      displayName: 'TotalAmountYen';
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
   * Finalizes a settlement record by computing the community-benefit score and locking the financial amount.
   */
  export interface Params {
    readonly communityBenefitScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly settlementPeriod: ActionParam.PrimitiveType<'string'>;

    readonly totalAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a settlement record by computing the community-benefit score and locking the financial amount.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a settlement record by computing the community-benefit score and locking the financial amount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} communityBenefitScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [finalizedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"string">} settlementPeriod
 * @param {ActionParam.PrimitiveType<"double">} totalAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeSettlement extends ActionDefinition<finalizeSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeSettlement';
    description: 'Finalizes a settlement record by computing the community-benefit score and locking the financial amount.';
    displayName: 'Finalize Settlement';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeSettlement.ParamsDefinition;
    rid: 'ri.action.finalize-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-settlement';

    signatures: finalizeSettlement.Signatures;
  };
  apiName: 'finalizeSettlement';
  type: 'action';
  unsanitizedApiName: 'finalize-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeSettlement: finalizeSettlement = {
  apiName: 'finalizeSettlement',
  type: 'action',
  unsanitizedApiName: 'finalize-settlement',
  osdkMetadata: $osdkMetadata,
};
