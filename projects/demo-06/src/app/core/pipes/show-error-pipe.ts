import { HttpErrorResponse } from '@angular/common/http';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showError',
})
export class ShowErrorPipe implements PipeTransform {
  transform(error: HttpErrorResponse | Error | string | null): string {
    if (error instanceof HttpErrorResponse) {
      return error.error?.message ?? error.error?.error ?? error.message;
    } else if (error instanceof Error) {
      return error.message;
    } else if (typeof error === 'string') {
      return error;
    } else {
      return 'Error desconocido';
    }
  }
}
