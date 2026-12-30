
function exactCoarse(P,width=500000000n,cap=200000){let C=exactInsertionInventory(P),cl=formulaClauses(C),X={root:{lo:[-23,-11,-49],hi:[51,70,25]},K:{F:[2,7,12,13],k:4}},todo=[''],leaves=[],live=[],nodes=0,checks=0,prior=0;X.balls=rootContains(C,X.root,X.K);
while(todo.length){let path=todo.pop(),B=exactBox(X.root,path),S=new Map,bad=-1;nodes++;assert(nodes<cap,'cap');function test(i){for(let l of cl[i].L){if(!S.has(l)){S.set(l,literalFalse(C,B,l));checks++;}if(!S.get(l))return false;}return true;}
if(test(prior))bad=prior;else for(let k=0;k<cl.length;k++)if(k!==prior&&test(k)){bad=k;break;}if(bad>=0){prior=bad;leaves.push({path,F:cl[bad].F,k:cl[bad].k});continue;}
if(B.L.every((v,j)=>B.H[j]-v<=width*B.d)){live.push(path);continue;}todo.push(path+'1',path+'0');}
assert(completePaths(leaves.map(l=>l.path).concat(live))===nodes,'complete');return {...X,P,nodes,checks,leaves,live};}
