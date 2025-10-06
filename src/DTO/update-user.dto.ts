
import { IsString, IsOptional, Length, IsInt, Min, Max, Matches } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  @Length(2, 50)
  name?: string;

  @IsInt()
  @IsOptional()
  @Min(0)
  @Max(120)
  age?: number;

  @IsString()
  @IsOptional()
  @Matches(/^\d{10}$/)
  mobileNo?: string;
}
