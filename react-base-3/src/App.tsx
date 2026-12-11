// The top of the app: provides the customer number to everything below it.

import { CustomerContext } from './CustomerContext';
import { CUSTOMER } from './config';
import Shop from './Shop';

export default function App() {
  return (
    <CustomerContext value={CUSTOMER}>
      <Shop />
    </CustomerContext>
  );
}
