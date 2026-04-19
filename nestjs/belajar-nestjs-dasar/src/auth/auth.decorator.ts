import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { CustomRequest } from './auth.middleware';

export const Auth = createParamDecorator(
  (data: unknown, context: ExecutionContext): any => {
    const request: CustomRequest = context.switchToHttp().getRequest();
    return request.user;
  },
);
