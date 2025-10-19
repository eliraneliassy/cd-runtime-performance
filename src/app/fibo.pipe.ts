import { Pipe, PipeTransform } from '@angular/core';
import {fibonacci} from "./core/utils/fibonacci";

@Pipe({
  name: 'fibo',
  standalone: true
})
export class FiboPipe implements PipeTransform {

  static cache: {[key:number]: number} = {};

  transform(value: number, ...args: unknown[]): number {

    if(!FiboPipe.cache[value]) {
      FiboPipe.cache[value] = fibonacci(value)
      console.log('CALC FIBO');
    }

    return FiboPipe.cache[value];

  }

}
