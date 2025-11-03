import {Component, input, Input, InputSignal, signal, Signal} from '@angular/core';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-my-footer',
  imports: [
    DatePipe
  ],
  templateUrl: './my-footer.html',
  styleUrl: './my-footer.css'
})
export class MyFooter {
 today: Signal<Date> = signal(new Date());
  name: InputSignal<string> = input<string>("Sheridan College");
}
