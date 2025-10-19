import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Employee} from "./employee.interface";
import {GeneratorService} from "./generator.service";
import {EmployeesComponent} from "./employees/employees.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  salesEmployees: Employee[] = [];
  rndEmployees: Employee[] = [];
  constructor(private generator: GeneratorService) { }

  ngOnInit(): void {
    this.salesEmployees = this.generator.generate(1000);
    this.rndEmployees = this.generator.generate(1000);
  }

  remove(list: Employee[], item: Employee) {
    list.splice(list.indexOf(item), 1);
  }

  add(list: Employee[], name: string) {
    list.unshift({ name: name, number: this.generator.generateNumber(10, 10) });
  }

}
