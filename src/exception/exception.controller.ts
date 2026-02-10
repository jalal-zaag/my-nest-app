import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExeptionFilter } from '../filters/http-exeption/http-exeption.filter';

@Controller('exception')
@UseFilters(HttpExeptionFilter)
export class ExceptionController {
  @Get("hello/:id")
  getHello(@Param("id", ParseIntPipe) id: number) {
      return {message: `Your ID is: ${id}`};
  }
}
