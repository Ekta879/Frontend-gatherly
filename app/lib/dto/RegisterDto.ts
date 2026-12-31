
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  Matches,
  Equals,
} from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Full name is required' })
  @IsString()
  fullName!: string;

  @IsEmail({}, { message: 'Please enter a valid email address' })
  email!: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, {
    message: 'Password must be at least 8 characters',
  })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: 'Password must contain letters and numbers',
  })
  password!: string;

  @IsNotEmpty({ message: 'Please confirm your password' })
  @IsString()
  confirmPassword!: string;

  @Equals(true, { message: 'Please accept the terms and conditions' })
  acceptTerms!: boolean;
}
