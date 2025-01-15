/**
 * @generated SignedSource<<36ad3db8abbb2f163bdc4afe02ababb4>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type SafetyEnum = "PG" | "PG13" | "R" | "UNSPECIFIED" | "X" | "runout" | "terrain" | "%future added value";
export type IdCragQuery$variables = {
  uuid: string;
};
export type IdCragQuery$data = {
  readonly area: {
    readonly ancestors: ReadonlyArray<string | null | undefined>;
    readonly areaName: string;
    readonly climbs: ReadonlyArray<{
      readonly name: string;
      readonly safety: SafetyEnum | null | undefined;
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
      readonly yds: string | null | undefined;
    } | null | undefined> | null | undefined;
    readonly content: {
      readonly description: string | null | undefined;
    } | null | undefined;
    readonly id: string;
    readonly metadata: {
      readonly areaId: string;
      readonly leaf: boolean;
    };
    readonly pathTokens: ReadonlyArray<string | null | undefined>;
    readonly totalClimbs: number;
    readonly uuid: string;
  } | null | undefined;
};
export type IdCragQuery = {
  response: IdCragQuery$data;
  variables: IdCragQuery$variables;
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
  "name": "areaName",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "pathTokens",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "ancestors",
  "storageKey": null
},
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "totalClimbs",
  "storageKey": null
},
v6 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "uuid",
  "storageKey": null
},
v7 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v8 = {
  "alias": null,
  "args": null,
  "concreteType": "AreaMetadata",
  "kind": "LinkedField",
  "name": "metadata",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "leaf",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "areaId",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v9 = {
  "alias": null,
  "args": null,
  "concreteType": "AreaContent",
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
    }
  ],
  "storageKey": null
},
v10 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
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
  "name": "yds",
  "storageKey": null
},
v13 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "safety",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "IdCragQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Area",
        "kind": "LinkedField",
        "name": "area",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          (v4/*: any*/),
          (v5/*: any*/),
          (v6/*: any*/),
          (v7/*: any*/),
          (v8/*: any*/),
          (v9/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Climb",
            "kind": "LinkedField",
            "name": "climbs",
            "plural": true,
            "selections": [
              (v10/*: any*/),
              (v6/*: any*/),
              (v11/*: any*/),
              (v12/*: any*/),
              (v13/*: any*/)
            ],
            "storageKey": null
          }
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
    "name": "IdCragQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Area",
        "kind": "LinkedField",
        "name": "area",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          (v4/*: any*/),
          (v5/*: any*/),
          (v6/*: any*/),
          (v7/*: any*/),
          (v8/*: any*/),
          (v9/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "Climb",
            "kind": "LinkedField",
            "name": "climbs",
            "plural": true,
            "selections": [
              (v10/*: any*/),
              (v6/*: any*/),
              (v11/*: any*/),
              (v12/*: any*/),
              (v13/*: any*/),
              (v7/*: any*/)
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "437a6985f369352a72c4cb03a13baa72",
    "id": null,
    "metadata": {},
    "name": "IdCragQuery",
    "operationKind": "query",
    "text": "query IdCragQuery(\n  $uuid: ID!\n) {\n  area(uuid: $uuid) {\n    areaName\n    pathTokens\n    ancestors\n    totalClimbs\n    uuid\n    id\n    metadata {\n      leaf\n      areaId\n    }\n    content {\n      description\n    }\n    climbs {\n      name\n      uuid\n      type {\n        aid\n        alpine\n        bouldering\n        deepwatersolo\n        ice\n        mixed\n        snow\n        sport\n        tr\n        trad\n      }\n      yds\n      safety\n      id\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "aaac58e66119278d62d992bc7f645b5e";

export default node;
