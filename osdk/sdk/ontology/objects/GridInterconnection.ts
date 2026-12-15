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

export namespace GridInterconnection {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'gridOperatorCode'
    | 'interconnectionId'
    | 'isVerified'
    | 'siteId'
    | 'tariffClass'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedAt'
    | 'voltageLevelKv';

  export interface Links {
    readonly site: $SingleLinkAccessor<EnergySite>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GridOperatorCode'
     */
    readonly gridOperatorCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InterconnectionId'
     */
    readonly interconnectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TariffClass'
     */
    readonly tariffClass: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoltageLevelKv'
     */
    readonly voltageLevelKv: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GridInterconnection, GridInterconnection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GridInterconnection.Props = keyof GridInterconnection.Props,
  > = $Osdk.Instance<GridInterconnection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GridInterconnection.Props = keyof GridInterconnection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GridInterconnection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GridInterconnection';
  primaryKeyApiName: 'interconnectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GridInterconnection.ObjectSet;
    props: GridInterconnection.Props;
    linksType: GridInterconnection.Links;
    strictProps: GridInterconnection.StrictProps;
    requiredProps: 'interconnectionId';
    apiName: 'GridInterconnection';
    description: 'An interconnection agreement linking an energy site to the transmission and distribution grid, including tariff verification status.';
    displayName: 'Grid Interconnection';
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
      site: $ObjectMetadata.Link<EnergySite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'interconnectionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GridOperatorCode'
       */
      gridOperatorCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InterconnectionId'
       */
      interconnectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TariffClass'
       */
      tariffClass: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoltageLevelKv'
       */
      voltageLevelKv: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.GridInterconnection';
    status: 'ACTIVE';
    titleProperty: 'interconnectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const GridInterconnection = {
  type: 'object',
  apiName: 'GridInterconnection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'interconnectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GridInterconnection',
  },
} satisfies GridInterconnection & { internalDoNotUseMetadata: { rid: string } } as GridInterconnection;
