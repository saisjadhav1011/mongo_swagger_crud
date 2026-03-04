import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Note, NoteDocument } from './schema/note.schema';

@Injectable()
export class NotesService {

  constructor(
    @InjectModel(Note.name)
    private noteModel: Model<NoteDocument>,
  ) {}

  // CREATE NOTE
  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const note = new this.noteModel(createNoteDto);
    return note.save();
  }

  // GET ALL NOTES
  async findAll(): Promise<Note[]> {
    return this.noteModel.find().populate('user').exec();
  }

  // GET ONE NOTE
  async findOne(id: string): Promise<Note> {
    const note = await this.noteModel
      .findById(id)
      .populate('user')
      .exec();

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    return note;
  }

  // UPDATE NOTE
  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const updatedNote = await this.noteModel.findByIdAndUpdate(
      id,
      updateNoteDto,
      { new: true },
    );

    if (!updatedNote) {
      throw new NotFoundException('Note not found');
    }

    return updatedNote;
  }

  // DELETE NOTE
  async remove(id: string): Promise<Note> {
    const deletedNote = await this.noteModel.findByIdAndDelete(id);

    if (!deletedNote) {
      throw new NotFoundException('Note not found');
    }

    return deletedNote;
  }
}