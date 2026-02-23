import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { Product } from '../product/product';

@Component({
  selector: 'app-main-page',
  imports: [Navbar,RouterOutlet,Product],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {

}
