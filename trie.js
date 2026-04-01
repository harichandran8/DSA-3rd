class TrieNode{
    constructor(){
        this.children = {};
        this.isEndOfNode = false;
    }
}
class Trie{
    constructor(){
        this.root = new TrieNode();
        this.count=0;
    }
    insert(word){
        let node = this.root;
        for(let char of word){
            if(!node.children[char])node.children[char] = new TrieNode();
            node = node.children[char];
        }
         node.isEndOfNode = true;
        this.count++;
    }
    search(word){
        let node = this.root;
        for(let char of word){
            if(!node.children[char])return false;
            node = node.children[char]
        }
        return node.isEndOfNode
    }
    print(node = this.root,word=''){
        if(node.isEndOfNode)console.log(word);
        for(let char in node.children){
            this.print(node.children[char],word+char)
        }
    }

    startsWith(prefix){
        let node = this.root;
        for(let char of prefix){
            if(!node.children[char])return null;
            node = node.children[char];
        }
        return node;
    }
    getWords(prefix='',node,result){
        if(!node)return result
        if(node.isEndOfNode)result.push(prefix);

        for(let char in node.children){
            this.getWords(prefix+char,node.children[char],result);;
        }
        return result;
    }
    autoComplete(prefix){
        const node = this.startsWith(prefix);
        if(!node)return [];
       return this.getWords(prefix,node,[])
    }
}

let t = new Trie();
t.insert('vichu');
t.insert('vichan');
t.insert('vichii');
t.insert('vikas');

// console.log(t.search('vichu'));
// console.log(t.search('vika'));

// console.log(t.countOfWords());

// console.log('All words');
// t.print();
// let node = t.startsWith('vi')
// console.log(t.getWords('vi',node,[]))

console.log("Total words:", t.countAllWords());
