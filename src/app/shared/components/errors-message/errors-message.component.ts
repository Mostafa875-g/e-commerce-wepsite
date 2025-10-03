import { Component, Input, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'errors-message',
  imports: [],
  templateUrl: './errors-message.component.html',
styleUrls: ['./errors-message.component.scss']
})
export class ErrorsMessageComponent {
  @Input() control!: AbstractControl | null
}

