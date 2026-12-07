import { Pipe, PipeTransform } from '@angular/core';
import { Course, Courses } from '../../Pages/courses/courses';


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
