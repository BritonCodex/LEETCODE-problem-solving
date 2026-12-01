function twoSum(nums: number[], target: number): number[] {
  //map the values to track the indices ie. (number, index)
  const map: Map<number, number> = new Map();
  //loop in the array
  for (let i: number = 0; i < nums.length; i++) {
    //take the current value in the loop
    const current: number = nums[i];
    //calculate the needed value ie needed=target-current
    const needed: number = target - current;
    //check if the needed value is in the loop using map.has and return its index using map.get
    if (map.has(needed)) {
      return [map.get(needed)!, i];
    }
    //otherwise store the values
    map.set(current, i);
  }
  //throw an error if there is no pair
  throw new Error("No pair found!");
}
