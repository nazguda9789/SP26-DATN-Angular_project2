import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { Product } from '../product/product';
import { Footer } from '../footer/footer';
@Component({
  selector: 'app-main-page',
  imports: [Navbar,RouterOutlet,Product,Footer],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {

}
