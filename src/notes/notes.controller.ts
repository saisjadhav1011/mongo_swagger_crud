import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { NoteResponseDto } from './dto/note-response.dto';

@ApiTags('notes')
@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new note', description: 'Creates a new note with the provided details.' })
  @ApiBody({ type: CreateNoteDto, description: 'The details of the note to create.' })
  @ApiResponse({ status: 201, description: 'The note has been successfully created.', type: NoteResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request. The input data is invalid.' })
  create(@Body() createNoteDto: CreateNoteDto) {
    return this.notesService.create(createNoteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all notes', description: 'Retrieves a list of all notes.' })
  @ApiResponse({ status: 200, description: 'A list of notes has been successfully retrieved.', type: [NoteResponseDto] })
  @ApiResponse({ status: 404, description: 'Not Found. No notes found.' })
  findAll() {
    return this.notesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a note by ID', description: 'Retrieves a note by its unique identifier.' })
  @ApiParam({ name: 'id', description: 'The unique identifier of the note to retrieve.', example: '507f1f77bcf86cd799439011' })
  @ApiResponse({ status: 200, description: 'The note has been successfully retrieved.', type: NoteResponseDto })
  @ApiResponse({ status: 404, description: 'Not Found. The note with the specified ID does not exist.' })
  findOne(@Param('id') id: string) {
    return this.notesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a note', description: 'Updates the details of an existing note.' })
  @ApiParam({ name: 'id', description: 'The unique identifier of the note to update.', example: '507f1f77bcf86cd799439011' })
  @ApiBody({ type: UpdateNoteDto, description: 'The updated details of the note.' })
  @ApiResponse({ status: 200, description: 'The note has been successfully updated.', type: NoteResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request. The input data is invalid.' })
  @ApiResponse({ status: 404, description: 'Not Found. The note with the specified ID does not exist.' })
  update(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto) {
    return this.notesService.update(id, updateNoteDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a note', description: 'Deletes a note by its unique identifier.' })
  @ApiParam({ name: 'id', description: 'The unique identifier of the note to delete.', example: '507f1f77bcf86cd799439011' })
  @ApiResponse({ status: 200, description: 'The note has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Not Found. The note with the specified ID does not exist.' })
  remove(@Param('id') id: string) {
    return this.notesService.remove(id);
  }
}
