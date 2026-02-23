
var nums = [10, 5, 3, 19, 1, 14, 8, 20, 2, 11, 17, 6, 13, 9, 4, 18, 7, 16, 15, 12];

for (let i=0;i<nums.length;i++) {
  for (let j=0;j<nums.length-1;j++) {        
    if (nums[j] > nums[j + 1]) {
      let temp=nums[j];
        nums[j]=nums[j+1];
        nums[j+1]=temp;
    }
  }
}
console.log(nums);

