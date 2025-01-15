/**
 * @generated SignedSource<<8257dcf6c294c5b5cec6a6bef26a7bf4>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type countriesQuery$variables = Record<PropertyKey, never>;
export type countriesQuery$data = {
  readonly countries: ReadonlyArray<{
    readonly areaName: string;
    readonly id: string;
    readonly totalClimbs: number;
    readonly uuid: string;
  } | null | undefined> | null | undefined;
};
export type countriesQuery = {
  response: countriesQuery$data;
  variables: countriesQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "alias": null,
    "args": null,
    "concreteType": "Area",
    "kind": "LinkedField",
    "name": "countries",
    "plural": true,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "areaName",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "uuid",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "totalClimbs",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "countriesQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "countriesQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "51fdc9e7cf6fc172739010d7958c5a8c",
    "id": null,
    "metadata": {},
    "name": "countriesQuery",
    "operationKind": "query",
    "text": "query countriesQuery {\n  countries {\n    id\n    areaName\n    uuid\n    totalClimbs\n  }\n}\n"
  }
};
})();

(node as any).hash = "7c1b3d4b3654443254c4c678e1444836";

export default node;
