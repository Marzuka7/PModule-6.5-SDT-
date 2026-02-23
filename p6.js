
var fnds = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];

const check = (array) => {
    let big = array[0];

    for (let i=0; i<array.length; i++) {
        const element=array[i];

        if (element.length>big.length) 
            big=element;
    }
    return big;
}
