import { Injectable } from '@angular/core';
import {RollData} from './roll-data';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  private getRandomDiceValue(): number{
    return Math.floor(Math.random() * 6) + 1;
  }

  getRollData(numberOfDice: number): RollData{
    const values: number[] = [];
    let total: number = 0;
    for(let i: number = 0; i < numberOfDice; i++){
      const diceValue: number = this.getRandomDiceValue()
      values.push(diceValue);
      total += diceValue;
    }
    return {
      numberOfDice: numberOfDice,
      values: values,
      total: total
    };
  }
}
