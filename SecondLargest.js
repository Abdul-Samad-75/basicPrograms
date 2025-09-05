function secondLargest(arr) {
    let largest = -Infinity
    let secondLargest = -Infinity
    
    for (let i = 0; i < arr.length; i++) { 
        if (arr[i] > largest) {
            largest=arr[i]
        }
    }

    for (let i = 0; i < arr.length; i++){
        if (arr[i] > secondLargest && arr[i] !== largest) {
            secondLargest=arr[i]
        }
    }

    console.log(secondLargest);
    
}

let arr = [10, 5, 8, 20, 20]
secondLargest(arr)