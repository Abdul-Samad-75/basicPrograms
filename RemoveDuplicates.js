
//sorted array using two pointer
let arr = [1, 1, 2, 2, 3, 3]

function removeDuplicates(arr) {
    let i = 0
    for (let j = 1; j < arr.length; j++){
        if (arr[i] !== arr[j]) {
            i++
            arr[i] = arr[j]
        }
        
    }
    arr.length = i + 1
    return arr

    // return i + 1
    // return arr.slice(0, i + 1); // only unique part
}
// console.log(removeDuplicates(arr));

//unsorted and duplicates
let arr1 = [1, 1, 2, 2, 3, 3, 6, 7, 6, 8, 7, 2]

function remDup(arr) {
    let obj={}
    for (let i = 0; i < arr.length; i++){
        if (arr[i] in obj) {
            obj[arr[i]]++
        } else {
            obj[arr[i]]=1
        }
    }
    // console.log(obj);
    let uniqueArr=[]
    for (let key in obj) {
        uniqueArr.push(Number(key))
    }
    console.log(uniqueArr);
    
}

remDup(arr1)




