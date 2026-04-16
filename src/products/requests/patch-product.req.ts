import { ApiProperty } from '@nestjs/swagger';

export class PatchProductReq {
  @ApiProperty()
  name?: string;
  @ApiProperty()
  description?: string;
  @ApiProperty()
  category?: string;
  @ApiProperty()
  price?: number;
}
