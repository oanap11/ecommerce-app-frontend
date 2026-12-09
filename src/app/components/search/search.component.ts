import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrl: './search.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class SearchComponent {

  constructor(private router: Router) {}

  searchForProduct(productName: string){
    console.log(productName);
    this.router.navigateByUrl(`/search/${productName}`);
  }

}
