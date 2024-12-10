import { Environment, FetchFunction, IEnvironment, Network, Observable, RecordSource, Store } from 'relay-runtime';

const fetchFn: FetchFunction = (params, variables) => {
  const response = fetch("https://stg-api.openbeta.io", {
    method: "POST",
    headers: [["Content-Type", "application/json"]],
    body: JSON.stringify({
      // TODO operationName
      query: params.text,
      variables
    })
  });

  return Observable.from(response.then((data) => data.json()));
}

export function createEnvironment(): IEnvironment {
  const network = Network.create(fetchFn);
  const store = new Store(new RecordSource());
  return new Environment({ store, network });
}
