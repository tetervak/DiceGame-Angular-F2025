import { Component } from '@angular/core';
import {MyHeader} from './my-header/my-header';
import {MyFooter} from './my-footer/my-footer';
import {RouterOutlet} from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [
    MyHeader,
    MyFooter,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
