import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import type { AuthResponse, AuthUser, LoginInput, RegisterInput, Role } from '@riding/shared';
import { UserRow } from '../db/schema';
import { UsersService } from '../users/users.service';

const toAuthUser = (u: UserRow): AuthUser => ({ id: u.id, email: u.email, name: u.name, role: u.role });

@Injectable()
export class AuthService {
  constructor(private readonly users: UsersService, private readonly jwt: JwtService) {}

  /** Public sign-up. `owner` is for people listing their own vehicles/homestays; `admin` can never be self-registered. */
  async register(input: RegisterInput, role: Extract<Role, 'customer' | 'owner'>): Promise<AuthResponse> {
    if (await this.users.findByEmail(input.email)) throw new ConflictException('Email already registered');
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await this.users.create({ email: input.email, name: input.name, passwordHash, role });
    return this.issue(user);
  }

  async login(input: LoginInput, allowedRoles?: Role[]): Promise<AuthResponse> {
    const user = await this.users.findByEmail(input.email);
    const ok = user && (await bcrypt.compare(input.password, user.passwordHash));
    if (!user || !ok || (allowedRoles && !allowedRoles.includes(user.role))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.issue(user);
  }

  async me(id: string): Promise<AuthUser> {
    const user = await this.users.findById(id);
    if (!user) throw new UnauthorizedException();
    return toAuthUser(user);
  }

  private async issue(user: UserRow): Promise<AuthResponse> {
    const accessToken = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { accessToken, user: toAuthUser(user) };
  }
}
