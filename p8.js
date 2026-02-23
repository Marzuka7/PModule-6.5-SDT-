const findmx = (array) => {
    let maxx = array[0];

    for (let i=0; i<array.length; i++) {
        const element=array[i];

        if (element>maxx) 
            maxx=element;
    }
    return maxx;
}

const res= findmx(unq);
console.log("largest number:", res);

