class Node{
    constructor(value){
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
class BinarySearchTree{
    constructor(){
        this.root = null;
    }
    isEmpty(){
        return this.root === null;
    }

    //insert

    insert (value){
        const newNode = new Node(value); 
        if(this.isEmpty()){
            this.root = newNode;
        }else{
            this.insertNode(this.root,newNode)
        }
    }
    insertNode(root,newNode){
        if(newNode.value < root.value){
            if(root.left === null){
                root.left = newNode;
            }else{
                this.insertNode(root.left,newNode)
            }
        }else{
            if(root.right === null){
                root.right = newNode;
            }else{
                this.insertNode(root.right,newNode)
            }
        }
    }

    //SEARCH

     search(root,value){
        if(!root){
            return false;
        }else{
            if(root.value === value){
                return true;
            }else if(value<root.value){
                return this.search(root.left,value);
            }else{
                return this.search(root.right,value)
            }
        }
     }

     //DFS
     //preorder
     preorder(root){
        if(root){
            console.log(root.value);
            this.preorder(root.left);
            this.preorder(root.right)
        }
     }
     //inorder
     inorder(root){
        if(root){
            this.inorder(root.left);
            console.log(root.value);
            this.inorder(root.right);
        }
     }
     //postorder
     postorder(root){
        if(root){
            this.postorder(root.left);
            this.postorder(root.right);
            console.log(root.value)
        }
     }

     //BST

     levelorder(){
        if(!this.root)return ;
        const queue = [];
        queue.push(this.root)
        while(queue.length){
            let curr = queue.shift();
            console.log(curr.value);
            if(curr.left){
                queue.push(curr.left)
            }
            if(curr.right){
                queue.push(curr.right)
            }
        }
     }

     //Maximum and Minimum node
     min(root){
        if(!root)return root.value;
        while(root.left!==null){
            root = root.left
        }
        return root.value
     }
     
     max(root){
        if(!root)return root.value;
        while(root.right!==null){
            root = root.right
        }
        return root.value
     }

     //DELETE

     delete(value){
        this.root = this.deleteNode(this.root,value);
     }
     deleteNode(root,value){
        if(root === null)return root;

        if(value<root.value){
            root.left = this.deleteNode(root.left,value);
        }
        else if(value>root.value){
            root.right = this.deleteNode(root.right,value);
        }
        else{
            //node found

            //case 1: No Children(leaf)
            if(!root.left && !root.right){
                return null;
            }
            
            //case 2: One child
            if(!root.left)return root.right;
            if(!root.right)return root.left;

            //case 3: Two children
            root.value = this.min(root.right);
            root.right = this.deleteNode(root.right,root.value)
        }
        return root;
     }
}
const bst = new BinarySearchTree();
// console.log(bst.isEmpty())


bst.insert(10)
bst.insert(5)
bst.insert(15)
bst.insert(20)

console.log(bst.search(bst.root,1))
console.log(bst.search(bst.root,10))
console.log(bst.search(bst.root,5))

bst.inorder(bst.root)
bst.preorder(bst.root)
bst.postorder(bst.root)

bst.levelorder()

console.log(bst.max(bst.root));
console.log(bst.min(bst.root))



//DEPTH FIRST SEARCH (DFS)
// The DFS algorithm starts at the root node and explores as far as possible along each branch before backtracking

//Visit the root node,visit all the nodes in the left subtree and visit all the nodes in the right subtree

//depending on the order in which we do this, there can be three types of DFS traversals
// 1.Preorder
// 2.Inorder
// 3.Postorder

//1. Preorder traversal
//-read the data of the node
//-visit the left subtree
//-visit the right subtree

// preorder(root){
//     if(root){
//         console.log(root.value);
//         this.preorder(root.left);
//         this.preordr(root.right)
//     }
// }

//2.Inorder traversal
//-visit the left subtree
//-read the data of the node
//-visist trhe right subtree

// inorder(root){
//     if(root){
//         this.inorder(root.left)
//         console.log(root.value);
//         this.inorder(root.right)
//     }
// }


//3.Postorder traversal
//-visit the left subtree
//-visit the right subtree
//-read the data of the node

// postorder(root){
//     if(root){
//         this.postorder(root.left);
//         this.postorder(root.right);
//         console.log(root.value)
//     }
// }




//BREADTH FIRST SEARCH(BFS)
//explore all nodes at the present depth prior to moving on to the nodes at the next depth level


//Steps to achieve BFS(approach)
//1.create a queue
//2.Enqueue the root node
//3.As long as a node exists in the queue 
    //-Dequeue the node from the front
    //-read the node's value
    //-Ennqueue the node's left child if exists
    //-Enqueue the nodes right child if it exists  

// levelorder(){
//     const queue = [];
//     queue.push(this.root);
//     while(queue.length){
//         let curr = queue.shift();
//         console.log(curr.value);
//         if(curr.left){
//             queue.push(curr.left)
//         }
//         if(curr.right){
//             queue.push(curr.right)
//         }
//     }
// }



//Find the Minimum node and Maximum Node

//Minimum node
// min (root){
//     if(!root.left)return root.value;
//     else return this.min(root.left)
// }

//Maximum node
// max (root){
//     if(!root.right)return root.value
//     else return this.max(root.right)
// }



//DELETE
//  delete(value){
//     this.root = this.deleteNode(this.root,value)
//  }
//  deleteNode(root,value){
//     if(root === null)return root;
//     if(value<root.value){
//         root.left = this.deleteNode(root.left,value)
//     }else if(value>root.value){
//         root.right = this.deleteNode(root.right,value)
//     }else{
//         if(!root.left && !root.right){
//             return null;
//         }
//         if(!root.left)return root.right;
//         else if(!root.right)return root.left;

//         root.value = this.min(root.right);
//         root.right = this.deleteNode(root.right,root.value);
//     }
//     return root;
//  }






//find height
height (root){
    if(root === null)return 0;
         let leftHeight = this.height(root.left);
    let rightHeight = this.height(root.right);
    return Math.max(leftHeight,rightHeight)+1;
}

//check if is BST
isBST (root,min = -Infinity,max =Infinity){
    if(root === null)return true;
    if(root.value<=min || root.value>=max)return false;
    return this.isBST(root.left,min,root.value) && this.isBST(root.right,root.value,max)
}

//count of leaf node
countLeafNodes(root){
    if(root === null)return 0;//no tree - 0 leaves
    if(root.left === null && root.right === null)return 1; //is a leaf node
    //count leafs from left + right subtree
    return this.countLeafNodes(root.left)+this.countLeafNodes(root.right)
}


//check if bst is balanced 
isBalanced(root){
    if(root === null)return true;
    let leftHeight = this.height(root.left);
    let rightHeight = this.height(root.right);
    
    if(Math.abs(leftHeight - rightHeight) > 1)return false

    return this.isBalanced(root.left) && this.isBalanced(root.right);
} 

//find the Kth smallest element from BST
kthSmallest(root,k){
    let res = [];
    function inorder(node){
        if(!node)return
        inorder(node.left);
        res.push(node.value);
        inorder(node.right)
    }
    inorder(root);
    return res[k-1];
}