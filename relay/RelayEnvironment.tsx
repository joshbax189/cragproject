import { useMemo } from "react";
import { createEnvironment } from "./environment";
import { RelayEnvironmentProvider } from "react-relay";

export default function RelayEnvironment({ children }: { children: React.ReactNode }): React.ReactElement {
  const environment = useMemo(() => {
    return createEnvironment();
  }, []);

  return (
    <RelayEnvironmentProvider environment={environment}>
      {children}
    </RelayEnvironmentProvider>
  );
}
