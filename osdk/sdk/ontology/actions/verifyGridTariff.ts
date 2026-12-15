import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyGridTariff {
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
    gridOperatorCode: {
      displayName: 'GridOperatorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interconnectionId: {
      displayName: 'InterconnectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tariffClass: {
      displayName: 'TariffClass';
      multiplicity: false;
      nullable: false;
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    voltageLevelKv: {
      displayName: 'VoltageLevelKv';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Marks an interconnection record as tariff-verified after regulatory review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gridOperatorCode: ActionParam.PrimitiveType<'string'>;

    readonly interconnectionId: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tariffClass: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly voltageLevelKv?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an interconnection record as tariff-verified after regulatory review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyGridTariff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyGridTariff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an interconnection record as tariff-verified after regulatory review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gridOperatorCode
 * @param {ActionParam.PrimitiveType<"string">} interconnectionId
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"string">} tariffClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 * @param {ActionParam.PrimitiveType<"integer">} [voltageLevelKv]
 */
export interface verifyGridTariff extends ActionDefinition<verifyGridTariff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyGridTariff';
    description: 'Marks an interconnection record as tariff-verified after regulatory review.';
    displayName: 'Verify Grid Tariff';
    modifiedEntities: {
      GridInterconnection: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyGridTariff.ParamsDefinition;
    rid: 'ri.action.verify-grid-tariff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-grid-tariff';

    signatures: verifyGridTariff.Signatures;
  };
  apiName: 'verifyGridTariff';
  type: 'action';
  unsanitizedApiName: 'verify-grid-tariff';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyGridTariff: verifyGridTariff = {
  apiName: 'verifyGridTariff',
  type: 'action',
  unsanitizedApiName: 'verify-grid-tariff',
  osdkMetadata: $osdkMetadata,
};
