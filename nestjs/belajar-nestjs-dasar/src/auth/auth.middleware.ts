import {
  HttpException,
  HttpStatus,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { User } from '@prisma/client';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from 'src/prisma/prisma/prisma.service';

export interface CustomRequest extends Request {
  user: User;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private prismaService: PrismaService) {}
  async use(req: CustomRequest, res: Response, next: NextFunction) {
    const username = Number(req.headers['x-username']);
    if (!username)
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);

    const user = await this.prismaService.user.findUnique({
      where: {
        id: username,
      },
    });

    if (user) {
      req.user = user;
      next();
    } else {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }
  }
}
