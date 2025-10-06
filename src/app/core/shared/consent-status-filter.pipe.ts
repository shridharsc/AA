import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'consentStatusFilter'
})
export class ConsentStatusFilterPipe implements PipeTransform {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform(items: any[], searchQuery: string): any[] {

    if (!items || !searchQuery) {
      return items;
    }

    searchQuery = searchQuery.toLowerCase();
    return items.filter(item => {
      if (item.consentStatus) {
        return item.consentStatus.toLowerCase().match(searchQuery);
      }
      return false;
    });
  }

}
