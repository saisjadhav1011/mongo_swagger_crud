import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { ApiCrudResponses } from 'src/common/decorators/api-crud-responses.decorator';
import { User } from './schema/user.schema';
import { CreateUserResponseDto } from './dto/create-user-response.dto';


@ApiTags('Users')
@Controller('users')
@ApiCrudResponses()
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user', description: 'Creates a new user with the provided details.' })
  @ApiBody({ type: CreateUserDto, description: 'The details of the user to create.' })
  @ApiResponse({ status: 201, description: 'The user has been successfully created.', type: CreateUserResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request. The input data is invalid.' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users', description: 'Retrieves a list of all users.' })
  @ApiResponse({ status: 200, description: 'A list of users has been successfully retrieved.', type: [CreateUserResponseDto] })
  @ApiResponse({ status: 404, description: 'Not Found. No users found.' })
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID', description: 'Retrieves a user by their unique identifier.' })
  @ApiParam({ name: 'id', description: 'The unique identifier of the user to retrieve.', example: '60d0fe4f5311236168a109ca' })
  @ApiResponse({ status: 200, description: 'The user has been successfully retrieved.', type: CreateUserResponseDto })
  @ApiResponse({ status: 404, description: 'Not Found. The user with the specified ID does not exist.' })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user', description: 'Updates the details of an existing user.' })
  @ApiParam({ name: 'id', description: 'The unique identifier of the user to update.', example: '60d0fe4f5311236168a109ca' })
  @ApiBody({ type: UpdateUserDto, description: 'The updated details of the user.' })
  @ApiResponse({ status: 200, description: 'The user has been successfully updated.', type: CreateUserResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request. The input data is invalid.' })
  @ApiResponse({ status: 404, description: 'Not Found. The user with the specified ID does not exist.' })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user', description: 'Deletes a user by their unique identifier.' })
  @ApiParam({ name: 'id', description: 'The unique identifier of the user to delete.', example: '60d0fe4f5311236168a109ca' })
  @ApiResponse({ status: 200, description: 'The user has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Not Found. The user with the specified ID does not exist.' })
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
