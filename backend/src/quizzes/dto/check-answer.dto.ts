// src/quizzes/dto/check-answer.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CheckAnswerDto {
  @ApiProperty({ example: 'uuid-pregunta' })
  @IsString()
  @IsNotEmpty()
  questionId: string;

  @ApiProperty({ example: 'uuid-respuesta' })
  @IsString()
  @IsNotEmpty()
  answerId: string;
}
