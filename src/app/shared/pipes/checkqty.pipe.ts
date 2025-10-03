import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'checkqty'
})
export class CheckQtyPipe implements PipeTransform {

  transform(qty: number){
    if(qty < 100){
      return"low quantity"
    }else if(qty == 0){
      return"sold out"
    }

    return null;
  }

}
