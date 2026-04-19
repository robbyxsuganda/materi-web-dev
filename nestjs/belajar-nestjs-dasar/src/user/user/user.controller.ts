import {
  Controller,
  Post,
  Get,
  Req,
  Res,
  Query,
  Param,
  Header,
  HttpCode,
  Redirect,
  Inject,
  HttpException,
  ParseIntPipe,
  UseFilters,
  Body,
  UsePipes,
  UseInterceptors,
} from '@nestjs/common';
import type { HttpRedirectResponse } from '@nestjs/common';
import type { Request, Response } from 'express';
import { UserService } from './user.service';
import { Connection } from '../connection/connection';
import { MailService } from '../mail/mail.service';
import { UserRepository } from '../user-repository/user-repository';
import { MemberService } from '../member/member.service';
import { ValidationPipe } from 'src/validation/validation.pipe';
import {
  LoginUserRequest,
  loginUserRequestValidation,
} from 'src/model/login.model';
import { ValidationFilter } from 'src/validation/validation.filter';
import { TimeInterceptor } from 'src/time/time.interceptor';
import { Auth } from 'src/auth/auth.decorator';
import type { User } from '@prisma/client';
import { Roles } from 'src/role/role.decorator';

@Controller('/api/users')
export class UserController {
  constructor(
    private userService: UserService,
    private connection: Connection,
    private mailService: MailService,
    @Inject('EmailService') private emailService: MailService,
    private userRepository: UserRepository,
    private memberService: MemberService,
  ) {}
  // bisa juga tanpa menggunakan constructor
  // @Inject()
  // @Optional()
  // private userService: UserService;

  @Post()
  post(): string {
    return 'POST';
  }

  @UsePipes(new ValidationPipe(loginUserRequestValidation))
  @UseFilters(ValidationFilter)
  @Post('/login')
  @Header('Content-Type', 'application/json')
  @UseInterceptors(TimeInterceptor)
  login(@Query('name') name: string, @Body() request: LoginUserRequest) {
    return {
      data: `Hello ${request.username}`,
    };
  }

  @Get('/current')
  @Roles(['admin', 'operator'])
  current(@Auth() user: User): Record<string, any> {
    return {
      data: `Hello ${user.first_name} ${user.last_name}`,
    };
  }

  @Get('/connection')
  getConnection(): string {
    this.mailService.send();
    this.emailService.send();
    console.info(this.memberService.getConnectionName());
    this.memberService.sendEmail();
    return this.connection.getName();
  }

  @Post('/create')
  async create(
    @Query('first_name') first_name: string,
    @Query('last_name') last_name: string,
  ): Promise<User> {
    if (!first_name) {
      throw new HttpException(
        {
          code: 400,
          errors: 'first_name is required',
        },
        400,
      );
    }
    return await this.userRepository.save(first_name, last_name);
  }

  @Get('/hello')
  // @UseFilters(ValidationFilter)
  async sayHello(
    @Query('firstName') firstName: string,
    @Query('lastName') lastName: string,
  ) {
    await this.simulateAsync();
    const res = this.userService.sayHello(firstName, lastName);
    return res;
  }

  @Get('/view/hello')
  viewHello(@Query('name') name: string, @Res() response: Response) {
    response.render('index.html', {
      tittle: 'Template Engine',
      name: name,
    });
  }

  @Get('set-cookie')
  setCookie(@Query('name') name: string, @Res() response: Response) {
    response.cookie('name', name);
    response.status(200).send('Success Set Cookie');
  }

  @Get('/get-cookie')
  getCookie(@Req() request: Request): string {
    return request.cookies['name'] as string;
  }

  @Get('/sample-response-express')
  sampleResponseExpress(@Res() response: Response) {
    response.status(200).json({ success: true, data: [] });
  }

  @Get('/redirect')
  @Redirect()
  redirect(): HttpRedirectResponse {
    return {
      url: '/api/users/sample-response',
      statusCode: 301,
    };
  }

  @Get('/sample-response')
  @Header('Content-type', 'application/json')
  @HttpCode(200)
  sampleResponse(): Record<string, string> {
    return {
      data: `Hello JSON`,
    };
  }

  @Get('/sample')
  get(): string {
    return 'SAMPLE';
  }

  @Get('/sample/:id')
  getDetailNest(@Param('id', ParseIntPipe) id: number): string {
    console.info(2 * id);
    return `Menggunakan decorator param nest id : ${id}`;
  }

  @Get('/:id')
  getDetail(@Req() request: Request): string {
    return `Menggunakan request param express id : ${String(request.params.id)}`;
  }

  private async simulateAsync(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}
