import { Injectable } from '@angular/core';
import {RollData} from './roll-data';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  data: RollData[] = [];

  addRollData(rollData: RollData): void {
    this.data.push(rollData);
  }

}
