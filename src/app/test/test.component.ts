import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-test',
  template: `
         <!--Passing data from parent to child component using @input() decorator-->
         
         <!--<h2> Hello from {{ paranetData }}</h2>-->
         <!--<h2> My name from paranetData is {{ name }}</h2>-->
  
         <!--The @Input decorator is used to pass data from a parent component to a child component. It allows the child component to receive data as input properties. -->
        <!--In this example, the child component (TestComponent) has an input property named 'name' that receives data from the parent component (AppComponent) through property binding.-->
       
         <!--//sending data to parent component using event emitter and @output() decorator-->
         <button (click)="fireEvent()">Send Data to Parent</button>
  
  <!--The @Output decorator is used to send data from a child component to a parent component. -->
  <!--It allows the child component to emit events that the parent component can listen to. -->
  <!--In this example, the child component (TestComponent) has an output property named 'childEventData' --><!--which is an instance of EventEmitter--><!--
      that emits data to the parent component (AppComponent) when the 'fireEvent' method is called upon button click. <!--
      The parent component listens to this event using event binding.-->     
  <!--In summary, @Input is for passing data down from parent to child, while @Output is for sending data up from child to parent.-->
  <!--In this example, the child component (TestComponent) uses the @Input decorator to receive data from the parent component (AppComponent) through the 'name' property. The child component also uses the @Output decorator to create an event emitter (childEventData) that sends data back to the parent component when the button is clicked. The parent component listens for this event and handles it using the 'onChildEvent' method.-->  
 
  <!--next topic: Pipes--><!--Pipes allow us to transform data before displaying it in the view-->

  <!--// some of the pipes examples applicable on string and objects-->
  <h2>{{ myName }}</h2>
  <h2>{{ myName | uppercase }}</h2>
  <h2>{{ myName | lowercase }}</h2>
  <h2>{{ myName | titlecase }}</h2>
  <h2>{{ myName | slice:3}}</h2>
  <h2>{{ myName | slice:3:5}}</h2>
  <h2>{{ person | json }}</h2>

  <!--// some of the pipes examples applicable on Numbers, percennt (percent pipe), currency (currency pipes), and date (date pipes)-->
  <h2>Number Pipe: {{ 5.678 | number:'1.2-3' }}</h2> <h2>Number Pipe: {{ 5.678 | number:'1.4-5' }}</h2>
  <h2>Percent Pipe: {{ 0.25 | percent }}</h2>
  <h2>Currency Pipe: {{ 5.678 | currency }}</h2><h2>Currency Pipe: {{ 5.678 | currency:'INR' }}</h2><h2>Currency Pipe: {{ 5.678 | currency:'INR' : 'code' }}</h2>
  
  <h2>Date Pipe: {{ todayDate }}</h2>
  <h2>Date Pipe: {{ todayDate | date:'short' }}</h2>
  <h2>Date Pipe: {{ todayDate | date:'shortDate' }}</h2>
  <h2>Date Pipe: {{ todayDate | date:'shortTime' }}</h2>

  <!--Explanation of Pipes-->
  
  <!--Pipes are used to transform data in Angular templates. They take input data and transform it into a desired output format. -->
  <!--For example, the built-in DatePipe can be used to format dates, and the UpperCasePipe can be used to convert text to uppercase.-->
  <!--Pipes can be used in templates by using the pipe operator (|) followed by the pipe name. -->
  <!--Custom pipes can also be created to implement specific data transformations as needed.-->
  

  
  `,
  
  styleUrls: ['./test.component.css']
})
export class TestComponent implements OnInit {


  //@Input() public paranetData;
  @Input('paranetData') public name;// sometimes different property name required while passing data from parent to child component, we can alias it like this

  //the way our child component is sending data to parent component using event emitter and output decorator, similarly parent component can send data to child component using input decorator as shown above

  @Output() public childEventData = new EventEmitter(); // creating event emitter object and @Output decorator to send data from child to parent component

  fireEvent(){
    this.childEventData.emit('Hey, Data from child component using event emitter'); // emitting data to parent component
  }
  

  public myName = "Ashish shukla";

  public person = {
    "firstName": "Ashish",
    "lastName": "Shukla"
  };

  public todayDate = new Date();

  constructor() { }

  ngOnInit() {
  }

}
