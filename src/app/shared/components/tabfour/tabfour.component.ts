import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tabfour',
  templateUrl: './tabfour.component.html',
  styleUrls: ['./tabfour.component.scss']
})
export class TabfourComponent implements OnInit {
selectedFramework : string = 'Angular';
  constructor() { }

  ngOnInit(): void {
  }
 onTabChange(value : string){
  this.selectedFramework = value
}
}
