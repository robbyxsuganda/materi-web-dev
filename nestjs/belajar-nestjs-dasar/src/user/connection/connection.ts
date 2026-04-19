import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export class Connection {
  getName(): string {
    return 'Robby Suganda';
  }
}

@Injectable()
export class MySQLConnection extends Connection {
  getName(): string {
    return 'Mysql';
  }
}

@Injectable()
export class MongoDBConnection extends Connection {
  getName(): string {
    return 'MogoDB';
  }
}

export function createConnection(configService: ConfigService): Connection {
  if (configService.get('DATABASE') == 'mysql') {
    return new MySQLConnection();
  } else {
    return new MongoDBConnection();
  }
}
