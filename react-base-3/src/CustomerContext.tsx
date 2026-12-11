// The customer number, available to any component without passing it as a prop.
// null means "no provider above me": that's a bug, so components check for it.

import { createContext } from 'react';

export const CustomerContext = createContext<number | null>(null);
