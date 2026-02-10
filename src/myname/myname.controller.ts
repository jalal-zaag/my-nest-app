import { Body, Controller, Post } from '@nestjs/common';
import { UppercasePipe } from '../common/pipes/uppercase/uppercase.pipe';

@Controller('myname')
export class MynameController {
  @Post('custom')
  transFormName(@Body('name', new UppercasePipe())name: string) {
    return {
      message: `Your transformed name is ${name}`,
    };
  }
}
