import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

describe('AuthController', () => {
  it('debería estar definido', () => {
    const controller = new AuthController({} as AuthService);

    expect(controller).toBeDefined();
  });
});
