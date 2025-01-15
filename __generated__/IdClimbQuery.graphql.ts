/**
 * @generated SignedSource<<047aff89d46f6e458282bed51b63bf41>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type SafetyEnum = "PG" | "PG13" | "R" | "UNSPECIFIED" | "X" | "runout" | "terrain" | "%future added value";
export type IdClimbQuery$variables = {
  uuid?: string | null | undefined;
};
export type IdClimbQuery$data = {
  readonly climb: {
    readonly ancestors: ReadonlyArray<string> | null | undefined;
    readonly authorMetadata: {
      readonly createdAt: any | null | undefined;
      readonly updatedAt: any | null | undefined;
    };
    readonly boltsCount: number | null | undefined;
    readonly content: {
      readonly description: string | null | undefined;
      readonly location: string | null | undefined;
      readonly protection: string | null | undefined;
    };
    readonly fa: string | null | undefined;
    readonly gradeContext: string | null | undefined;
    readonly grades: {
      readonly brazilianCrux: string | null | undefined;
      readonly ewbank: string | null | undefined;
      readonly font: string | null | undefined;
      readonly french: string | null | undefined;
      readonly uiaa: string | null | undefined;
      readonly vscale: string | null | undefined;
      readonly yds: string | null | undefined;
    } | null | undefined;
    readonly id: string;
    readonly length: number;
    readonly metadata: {
      readonly climbId: string;
      readonly leftRightIndex: number | null | undefined;
    };
    readonly name: string;
    readonly parent: {
      readonly uuid: string;
    };
    readonly pathTokens: ReadonlyArray<string> | null | undefined;
    readonly pitches: ReadonlyArray<{
      readonly length: number | null | undefined;
      readonly pitchNumber: number;
    } | null | undefined> | null | undefined;
    readonly safety: SafetyEnum | null | undefined;
    readonly ticks: ReadonlyArray<{
      readonly _id: string | null | undefined;
      readonly dateClimbed: any | null | undefined;
    } | null | undefined> | null | undefined;
    readonly type: {
      readonly aid: boolean | null | undefined;
      readonly alpine: boolean | null | undefined;
      readonly bouldering: boolean | null | undefined;
      readonly deepwatersolo: boolean | null | undefined;
      readonly ice: boolean | null | undefined;
      readonly mixed: boolean | null | undefined;
      readonly snow: boolean | null | undefined;
      readonly sport: boolean | null | undefined;
      readonly tr: boolean | null | undefined;
      readonly trad: boolean | null | undefined;
    };
    readonly uuid: string;
  } | null | undefined;
};
export type IdClimbQuery = {
  response: IdClimbQuery$data;
  variables: IdClimbQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "uuid"
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "uuid",
    "variableName": "uuid"
  }
],
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "uuid",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "fa",
  "storageKey": null
},
v6 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "length",
  "storageKey": null
},
v7 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "boltsCount",
  "storageKey": null
},
v8 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "pitchNumber",
  "storageKey": null
},
v9 = {
  "alias": null,
  "args": null,
  "concreteType": "GradeType",
  "kind": "LinkedField",
  "name": "grades",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "vscale",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "yds",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "ewbank",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "french",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "brazilianCrux",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "font",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "uiaa",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v10 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "gradeContext",
  "storageKey": null
},
v11 = {
  "alias": null,
  "args": null,
  "concreteType": "ClimbType",
  "kind": "LinkedField",
  "name": "type",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "aid",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "alpine",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "bouldering",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "deepwatersolo",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "ice",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "mixed",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "snow",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "sport",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "tr",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "trad",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v12 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "safety",
  "storageKey": null
},
v13 = {
  "alias": null,
  "args": null,
  "concreteType": "ClimbMetadata",
  "kind": "LinkedField",
  "name": "metadata",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "climbId",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "leftRightIndex",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v14 = {
  "alias": null,
  "args": null,
  "concreteType": "Content",
  "kind": "LinkedField",
  "name": "content",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "description",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "location",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "protection",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v15 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "pathTokens",
  "storageKey": null
},
v16 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "ancestors",
  "storageKey": null
},
v17 = {
  "alias": null,
  "args": null,
  "concreteType": "AuthorMetadata",
  "kind": "LinkedField",
  "name": "authorMetadata",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "createdAt",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "updatedAt",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v18 = {
  "alias": null,
  "args": null,
  "concreteType": "TickType",
  "kind": "LinkedField",
  "name": "ticks",
  "plural": true,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "_id",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "dateClimbed",
      "storageKey": null
    }
  ],
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "IdClimbQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Climb",
        "kind": "LinkedField",
        "name": "climb",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          (v4/*: any*/),
          (v5/*: any*/),
          (v6/*: any*/),
          (v7/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Pitch",
            "kind": "LinkedField",
            "name": "pitches",
            "plural": true,
            "selections": [
              (v8/*: any*/),
              (v6/*: any*/)
            ],
            "storageKey": null
          },
          (v9/*: any*/),
          (v10/*: any*/),
          (v11/*: any*/),
          (v12/*: any*/),
          (v13/*: any*/),
          (v14/*: any*/),
          (v15/*: any*/),
          (v16/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Area",
            "kind": "LinkedField",
            "name": "parent",
            "plural": false,
            "selections": [
              (v3/*: any*/)
            ],
            "storageKey": null
          },
          (v17/*: any*/),
          (v18/*: any*/)
        ],
        "storageKey": null
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "IdClimbQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Climb",
        "kind": "LinkedField",
        "name": "climb",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          (v4/*: any*/),
          (v5/*: any*/),
          (v6/*: any*/),
          (v7/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Pitch",
            "kind": "LinkedField",
            "name": "pitches",
            "plural": true,
            "selections": [
              (v8/*: any*/),
              (v6/*: any*/),
              (v2/*: any*/)
            ],
            "storageKey": null
          },
          (v9/*: any*/),
          (v10/*: any*/),
          (v11/*: any*/),
          (v12/*: any*/),
          (v13/*: any*/),
          (v14/*: any*/),
          (v15/*: any*/),
          (v16/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Area",
            "kind": "LinkedField",
            "name": "parent",
            "plural": false,
            "selections": [
              (v3/*: any*/),
              (v2/*: any*/)
            ],
            "storageKey": null
          },
          (v17/*: any*/),
          (v18/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "6f6b331993e49fa796629fd81752e954",
    "id": null,
    "metadata": {},
    "name": "IdClimbQuery",
    "operationKind": "query",
    "text": "query IdClimbQuery(\n  $uuid: ID\n) {\n  climb(uuid: $uuid) {\n    id\n    uuid\n    name\n    fa\n    length\n    boltsCount\n    pitches {\n      pitchNumber\n      length\n      id\n    }\n    grades {\n      vscale\n      yds\n      ewbank\n      french\n      brazilianCrux\n      font\n      uiaa\n    }\n    gradeContext\n    type {\n      aid\n      alpine\n      bouldering\n      deepwatersolo\n      ice\n      mixed\n      snow\n      sport\n      tr\n      trad\n    }\n    safety\n    metadata {\n      climbId\n      leftRightIndex\n    }\n    content {\n      description\n      location\n      protection\n    }\n    pathTokens\n    ancestors\n    parent {\n      uuid\n      id\n    }\n    authorMetadata {\n      createdAt\n      updatedAt\n    }\n    ticks {\n      _id\n      dateClimbed\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "37223f37f388814f6d99cbb42887477f";

export default node;
