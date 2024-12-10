/**
 * @generated SignedSource<<0b53d489f98592a7fc8cac1e973adf2f>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type IdAreaQuery$variables = {
  uuid: string;
};
export type IdAreaQuery$data = {
  readonly area: {
    readonly children: ReadonlyArray<{
      readonly ancestors: ReadonlyArray<string | null | undefined>;
      readonly areaName: string;
      readonly metadata: {
        readonly leaf: boolean;
      };
      readonly pathTokens: ReadonlyArray<string | null | undefined>;
      readonly totalClimbs: number;
      readonly uuid: string;
    } | null | undefined> | null | undefined;
    readonly id: string;
    readonly pathTokens: ReadonlyArray<string | null | undefined>;
    readonly uuid: string;
  } | null | undefined;
};
export type IdAreaQuery = {
  response: IdAreaQuery$data;
  variables: IdAreaQuery$variables;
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
  "name": "pathTokens",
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
  "name": "areaName",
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
  "name": "ancestors",
  "storageKey": null
},
v7 = {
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
    }
  ],
  "storageKey": null
},
v8 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "IdAreaQuery",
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
          {
            "alias": null,
            "args": null,
            "concreteType": "Area",
            "kind": "LinkedField",
            "name": "children",
            "plural": true,
            "selections": [
              (v3/*: any*/),
              (v4/*: any*/),
              (v5/*: any*/),
              (v6/*: any*/),
              (v2/*: any*/),
              (v7/*: any*/)
            ],
            "storageKey": null
          },
          (v3/*: any*/),
          (v8/*: any*/)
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
    "name": "IdAreaQuery",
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
          {
            "alias": null,
            "args": null,
            "concreteType": "Area",
            "kind": "LinkedField",
            "name": "children",
            "plural": true,
            "selections": [
              (v3/*: any*/),
              (v4/*: any*/),
              (v5/*: any*/),
              (v6/*: any*/),
              (v2/*: any*/),
              (v7/*: any*/),
              (v8/*: any*/)
            ],
            "storageKey": null
          },
          (v3/*: any*/),
          (v8/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "ff792af8adebec4c66f2decdc7222d25",
    "id": null,
    "metadata": {},
    "name": "IdAreaQuery",
    "operationKind": "query",
    "text": "query IdAreaQuery(\n  $uuid: ID!\n) {\n  area(uuid: $uuid) {\n    pathTokens\n    children {\n      uuid\n      areaName\n      totalClimbs\n      ancestors\n      pathTokens\n      metadata {\n        leaf\n      }\n      id\n    }\n    uuid\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "7b461b5861f0c96d571f396cb0c50a68";

export default node;
