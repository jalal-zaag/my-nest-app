import { IsInt, IsString } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  name ;

  @IsInt()
  age: number;
}