import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class CreateUserResponseDto {
    @ApiProperty({ description: 'The unique identifier of the user', example: '60d0fe4f5311236168a109ca' })
    @Expose()
    id: string;

    @ApiProperty({ description: 'The first name of the user', example: 'John' })
    @Expose()
    firstName: string;

    @ApiProperty({ description: 'The last name of the user', example: 'Doe' })
    @Expose()
    lastName: string;

    @ApiProperty({ description: 'The email address of the user', example: 'john@domain.com' })
    @Expose()
    email: string;
}