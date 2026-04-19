import { PrismaService } from 'src/prisma/prisma/prisma.service';
import { User } from '@prisma/client';
import { Logger } from 'winston';
import { Inject, Injectable } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';

@Injectable()
export class UserRepository {
  constructor(
    private prismaService: PrismaService,
    @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
  ) {
    this.logger.info(`Create user repository`);
  }

  async save(first_name: string, last_name?: string): Promise<User> {
    this.logger.info(
      `create user with first_name ${first_name} and last_name ${last_name}`,
    );
    return await this.prismaService.user.create({
      data: {
        first_name,
        last_name,
      },
    });
  }
}
