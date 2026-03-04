import { ApiProperty } from "@nestjs/swagger";
import { IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateNoteDto {
    @ApiProperty({ description: 'The title of the note', example: 'Meeting Notes', required: true})
    @IsString()
    @IsNotEmpty()
    title!: string;

    @ApiProperty({ description: 'The content of the note', example: 'Discuss project milestones and deadlines.', required: false })
    @IsString()
    @IsOptional()
    content?: string;

    @ApiProperty({ description: 'The ID of the user who created the note', example: '507f1f77bcf86cd799439011', required: true })
    @IsMongoId()
    @IsNotEmpty()
    user!: string;
}
