import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsPositive, IsString, Length, Max } from 'class-validator';

export class PatchProductReq {
  @ApiProperty()
  @IsString()
  @Length(3, 100, { message: 'Name must be between 3 and 100 characters' })
  @IsOptional()
  name?: string;

  @ApiProperty()
  @IsString()
  @Length(3, 255)
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  @Length(3, 100, { message: 'Category must be between 3 and 100 characters' })
  category?: string;

  @ApiProperty()
  @IsPositive()
  @Max(1000000)
  @IsOptional()
  price?: number;
}
