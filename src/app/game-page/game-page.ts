import { Component } from '@angular/core';
import {RollData} from '../roll-data';
import {DiceDisplay} from '../dice-display/dice-display';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {GameService} from '../game-service';
import {HistoryService} from '../history-service';
import {StorageService} from '../storage-service';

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
  rollData: RollData | undefined;
  numberOfDice: number = 3;

  constructor(
    private gameService: GameService,
    private historyService: HistoryService,
    private storageService: StorageService
  ) {
    if(storageService.isRollDataSaved()){
      this.rollData = storageService.loadRollData()
      this.numberOfDice = this.rollData.numberOfDice;
    }
  }

  onRollDice(): void {
    this.rollData = this.gameService.getRollData(this.numberOfDice);
    this.historyService.addRollData(this.rollData);
    this.storageService.saveRollData(this.rollData);
  }
}
