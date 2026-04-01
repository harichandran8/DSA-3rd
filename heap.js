// // //max heap
class MaxHeap{
    constructor(){
        this.heap = []
    }
    getParentIndex(i){
        return Math.floor((i-1)/2);
    }
    getLeftChildIndex(i){
        return 2*i+1;
    }
    getRightChildIndex(i){
        return 2*i+2;
    }
    swap(i,j){
        [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
    }
    heapifyUp(index){
        while(index>0){
            let parentIndex = this.getParentIndex(index);
            if(this.heap[index]>this.heap[parentIndex]){
                this.swap(index,parentIndex);
                index = parentIndex;
            }else break;
        }
    }
    heapifyDown(index){
        while(true){
            let leftIndex = this.getLeftChildIndex(index);
            let rightIndex = this.getRightChildIndex(index);
            let largest = index;
            if(leftIndex<this.heap.length && this.heap[leftIndex]>this.heap[largest])largest = leftIndex;
            if(rightIndex<this.heap.length && this.heap[rightIndex]>this.heap[largest])largest = rightIndex;
            if(largest === index)break;
            this.swap(index,largest);
            index = largest;
        }
    }
    insert(value){
        this.heap.push(value);
        this.heapifyUp(this.heap.length-1);
    }
    remove(){
        if(this.heap.length === 0)return null;
        if(this.heap.length === 1)return this.heap.pop();
        this.swap(0,this.heap.length-1);
        let removed = this.heap.pop();
        this.heapifyDown(0);
        return removed;
    }
}

function heapSort(arr){
    let n = arr.length;

    //build max heap
    for(let i=Math.floor(n/2)-1;i>=0;i--){
        heapify(arr,n,i);
    }
    //extract elements to end
    for(let end = n-1;end>0;end--){
        [arr[0],arr[end]] = [arr[end],arr[0]];
        heapify(arr,end,0);
    }
return arr;
}

function heapify(arr,n,i){
    let largest = i;
    let left = 2*i+1;
    let right = 2*i+2;

    if(left<n && arr[left]>arr[largest])largest = left;
    if(right<n && arr[right]>arr[largest])largest = right;

    if(largest !== i){
        [arr[i],arr[largest]] = [arr[largest],arr[i]];
        heapify(arr,n,largest)
    }
}
console.log(heapSort([10,1,15,87,32]))