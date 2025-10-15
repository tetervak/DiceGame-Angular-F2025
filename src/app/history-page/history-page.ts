import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {HistoryService} from '../history-service';

@Component({
  selector: 'app-history-page',
  imports: [
    RouterLink
  ],
  templateUrl: './history-page.html',
  styleUrl: './history-page.css'
})
export class HistoryPage {
    constructor(public historyService: HistoryService) {
    }
}
