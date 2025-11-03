import {Component, input, Input, InputSignal} from '@angular/core';

@Component({
  selector: 'app-dice-display',
  imports: [],
  templateUrl: './dice-display.html',
  styleUrl: './dice-display.css'
})
export class DiceDisplay {
 values: InputSignal<number[] | undefined> = input<number[] | undefined>(undefined);
}
