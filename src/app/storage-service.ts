import {Injectable} from '@angular/core';
import {RollData} from './roll-data';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private static readonly rollKey: String = 'roll';

  saveRollData(rollData: RollData): void {
    // @ts-ignore
    localStorage[StorageService.rollKey] = JSON.stringify(rollData);
  }

  loadRollData(): RollData {
    // @ts-ignore
    return JSON.parse(localStorage[StorageService.rollKey]);
  }

  isRollDataSaved(): boolean {
    // @ts-ignore
    return localStorage.getItem(StorageService.rollKey) !== null;
  }
}
