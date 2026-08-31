import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  it('debería estar definido', () => {
    const service = new AuthService({} as PrismaService);

    expect(service).toBeDefined();
  });
});
