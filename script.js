// for (let i = 1; i <= 4; i++) {
//   let row = "";
//   for (let j = 1; j <= 4; j++) {
//     if (i == j || i == 1 || i == 4 ) {
//       row += "5 ";
//     } else {
//       row += "  ";
//     }
//   }
//   console.log(row);
// }

// for( let i =1; i<=5; i++){
//       let ans = "";
//       for(let j =5 ; j<=5-i; j--){
//             ans += j;

//       }
//       let space = "";
//       for(let k = 0; k<i;k++){
//             space+=" "
//       }
//       console.log(space+ans)
// }

// for(let i=1; i<=5; i++){
//       let ans= "";
//       let sp = "";

//       for(let space = 1; space<=5-i; space++){
//             sp+=" "
//       }
//       for(let j=1; j<=i; j++){
//             ans+=" "+ i
//       }
//       console.log(sp+ans)

// }

// for(let i=1; i<=5; i++){
//       let ans = "";
//       let sp = ""
//       for(let space = 1; space<=5-i; space++){
//              sp+="  "
//        }
//       for(let j=1; j<=2*i-1; j++){
//             ans+="* "
//       }
//       console.log(sp + ans)

//  for(let i=1; i<=5; i++){
//       let ans= "";
//       let sp = "";

//       for(let space = 1; space<=5-i; space++){
//             sp+=" "
//       }
//       for(let j=1; j<=i; j++){
//             ans+=" *"
//       }
//       console.log(sp+ans)

// }
// for (let i = 1; i <= 5; i++) {
//         let ans = "";
//          for (let j = 1; j <= 5; j++) {
//              if (i == 1 || j == 1 || i == 5 || j == 5) {
//                   ans += "* ";
//               }
//                else {
//                      ans += "  ";
//                     }
//             }
//             console.log(ans);
// }


// for(let i=1; i<=5; i++){
//       let ans =""
//       for(let j=1; j<=9; j++){
//             if(i==5 || (i+j==6) || (j-i==4)){
//               ans+= "* "
//             }
//             else{
//                   ans +="  "
//             }

//       }
//       console.log(ans)
// }


//   method  of array

// let arr = [ 2,45,44,67,7]
// let arr2 = [3,5,6,3,2]
// let arr2 = arr.flat();
// let arr2 = arr.shift()
// let arr2 =arr.pop()
// let arr2 = arr.unshift(55)
// let arr2 = arr.push(55)
// let arr2 = arr.find((item) => item===90) //undefined
// let arr3 = arr.find((item) => item===45) //45
// let arr2 = arr.filter((item)=> item%2==0) // does not in nested array
// let arr2 = arr.map((item)=> item*2)// [4,90,88,134,14,NaN]
// let arr2 = arr.indexOf(45) //1
// let arr2 = arr.includes(47)//false
//  let arr3 = arr.concat(arr2) // concat method ek arra to dusre array ke sath join krti hai
//  let arr3 = arr.join("")//join method element ko add krti hia sare
// let arr3 = arr.reduce((result , el)=> result+el);//isme sare element add ho jate hai or nested wese hi likh kr aa jate hai
// let arr3 = arr.slice();//ek duplicta banti hai
// let arr3 = arr.forEach((arr,index)=>{  //isme arr ke element print honge or index bhi show hoga
//       console.log(index,arr)    
// })  
// arr.splice(3)//3 index se sare  element delte ho jayenge
// arr.splice(1,3)// isme 1 index se 3 element delete ho jayenge
// arr.splice(1,0,"toyota","xuv") // pehle index pr se kuch bhi delete nahi hoga or yeh add ho jayenge
// arr.reverse();//isme pure element reverse ho jayenge
// console.log(arr)
// console.log(arr2)
// console.log(arr3)
// console.log(arr)


// let nums = [1, 2, 3, 4, 5,6,7,8,9,10];
//  let numsf = nums.map((el)=>{
//       if(el%2==0)
//             return `${el} : even `
//       else{
//         return `${el} : odd `
//       }
// }
// )
// console.log(numsf)

// let namef =['abhi','vijanh ', 'ankit']
// let set = namef.map((upname) => upname.toUpperCase()
//  )
//  console.log(set)

// let prices = [100, 200, 300, 400];
// let gst_price = prices.map((gst)=>{
//       return gst + gst*0.18 }
// )
// console.log(gst_price)

// let arr5=[2,4,6,8,10,12,14,16,18,20]

// let sqr=arr5.map(item=>item*item)
// console.log(sqr)

// let products = [
//   { id: 1, name: "Laptop", price: 40000 },
//   { id: 2, name: "Phone", price: 20000 },
//   { id: 3, name: "Tablet", price: 15000 }
// ];

// let nikalna = products.map((nikalli)=>{
//        return nikalli.name
// }
// )
// console.log(nikalna)

// let fruits = ["apple", "banana", "mango"];

// let result = fruits.map(word => 
//   word.charAt(0).toUpperCase() + word.slice(1)
// );

// console.log(result);

// let num = [1,3,4,5]
// let num2 = num.join(",")
// console.log(num2)
// first letter capital in name
// const arr = ['apple', 'banana', 'cherry'];
// const result = arr.map(item => item.charAt(0).toUpperCase() + item.slice(1));
// console.log(result);

// let arr = ['apple', 'banana', 'cherry'];
// let  result = arr.map(item => item.slice(0,item.length-1) + item.charAt(item.length-1).toUpperCase() );
// let final = result.map((el)=> el.charAt(0).toUpperCase() + el.slice(1))
// console.log(final);

// let arr = [2,3,4,5]
// let arr2 = arr.reduce((result,el)=> result*el);
// console.log(arr2)
