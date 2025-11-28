export class Product
 {
    getProducts() {
      throw new Error('Method not implemented.');
    }

    constructor(
        public id: number,
        public name: string,
        public title: string,
        public unitPrice: number,
        public description: string,
      public imageUrl: string,
      public active: boolean,
      public unitInStock: number,
     public dateCreated: Date,
     public lastUpdate: Date){}
}
