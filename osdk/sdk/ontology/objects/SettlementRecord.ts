import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnergySite } from './EnergySite.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SettlementRecord {
  export type PropertyKeys =
    | 'communityBenefitScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'finalizedAt'
    | 'governanceStatus'
    | 'isFinalized'
    | 'settlementId'
    | 'settlementPeriod'
    | 'totalAmountYen'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly settlements: EnergySite.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommunityBenefitScore'
     */
    readonly communityBenefitScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinalizedAt'
     */
    readonly finalizedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SettlementPeriod'
     */
    readonly settlementPeriod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmountYen'
     */
    readonly totalAmountYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SettlementRecord, SettlementRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SettlementRecord.Props = keyof SettlementRecord.Props,
  > = $Osdk.Instance<SettlementRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SettlementRecord.Props = keyof SettlementRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SettlementRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SettlementRecord';
  primaryKeyApiName: 'settlementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SettlementRecord.ObjectSet;
    props: SettlementRecord.Props;
    linksType: SettlementRecord.Links;
    strictProps: SettlementRecord.StrictProps;
    requiredProps: 'settlementId';
    apiName: 'SettlementRecord';
    description: 'A financial settlement record finalizing energy transactions for a given period, including community-benefit accounting.';
    displayName: 'Settlement Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      settlements: $ObjectMetadata.Link<EnergySite, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'settlementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommunityBenefitScore'
       */
      communityBenefitScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinalizedAt'
       */
      finalizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementPeriod'
       */
      settlementPeriod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmountYen'
       */
      totalAmountYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SettlementRecord';
    status: 'ACTIVE';
    titleProperty: 'settlementId';
    type: 'object';
    visibility: undefined;
  };
}

export const SettlementRecord = {
  type: 'object',
  apiName: 'SettlementRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'settlementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SettlementRecord',
  },
} satisfies SettlementRecord & { internalDoNotUseMetadata: { rid: string } } as SettlementRecord;
