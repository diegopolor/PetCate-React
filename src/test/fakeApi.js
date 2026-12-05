import { hashPassword } from '../utils/passwordHash';
import { ROLES } from '../utils/roles';

export const TEST_PASSWORD = 'PetCare2026';

export const OWNER_EMAIL = 'laura.martinez@petcare.co';
export const PROVIDER_EMAIL = 'carlos.sanfrancisco@petcare.co';

export async function buildTestUsers() {
  const passwordHash = await hashPassword(TEST_PASSWORD);
  return [
    {
      id: '1',
      role: ROLES.OWNER,
      name: 'Laura Martínez',
      email: OWNER_EMAIL,
      phone: '315 842 9102',
      location: 'Chapinero, Bogotá',
      passwordHash,
    },
    {
      id: '2',
      role: ROLES.PROVIDER,
      name: 'Dr. Carlos Mendoza',
      email: PROVIDER_EMAIL,
      phone: '310 555 0102',
      location: 'Usaquén, Bogotá',
      passwordHash,
    },
  ];
}

const notFound = () =>
  Object.assign(new Error('Not Found'), { response: { status: 404 } });

/**
 * Sustituye el cliente Axios (mockeado) por un JSON Server en memoria que
 * soporta GET /users?email=, GET /users/:id y POST /users.
 */
export function installFakeApi(apiClient, initialUsers) {
  const users = [...initialUsers];

  apiClient.get.mockImplementation(async (url, { params } = {}) => {
    if (url === '/users') {
      return { data: users.filter(user => user.email === params?.email) };
    }
    const match = url.match(/^\/users\/(.+)$/);
    const user = match && users.find(item => item.id === match[1]);
    if (!user) throw notFound();
    return { data: user };
  });

  apiClient.post.mockImplementation(async (url, body) => {
    if (url !== '/users') throw notFound();
    const created = { ...body, id: String(users.length + 1) };
    users.push(created);
    return { data: created };
  });

  return users;
}
