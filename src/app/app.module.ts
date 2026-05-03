import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TabOneComponent } from './shared/components/tab-one/tab-one.component';
import { TabTwoComponent } from './shared/components/tab-two/tab-two.component';
import { TabThreeComponent } from './shared/components/tab-three/tab-three.component';
import { TabfourComponent } from './shared/components/tabfour/tabfour.component';

@NgModule({
  declarations: [
    AppComponent,
    TabOneComponent,
    TabTwoComponent,
    TabThreeComponent,
    TabfourComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
