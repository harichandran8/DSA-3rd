class Graph{
    constructor(){
        this.adjList= {};
    }

    addVertex(vertex){
        if(!this.adjList[vertex]){
            this.adjList[vertex] = [];
        }
    }

    addEdge(v1,v2){
        this.adjList[v1].push(v2);
        this.adjList[v2].push(v1);
    }

    //BFS traversal
    bfs(start){
        let queue = [start];
        let visited = new Set([start]);

        while(queue.length>0){
            let node = queue.shift();
            console.log(node);

            for(let neighbour of this.adjList[node]){
                if(!visited.has(neighbour)){
                    visited.add(neighbour);
                    queue.push(neighbour);
                }
            }
        }
    }

    //DFS traversal
    dfs(start,visited = new Set()){
        console.log(start);
        visited.add(start);

        for(let neighbour of this.adjList[start]){
            if(!visited.has(neighbour)){
                this.dfs(neighbour,visited)
            }
        }
    }

     shortestDistance(start,end){
    let queue = [[start]];
    let visited = new Set([start]);
    while(queue.length){
        let path = queue.shift();
        let node = path[path.length-1];
        if(node === end)return path

        for(let neighbour of this.adjList[node]){
            if(!visited.has(neighbour)){
                visited.add(neighbour);
                queue.push([...path,neighbour])
            }
        }
    }
}

}



const graph = new Graph();
graph.addVertex('A');
graph.addVertex('B');
graph.addVertex('C');
graph.addVertex('D');
graph.addVertex('E'); // E is not used in cycle

graph.addEdge('A','B');
graph.addEdge('B','D');
graph.addEdge('D','C');
graph.addEdge('C','A');  // <-- This completes the cycle


// console.log(graph.shortestDistance('A','E'));

console.log(hasCycle(graph))


//bfs
// function bfs(graph,start){
//     let queue = [start];
//     let visited = new Set([start]);

//     while(queue.length>0){
//         let node = queue.shift();
//         console.log(node);

//         for(let neighbour of graph.adjList[node]){
//             if(!visited.has(neighbour)){
//                 visited.add(neighbour);
//                 queue.push(neighbour);
//             }
//         }
//     }
// }
// bfs(graph,'A');


//DFS
// function dfs(graph,start,visited = new Set()){
//          console.log(start);
//          visited.add(start);

//          for(let neighbour of graph.adjList[start]){
//             if(!visited.has(neighbour)){
//                 dfs(graph,neighbour,visited);
//             }
//          }
// }
// dfs(graph,'A')

// function dfs(graph,start,visited = new Set()){
//     console.log(start);
//     visited.add(start);

//     for(let neighbour of graph.adjList[start]){
//         if(!visited.has(neighbour)){
//             dfs(graph,neighbour,visited);
//         }
//     }
// }
// dfs(graph,'A');



//detect cycle in an undirected graph 
// function hasCycle(graph){
//     const visited = new Set();

//     function dfs(node,parent){
//         visited.add(node);

//         for(let neighbour of graph.adjList[node]){
//             if(!visited.has(neighbour)){
//                 if(dfs(neighbour,node))return true;
//             }
//             else if (neighbour !== parent){
//                 return true;
//             }
//         }
//         return false;
//     }
//     for(let node in graph.adjList){
//         if(!visited.has(node)){
//             if(dfs(node,null))return true;
//         }
//     }
//     return false;
// }



// function hasCycle(graph){
//     let visited = new Set();

//     function dfs(node,parent){
//         visited.add(node);

//         for(let neighbour of graph.adjList[node]){
//             if(!visited.has(neighbour)){
//                 if(dfs(neighbour,node))return true
//             }else if(neighbour !== parent)return true;
//         }
//         return false;
//     }
//     for(let node in graph.adjList){
//         if(!visited.has(node)){
//             if(dfs(node,null))return true;
//         }
//     }
//     return false;
// }

function hasCycle(graph){
    let visited = new Set();

    function dfs(node,parent){
        visited.add(node);

        for(let neighbour of graph.adjList[node]){
            if(visited.has(neighbour) && neighbour !== parent)return true;
            if(!visited.has(neighbour)){
                if(dfs(neighbour,node))return true;
            }
        }
        return false;
    }
    for(let node in graph.adjList){
        if(!visited.has(node)){
            if(dfs(node,null))return true;
        }
    }
    return false;
}






























