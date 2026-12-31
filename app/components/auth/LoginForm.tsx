
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { LoginDto } from '@/app/lib/dto/LoginDto';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginDto) => {
    console.log(data);
    alert('Login validation successful! Ready to send to backend.');
  };

  return (
    <div className="form-container login-form">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="login-email">Email address*</label>
          <div className="input-with-icon">
            <Image src="/mail (1).png" alt="" width={14} height={14} />
            <input
              id="login-email"
              type="email"
              placeholder="Enter email address"
              aria-label="Email Address"
              {...register('email')}
            />
          </div>
          {errors.email && (
            <small className="error">
              {errors.email.message}
            </small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password*</label>

          <div className="password-field input-with-icon">
            <Image src="/padlock (1).png" alt="" width={14} height={14} />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              aria-label="Password"
              {...register('password')}
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword(!showPassword)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
            </button>
          </div>

          {errors.password && (
            <small className="error">
              {errors.password.message}
            </small>
          )}
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging in...' : 'Login Account'}
        </button>
      </form>

      <div className="form-divider">
        <span>OR</span>
      </div>

      <button
        type="button"
        className="google-button"
        onClick={() =>
          alert('Google login is not connected yet.')
        }
      >
        <Image src="/google (1).png" alt="" width={16} height={16} />
        Sign in with Google
      </button>
    </div>
  );
}
