import { applyDecorators } from '@nestjs/common';
import { ApiBadRequestResponse, ApiNotFoundResponse, ApiInternalServerErrorResponse } from '@nestjs/swagger';
import { ValidationErrorDto } from '../dto/validation-error.dto';
import { NotFoundErrorDto } from '../dto/not-found-error.dto';

export function ApiCrudResponses() {
  return applyDecorators(
    ApiBadRequestResponse({
      description: 'Validation Error',
      type: ValidationErrorDto
    }),
    ApiNotFoundResponse({
      description: 'Resource Not Found',
      type: NotFoundErrorDto
    }),
    ApiInternalServerErrorResponse({
      description: 'Internal server error'
    })
  );
}