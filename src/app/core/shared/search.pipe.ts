import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform(items: any[], searchQuery: string): any[] {
    // console.log("Items:",items);
    // console.log("searchQuery:",searchQuery);

    if (!items || !searchQuery) {
      return items;
    }

    // Perform the search
    // searchQuery = searchQuery.toLowerCase();
    // return items.filter(item => item.name.toLowerCase().includes(searchQuery));
    searchQuery = searchQuery.toLowerCase();
    // return items.filter(item => {
    //   if (item.Customer) {
    //     return item.Customer.id.toLowerCase().includes(searchQuery);
    //   }
    //   return false;
    // });

    //=========================================================================
    // return items.filter(item => {
    //   for (const property in item) {
    //     console.log(property)
    //     if (item.hasOwnProperty(property) && item[property] !== null && typeof item[property] !== 'object') {
    //       const propertyValue = item[property].toString().toLowerCase();
    //       if (propertyValue.includes(searchQuery)) {
    //         return true;
    //       }
    //     }
    //   }
    //   return false;
    // });

    //=============================================================================

    // return items.filter(item => this.itemContainsSearchQuery(item, searchQuery));
    return this.filterItems(items, searchQuery);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private filterItems(items: any[], searchQuery: string): any[] {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filteredItems: any[] = [];

    for (const item of items) {
      if (this.itemContainsSearchQuery(item, searchQuery)) {
        filteredItems.push(item);
      }
    }

    return filteredItems;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private itemContainsSearchQuery(item: any, searchQuery: string): boolean {
    for (const property in item) {
      // eslint-disable-next-line no-prototype-builtins
      if (item.hasOwnProperty(property)) {
        const propertyValue = item[property];

        if (propertyValue !== null && typeof propertyValue === 'object') {
          if (this.itemContainsSearchQuery(propertyValue, searchQuery)) {
            return true;
          }
        } else if (typeof propertyValue === 'string' && propertyValue.toLowerCase().includes(searchQuery)) {
          return true;
        }
      }
    }

    return false;
  }

}
