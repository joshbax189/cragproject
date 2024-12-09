import { GQLEndpoint, GQLEntity, schema } from '@data-client/graphql';
import { Climb } from './ClimbResource';
import { ClimbDisciplineRecord } from '@/js/types';

const gql = new GQLEndpoint('https://stg-api.openbeta.io');

export type ID = string;

export class Area extends GQLEntity {
  /** We use UUID for identification of areas. The id field is used in internal database relations. */
  uuid: ID = '';
  /** The name that this area is commonly identified by */
  area_name: string = '';
  areaName: string = '';
  /** ShortCodes are short, globally uniqe codes that identify significant climbing areas */
  shortCode: string = '';
  // metadata: AreaMetadata = {};
    /**
The climbs that appear within this area. If this area is a leaf node, then these climbs can be understood
as appearing physically on - rather than within - this area.
*/
  climbs?: Climb[];

    /**
The areas that appear within this area. If this area is a leaf node,
you will not expect to see any child areas.
  */
  children?: Area[];

  /** UUIDs of this areas parents, traversing up the heirarchy to the root area. */
  ancestors: string[] = [];

  /** areaNames of this areas parents, traversing up the heirarchy to the root area. */
  pathTokens: string[] = [];

  /** statistics about this area */
  // aggregate?: AggregateType;
  // content?: AreaContent
  /** pathTokens hashed into a single string */
  pathHash?: string
  /**
Grade systems have minor variations between countries.
gradeContext is a short abbreviated string that identifies the
context in which the grade was assigned.

Area grade contexts will be inherited by its nearest child climbs.
*/
  gradeContext: string = '';
  /** total climbs per km sq */
  density: number = 0;

  /** The total number of climbs in this area */
  totalClimbs: number = 0;

  // /** Media associated with this area, or its child climbs */
  // media?: MediaWithTags[];

  // /** Metadata about creation & update of this area */
  // authorMetadata: AuthorMetadata = {};

  // /** Organizations associated with this area or its parent areas */
  // organizations?: Organization[];
}

export class AreaWithContent extends GQLEntity {
  uuid: ID = '';
  areaName: string = '';
  /** The total number of climbs in this area */
  totalClimbs: number = 0;
    /** areaNames of this areas parents, traversing up the heirarchy to the root area. */
  pathTokens: string[] = [];
  metadata?: { leaf: boolean, areaId: string };
  content: { description?: string } = {};
  climbs: Array<{ uuid: string, name: string, type: ClimbDisciplineRecord, yds?: string, safety: string }> = [];
}

export class AreaWithChildren extends GQLEntity {
  uuid: ID = '';
  areaName: string = '';
  pathTokens: string[] = [];
  children?: Array<Country & { metadata: { leaf: boolean }}>;
}

export class Country extends GQLEntity {
  static key = 'Country';
  /** We use UUID for identification of areas. The id field is used in internal database relations. */
  uuid: ID = '';
  areaName: string = '';
//   /**
//      The areas that appear within this area. If this area is a leaf node,
//      you will not expect to see any child areas.
//   */
//   children?: Area[];

  /** UUIDs of this areas parents, traversing up the heirarchy to the root area. */
  ancestors: string[] = [];

  /** areaNames of this areas parents, traversing up the heirarchy to the root area. */
  pathTokens: string[] = [];

//   /** statistics about this area */
//   // aggregate?: AggregateType;
//   // content?: AreaContent
//   /** pathTokens hashed into a single string */
//   pathHash?: string
//   /**
// Grade systems have minor variations between countries.
// gradeContext is a short abbreviated string that identifies the
// context in which the grade was assigned.

// Area grade contexts will be inherited by its nearest child climbs.
// */
//   gradeContext: string = '';
//   /** total climbs per km sq */
//   density: number = 0;

  /** The total number of climbs in this area */
  totalClimbs: number = 0;

  // /** Media associated with this area, or its child climbs */
  // media?: MediaWithTags[];

  // /** Metadata about creation & update of this area */
  // authorMetadata: AuthorMetadata = {};

  // /** Organizations associated with this area or its parent areas */
  // organizations?: Organization[];
}

export const AreaResource = {
  getCountries: gql.query(
`query GetCountries {
 countries {
    id
    areaName
    uuid
    totalClimbs
  }
}`, { countries: new schema.Collection([Country])}),
  getArea: gql.query(
      ((v: {uuid: string}) => `
query GetArea($uuid: ID!) {
  area(uuid: $uuid) {
    areaName
    totalClimbs
    uuid
    id
    metadata { leaf areaId }
    content { description }
    climbs { name uuid type { aid alpine bouldering deepwatersolo ice mixed snow sport tr trad } yds safety}
  }
}`), { area: AreaWithContent }),
  getSubAreas: gql.query(((v: {uuid: string}) => `
query GetSubAreas($uuid: ID!) {
  area(uuid: $uuid) {
  pathTokens
  children {
    uuid
    areaName
    totalClimbs
    ancestors
    pathTokens
    metadata { leaf }
  }
  uuid
  id
  }
}`), { area: AreaWithChildren }),
}
