'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { RegisterDto } from '@/app/lib/dto/RegisterDto';

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const password = watch('password');
  const confirmPassword = watch('confirmPassword');
  const passwordsDoNotMatch =
    Boolean(confirmPassword) && confirmPassword !== password;

  const onSubmit = (data: RegisterDto) => {
    console.log(data);
    alert('Registration validation successful! Ready to send to backend.');
  };

  return (
    <div className="form-container register-form">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label htmlFor="register-name">Your fullname*</label>
          <input
            id="register-name"
            type="text"
            placeholder="Enter name here"
            {...register('fullName')}
          />
          {errors.fullName && <small className="error">{errors.fullName.message}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="register-email">Email address*</label>
          <input
            id="register-email"
            type="email"
            placeholder="Enter email address"
            {...register('email')}
          />
          {errors.email && <small className="error">{errors.email.message}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="register-password">Create password*</label>
          <div className="password-field">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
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
          {errors.password && <small className="error">{errors.password.message}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="register-confirm-password">Confirm password*</label>
          <div className="password-field">
            <input
              id="register-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm password"
              aria-invalid={passwordsDoNotMatch || Boolean(errors.confirmPassword)}
              {...register('confirmPassword', {
                validate: (value) => value === password || 'Passwords do not match',
              })}
            />
            <button
              type="button"
              className="password-toggle"
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
            </button>
          </div>
          {errors.confirmPassword && (
            <small className="error">{errors.confirmPassword.message}</small>
          )}
          {passwordsDoNotMatch && !errors.confirmPassword && (
            <small className="error">Passwords do not match</small>
          )}
        </div>

        <div className="terms-group">
          <label>
            <input type="checkbox" {...register('acceptTerms')} />
            <span>I agree to terms &amp; conditions</span>
          </label>
          {errors.acceptTerms && <small className="error">{errors.acceptTerms.message}</small>}
        </div>

        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Registering...' : 'Register Account'}
        </button>
      </form>

      <div className="form-divider"><span>Or</span></div>

      <button
        type="button"
        className="google-button"
        onClick={() => alert('Google registration is not connected yet.')}
      >
        <Image src="/google (1).png" alt="" width={15} height={15} />
        Register with Google
      </button>
    </div>
  );
}
