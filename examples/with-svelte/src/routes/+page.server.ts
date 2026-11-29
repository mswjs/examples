import type { PageServerLoad } from './$types';

interface User {
  firstName: string;
  lastName: string;
}

export const load: PageServerLoad = async () => {
  const response = await fetch('http://localhost/api/user');
  const user: User = await response.json();

  return { user };
};
