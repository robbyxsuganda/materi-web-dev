import { Injectable } from '@nestjs/common';
import { ValidationService } from 'src/validation/validation/validation.service';
import * as z from 'zod';

@Injectable()
export class UserService {
  constructor(private validationService: ValidationService) {}
  sayHello(firstName: string, lastName: string): string {
    const schema = z.object({
      firstName: z.string().min(3).max(100),
      lastName: z.string().min(3).max(100),
    });
    const result = this.validationService.validate(schema, {
      firstName,
      lastName,
    });

    return `Hello ${result?.firstName} ${result?.lastName}`;
  }
}
