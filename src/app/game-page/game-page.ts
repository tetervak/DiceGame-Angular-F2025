import {Component, signal, WritableSignal} from '@angular/core';
import {RollData} from '../roll-data';
import {DiceDisplay} from '../dice-display/dice-display';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {GameService} from '../game-service';
import {HistoryService} from '../history-service';

@Component({
  selector: 'app-game-page',
  imports: [
    DiceDisplay,
    FormsModule,
    RouterLink
  ],
  templateUrl: './game-page.html',
  styleUrl: './game-page.css'
})
export class GamePage {
  rollData: WritableSignal<RollData | undefined> = signal(undefined);
  numberOfDice: number = 3;

  constructor(private gameService: GameService, private historyService: HistoryService) {
  }

  onRollDice(): void {
    this.rollData.set(this.gameService.getRollData(this.numberOfDice));
    this.historyService.addRollData(this.rollData()!!);
  }
}
