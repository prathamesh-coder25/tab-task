import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-three',
  templateUrl: './tab-three.component.html',
  styleUrls: ['./tab-three.component.scss']
})
export class TabThreeComponent implements OnInit {
  selectedSkill1: string = '';

  skills = [
    {
      id: 'html',
      name: 'HTML',
      content: 'HTML is the foundation of all web pages, used to define structure and layout.'
    },
    {
      id: 'css',
      name: 'CSS',
      content: 'CSS controls the appearance and layout of webpages and helps in responsive design.'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      content: 'JavaScript enables interactive and dynamic web applications.'
    },
    {
      id: 'angular',
      name: 'Angular',
      content: 'Angular is a TypeScript-based framework for building scalable web applications.'
    }
  ];
  constructor() { }

  ngOnInit(): void {
      this.selectedSkill1 = this.skills[0].id;
  }

  onTabChange(id: string){
  this.selectedSkill1 = id

}
}