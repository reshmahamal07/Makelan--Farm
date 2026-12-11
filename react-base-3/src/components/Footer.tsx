// The footer. Reads the customer number from Context instead of a prop.

import { use } from 'react';
import { CustomerContext } from '../CustomerContext';

export default function Footer() {
  const customer = use(CustomerContext);
  return (
    <footer>
      <p>
        Kahvila Kaarna is a fictional café made for the SEAMK web courses.
        Menu from the course API, customer number {customer}.
      </p>
    </footer>
  );
}
