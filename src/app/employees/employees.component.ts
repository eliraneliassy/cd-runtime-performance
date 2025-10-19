import {ChangeDetectionStrategy, Component, EventEmitter, Input, Output} from '@angular/core';
import {Employee} from "../employee.interface";
import {fibonacci} from "../fibo";
import {FormsModule} from "@angular/forms";



@Component({
  selector: 'app-employees',
  standalone: true,

  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss',
  imports: [
    FormsModule
  ]
})
export class EmployeesComponent {
  @Input() data: Employee[] = [];

  @Output() remove = new EventEmitter<Employee>();
  @Output() add = new EventEmitter<string>();
  label: string = '';
  @Input() department: string = '';



  handleKey(event: any) {
    if (event.keyCode === 13) {
      this.add.emit(this.label);
      this.label = '';
    }
  }

  calculate(num: number) {
    console.log('CALC FIBO');
    return fibonacci(num);
  }
}
