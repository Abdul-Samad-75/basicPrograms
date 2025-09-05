function frequency(arr) {
    let obj={}

    for (let i = 0; i < arr.length; i++){
        if (arr[i] in obj) {
            obj[arr[i]]++
        } else {
            obj[arr[i]]=1
        }
    }
    console.log(obj);
    
    
}

let arr = [1, 2, 2, 3, 3, 3]
frequency(arr)