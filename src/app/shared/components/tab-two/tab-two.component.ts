import { Component, OnInit } from '@angular/core';
import { Icar, } from '../../models/tab-two';

@Component({
  selector: 'app-tab-two',
  templateUrl: './tab-two.component.html',
  styleUrls: ['./tab-two.component.scss']
})
export class TabTwoComponent implements OnInit {
  CarArr: Array<Icar> = [
  {
    CarTitle: 'BMW',
    CarName: 'bmw',
    CarContent: `<strong>BMW</strong> BMW is a German luxury automobile manufacturer known for its high-performance vehicles, premium design, and advanced engineering. It offers a wide range of cars from sporty sedans to luxury SUVs.`
  },
  {
    CarTitle: 'Audi',
    CarName: 'audi',
    CarContent: `<strong>AUDI</strong> Audi is a German car manufacturer famous for its modern design, cutting-edge technology, and Quattro all-wheel-drive system. It produces luxury sedans, SUVs, and sports cars.`
  },
  {
    CarTitle: 'Tesla',
    CarName: 'tesla',
    CarContent: `<strong>TESLA</strong> Tesla is an American electric vehicle company known for innovation in EV technology, autopilot features, and sustainable energy solutions. Its cars are fully electric and high-tech.`
  },
  {
    CarTitle: 'Toyota',
    CarName: 'toyota',
    CarContent: `<strong>TOYOTA</strong> Toyota is a Japanese automobile manufacturer known for reliability, fuel efficiency, and hybrid technology. It produces a wide range of affordable and durable vehicles.`
  }
]

  selectedCar : string = 'bmw'
  constructor() { }

  ngOnInit(): void {
  }
  onTabChange(car : string){
    this.selectedCar = car
  }
}
