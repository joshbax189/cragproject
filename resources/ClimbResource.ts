import { ClimbDisciplineRecord, GradeValuesType, SafetyType, TickType } from '@/js/types';
import { GQLEndpoint, GQLEntity } from '@data-client/graphql';

const gql = new GQLEndpoint('https://stg-api.openbeta.io');

export type ID = string;
export type Pitch = {
  id: ID,
  parentId: ID,
  pitchNumber: number,
  grades: GradeValuesType,
  type: ClimbDisciplineRecord,
  length: number,
  boltsCount: number,
  description: string
};

export type ClimbMetadata = {
  lat?: number,
  lng?: number,
  left_right_index?: number,
  leftRightIndex?: number,
  /** If this climb originated from Mountain Project, this is the ID */
  mp_id?: string,
  climb_id: ID,
  climbId: ID,
};

export type Content = {
  description?: string,
  location?: string,
  protection?: string
};

export type MediaWithTags = any;
export type AuthorMetadata = Partial<{
  createdAt: string
  createdBy: ID
  createdByUser: string
  updatedAt: string
  updatedBy: ID
  updatedByUser: string
}>;

export class Climb extends GQLEntity {
  static key = 'Climb';

  id: ID = '';

  /**
  The UUID of the climb is the field used for identification.
  The id field is used in internal database relations, most GQL
  queries will use the uuid field.
  */
  uuid: ID = '';

  /** The name that this climb is commonly identified by */
  name: string = '';

  /** First ascent, if known. Who was the first person to climb this route? */
  fa?: string

  /** Total length in meters if known (-1 otherwise) */
  length = -1;
  /** Number of bolts/permanent anchors, if known (-1 otherwise) */
  boltsCount = -1;

  /** List of Pitch objects representing individual pitches of a multi-pitch climb */
  pitches?: Pitch[];

  /** The grade(s) assigned to this climb. See GradeType documentation */
  grades?: GradeValuesType;

  /**
Grade systems have minor variations between countries.
gradeContext is a short abbreviated string that identifies the
context in which the grade was assigned.
*/
  gradeContext?: string

  type: ClimbDisciplineRecord = { sport : false,
                                  bouldering : false,
                                  alpine : false,
                                  tr : false,
                                  trad : false,
                                  mixed : false,
                                  aid : false,
                                  ice : false,
                                  snow : false,
                                  deepwatersolo : false
                                }
  safety?: SafetyType
  metadata: ClimbMetadata = { climbId: '', climb_id: '' };
  /**
     Composable attributes for this climb, these are the bread and butter
     guidebook-like data that make up the bulk of the text beta for this climb
  */
  content: Content = {};

  /**
     Area names traversing up the hierarchy from this climbs immediate
     parent to the root area.
  */
  pathTokens: string[] = [];
  /**
     Area UUIDs traversing up the heirarchy from this climbs immediate
     parent to the root area.
  */
  ancestors: string[] = [];
  /** Media associated with this climb */
  media: MediaWithTags[] = [];
  /** The parent area object */
  parent?: { uuid: string };
  /** Metadata about creation & update of this climb */
  authorMetadata: AuthorMetadata = {}

  /** User ticks of this climb */
  ticks: TickType[] = [];

  // deprecated
  yds?: string;
}

export const ClimbResource = {
  getClimb: gql.query(((v: {uuid: string}) => `
query GetClimb($uuid: ID) {
climb(uuid: $uuid) {
  id
  uuid
  name
  fa
  length
  boltsCount
  pitches { pitchNumber length }
  grades { vscale yds ewbank french brazilianCrux font uiaa }
  gradeContext
  type { aid alpine bouldering deepwatersolo ice mixed snow sport tr trad }
  safety
  metadata { climbId leftRightIndex }
  content { description location protection }
  pathTokens
  ancestors
  parent { uuid }
  authorMetadata { createdAt updatedAt }
  ticks { _id dateClimbed }
}
}
`), { climb: Climb }),
  // update: gql.mutation()
};
