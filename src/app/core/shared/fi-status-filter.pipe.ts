import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fiStatusFilter'
})
export class FiStatusFilterPipe implements PipeTransform {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform(items: any[], searchQuery: string): any[] {

    if (!items || !searchQuery) {
      return items;
    }

    searchQuery = searchQuery.toLowerCase();
    return items.filter(item => {
      if (item.FIStatus) {
        return item.FIStatus.toLowerCase().match(searchQuery);
      }
      return false;
    });
  }

}
