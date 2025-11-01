export interface Passenger {
  name: string;
  children?: { name: string; age: number }[];
}

const passenger1: Passenger = { name: 'Fernando' };

const passenger2: Passenger = {
    name: 'Melissa',
    children: [
        { name: 'Natalia', age: 9 },
        { name: 'Gabriel', age: 5 }
    ]
};

const returnChildrenNumber = (passenger: Passenger): number => {
    const howManyChildren = passenger.children?.length || 0;
    // const howManyChildren = passenger.children!.length || 0; Asegura que no es null ni undefined

    console.log(passenger.name, howManyChildren);

    return howManyChildren;
}

returnChildrenNumber(passenger1);
returnChildrenNumber(passenger2);