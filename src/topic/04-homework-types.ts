interface SuperHero {
  name: string;
  age: number;
  address: Address;
  showAddress: () => string;
};

interface Address {
  street: string;
  city: string;
  country: string;
};

const superHeroe: SuperHero = {
  name: "Spiderman",
  age: 30,
  address: { street: "Main St", city: "New York", country: "USA" },
  showAddress() {
    return `${this.address.street}, ${this.address.city}, ${this.address.country}`;
  }
};

const address = superHeroe.showAddress();
console.log({ address });

export { };