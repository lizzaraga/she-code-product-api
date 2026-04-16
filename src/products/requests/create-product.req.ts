import { ApiProperty } from '@nestjs/swagger';
import { IsPositive, IsString, Length, Max, Min } from 'class-validator';

export class CreateProductReq {
  @ApiProperty()
  @IsString()
  @Length(3, 100, { message: 'Name must be between 3 and 100 characters' })
  name: string;

  @ApiProperty()
  @IsString()
  @Length(3, 255)
  description: string;

  @ApiProperty()
  @IsString()
  @Length(3, 100, { message: 'Category must be between 3 and 100 characters' })
  category: string;

  @ApiProperty()
  @IsPositive()
  @Max(1000000)
  price: number;
}
