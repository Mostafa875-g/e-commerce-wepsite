import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorHandlerInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'An unexpected error occurred';

      switch (error.status) {
        case 0:
          errorMessage = 'Network error. Please check your internet connection.';
          break;
        case 400:
          errorMessage = error.error?.message || 'Invalid request. Please check your input.';
          break;
        case 401:
          errorMessage = 'You are not authorized. Please login again.';
          break;
        case 403:
          errorMessage = 'Access denied. You do not have permission to perform this action.';
          break;
        case 404:
          errorMessage = 'The requested resource was not found.';
          break;
        case 409:
          errorMessage = error.error?.message || 'A conflict occurred. Please try again.';
          break;
        case 422:
          if (error.error?.errors) {
            const validationErrors = error.error.errors;
            if (typeof validationErrors === 'object') {
              const firstError = Object.values(validationErrors)[0];
              errorMessage = Array.isArray(firstError) ? firstError[0] : firstError as string;
            } else {
              errorMessage = validationErrors;
            }
          } else {
            errorMessage = error.error?.message || 'Validation failed. Please check your input.';
          }
          break;
        case 429:
          errorMessage = 'Too many requests. Please wait a moment and try again.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        case 502:
          errorMessage = 'Service temporarily unavailable. Please try again later.';
          break;
        case 503:
          errorMessage = 'Service is currently unavailable. Please try again later.';
          break;
        case 504:
          errorMessage = 'Request timeout. Please try again.';
          break;
        default:
          errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
      }

      toastr.error(errorMessage, 'Error', {
        timeOut: 5000,
        closeButton: true,
        progressBar: true
      });

      if (typeof window !== 'undefined' && !window.location.href.includes('localhost')) {
        console.error('HTTP Error:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          message: errorMessage,
          error: error.error
        });
      }

      return throwError(() => error);
    })
  );
};
