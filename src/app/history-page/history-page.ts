import {Component, signal, WritableSignal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {HistoryService} from '../history-service';
import {RollData} from '../roll-data';

@Component({
  selector: 'app-history-page',
  imports: [
    RouterLink
  ],
  templateUrl: './history-page.html',
  styleUrl: './history-page.css'
})
export class HistoryPage {

    history: WritableSignal<RollData[]> = signal([])

    constructor(historyService: HistoryService) {
      this.history.set(historyService.data)
    }
}
