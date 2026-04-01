// Create a dom tree from the data and find the dom element occurrence
class Node{
    constructor(tag){
        this.tag = tag;
        this.children = [];
    }
}

//manually build DOM
const div = new Node('div');
const p1 = new Node('p');
const span = new Node('span');
const p2 = new Node('p');
const section = new Node('section');
const p3 = new Node('p');

//connecting
div.children.push(p1,p2,section);
p1.children.push(span);
section.children.push(p3);

// count occurence
function countTag(node,target){
    if(!node)return 0;

    let count = node.tag === target?1:0;

    for(let child of node.children){
        count+=countTag(child,target);
    }
    return count;
}

console.log(countTag(div,'p'))

function printDom(node, level = 0) {
  // print spaces based on depth + tag name
  console.log("  ".repeat(level) + node.tag);

  // print all children recursively
  for (let child of node.children) {
    printDom(child, level + 1);
  }
} 
printDom(div)