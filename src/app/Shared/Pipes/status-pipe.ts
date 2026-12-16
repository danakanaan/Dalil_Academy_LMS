import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../../Core/Services/course-service';



@Pipe({
  name: 'status',
  pure:false
})
export class StatusPipe implements PipeTransform {
  transform(value:Course): string {
    console.log("Status pipe Excuted!!");
    
    return value.isActive ? "Active" : "InActive"

  }
}
