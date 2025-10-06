import { IsString, IsNotEmpty, Length, IsInt, Min, Max, Matches } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @Length(2, 50, { message: 'Name must be between 2 and 50 characters' })
  name: string;

  @IsInt({ message: 'Age must be a number' })
  @Min(0, { message: 'Age must be at least 0' })
  @Max(120, { message: 'Age cannot exceed 120' })
  age: number;

  @IsString()
  @IsNotEmpty({ message: 'Mobile number is required' })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be 10 digits' })
  mobileNo: string;
}
