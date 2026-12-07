import { Directive, HostListener } from '@angular/core';
import { cwd } from 'process';

@Directive({
  selector: '[appEnglishOnly]',
})
export class EnglishOnly {
  @HostListener('keydown', ['$event'])
  onKeyDown(event:KeyboardEvent)
  {
    console.log(event.key);
    const isEnglishLetter = /^[a-zA-Z@.!]$/.test(event.key); 
    console.log(isEnglishLetter);
      const allowedKeys =[
          'Backspace', 
          'Delete' , 
          'ArrowLeft',
          'ArrowRight', 
          'End'
      ]
    if(!isEnglishLetter && !allowedKeys.includes(event.key))
    {
      event.preventDefault(); 
    }
    
    
  }


}
