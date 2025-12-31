import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'component-interaction';
  public name = "Ashish Shukla";
  public message: String = '';

  onChildEvent($event: String) {
    this.message = $event;
  }
}
