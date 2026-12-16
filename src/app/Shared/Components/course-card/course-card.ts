import { booleanAttribute, Component, computed, input, output } from '@angular/core';
import { CourseDto } from '../../../Models/course-dto';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-course-card',
  styleUrl: './course-card.css',
  templateUrl: './course-card.html',
})
export class CourseCard {
course=input.required<CourseDto>(); 
showPrice =input(true, {
  transform:booleanAttribute
}); 

isFree = computed(()=>this.course().price <=10); 
viewDetails = output<number>(); 
onViewDetails()
{
  this.viewDetails.emit(this.course().id); 
}



}
