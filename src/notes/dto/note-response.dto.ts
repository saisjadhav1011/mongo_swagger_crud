import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class NoteResponseDto {
    @ApiProperty({ description: 'The unique identifier of the note', example: '507f1f77bcf86cd799439011' })
    @Expose()
    id!: string;

    @ApiProperty({ description: 'The title of the note', example: 'Meeting Notes' })
    @Expose()
    title!: string;

    @ApiProperty({ description: 'The content of the note', example: 'Discuss project milestones and deadlines.' })
    @Expose()
    content?: string;

    @ApiProperty({ description: 'The ID of the user who created the note', example: '507f1f77bcf86cd799439011' })
    @Expose()
    user!: string;
}