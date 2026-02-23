var nums=[1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
var unq=[];

for (var j=0; j<nums.length; j++) {
    var element=nums[j];

    if (unq.indexOf(element)==-1) 
        unq.push(element);
}
console.log("unique numbers:", unq);

