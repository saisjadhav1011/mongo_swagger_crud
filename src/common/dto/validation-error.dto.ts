import { ApiProperty } from '@nestjs/swagger';

export class ValidationErrorDto {

  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({
    type: [String],
    example: [
      "firstName should not be empty",
      "firstName must be a string"
    ]
  })
  message: string[];

  @ApiProperty({ example: "Bad Request" })
  error: string;
}