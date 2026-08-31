import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsString()
  @IsNotEmpty()
  gender!: string;

  @IsDateString()
  birthDate!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  whatsappCountryCode!: string;

  @IsString()
  @IsNotEmpty()
  whatsappNumber!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  @MinLength(8)
  repeatPassword!: string;
}
