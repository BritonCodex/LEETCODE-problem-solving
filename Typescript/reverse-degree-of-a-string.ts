function reverseDegree(s: string): number {
  //first the total to be zero
  let total: number = 0;
  //loop into the string
  for (let i: number = 0; i < s.length; i++) {
    //initiate the i to start from 1
    const index: number = i + 1;
    //recode the character code for the letter
    const charCode: number = s.charCodeAt(i);
    //its position
    const position: number = charCode - 97; //97 for lowercase
    //reverse degree
    const degree: number = 27 - position;
    //calculate the total
    total = total + degree * index;
  }
  return total;
}
