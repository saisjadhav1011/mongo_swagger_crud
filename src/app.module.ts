import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { NotesModule } from './notes/notes.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/mongo_crud'),
    UserModule,
    NotesModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
