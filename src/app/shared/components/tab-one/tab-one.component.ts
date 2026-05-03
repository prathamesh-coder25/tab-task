import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-one',
  templateUrl: './tab-one.component.html',
  styleUrls: ['./tab-one.component.scss']
})
export class TabOneComponent implements OnInit {
selectedSkill : string = 'javascript'
  constructor() { }

  ngOnInit(): void {
  }

  onTabChange(skill : string){
    this.selectedSkill = skill
  }
}
