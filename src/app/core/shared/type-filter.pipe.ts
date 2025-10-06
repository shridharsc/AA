import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'typeFilter'
})
export class TypeFilterPipe implements PipeTransform {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform(items: any[], searchQuery: string): any[] {

    if (!items || !searchQuery) {
      return items;
    }

    searchQuery = searchQuery.toLowerCase();
    // return items.filter(item => item.name.toLowerCase().includes(searchQuery))
    // return this.filterItems(items, searchQuery);
    // return items.filter(item => {
    //   if (item.consentStatus) {
    //     return item.consentStatus.toLowerCase().includes(searchQuery);
    //   }
    //   return false;
    // });
    return items.filter(item => {
      if (Array.isArray(item.fiTypes)) {
        return item.fiTypes.some(type => {
          if (type.toLowerCase() == searchQuery) {
            return type.toLowerCase().match(searchQuery);
          }
          // return type.toLowerCase().match(searchQuery);
        });
      } else if (typeof item.fiTypes === 'string') {
        return item.fiTypes.toLowerCase().match(searchQuery);
      }

      return false;
    });
  }

}
