import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/core/database/prisma.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const { email, password } = dto;

    if (!email || !password) {
      throw new BadRequestException('Email va parol majburiy');
    }

    let payload: any = await this.prisma.teacher.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    let role = 'TEACHER';

    if (!payload) {
      payload = await this.prisma.user.findUnique({
        where: { email: email.trim().toLowerCase() },
      });
      role = payload?.role || 'USER';
    }

    if (!payload) {
      throw new UnauthorizedException('Foydalanuvchi yoki teacher topilmadi');
    }

      console.log(payload);
      
    const passwordValid = await bcrypt.compare(password, payload.password);
    
    if (!passwordValid) {
      throw new UnauthorizedException('Parol notogri');
    }

    const jwtPayload = {
      sub: payload.id,
      email: payload.email,
      role,
    };

    const access_token = await this.jwtService.signAsync(jwtPayload);

    return {
      access_token,
      data: {
        id: payload.id,
        email: payload.email,
        role,
        firstName: payload.firstName || payload.first_name || undefined,
        lastName: payload.lastName || payload.last_name || undefined,
        phone: payload.phone || undefined,
        photo: payload.photo || undefined,
      },
    };
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }
}