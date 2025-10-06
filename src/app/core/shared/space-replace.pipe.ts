import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'spaceReplace'
})
export class SpaceReplacePipe implements PipeTransform {

  transform(value: string): unknown {
    if (value) {
      // Use the JavaScript replace() method to replace underscores with spaces
      return value.replace(/_/g, ' ');
    }
    return value;
  }

}
