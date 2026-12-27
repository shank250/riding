import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from '@nestjs/common';
import { LoginInput, RegisterInput, loginSchema, registerSchema } from '@riding/shared';
import { AuthGuard, JwtPayload } from './auth.guard';
import { AuthService } from './auth.service';
import { ZodPipe } from './zod.pipe';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  // --- Customer app ---
  @Post('customer/register')
  registerCustomer(@Body(new ZodPipe(registerSchema)) body: RegisterInput) {
    return this.auth.register(body, 'customer');
  }

  @Post('customer/login')
  @HttpCode(200)
  loginCustomer(@Body(new ZodPipe(loginSchema)) body: LoginInput) {
    return this.auth.login(body, ['customer', 'owner', 'admin']);
  }

  // --- Admin portal (owners run their business; admins run the platform) ---
  @Post('admin/register')
  registerOwner(@Body(new ZodPipe(registerSchema)) body: RegisterInput) {
    return this.auth.register(body, 'owner');
  }

  @Post('admin/login')
  @HttpCode(200)
  loginAdmin(@Body(new ZodPipe(loginSchema)) body: LoginInput) {
    return this.auth.login(body, ['owner', 'admin']);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req: { user: JwtPayload }) {
    return this.auth.me(req.user.sub);
  }
}
