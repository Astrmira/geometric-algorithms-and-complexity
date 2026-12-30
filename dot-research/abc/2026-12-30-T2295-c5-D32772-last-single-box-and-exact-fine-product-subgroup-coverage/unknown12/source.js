
function closeUnknown(F,cap=20000){let C=exactInsertionInventory(F.P),cl=formulaClauses(C),base=F.live[12],pidx=3,L=20000000n,local=cubeDirection(localCubeFormula(C,cl,pidx,L));assert(local.excluded,'local');let todo=[''],leaves=[],live=[],nodes=0,direct=0,lp=0,qp=0,localCt=0,signs=0,unknown=0,actual=0,prior=0;
while(todo.length&&nodes<cap){let q=todo.pop(),path=base+q,B=exactBox(F.root,path);nodes++;
if(cubeContains(C,B,pidx,L)){leaves.push({path:q,type:'local'});localCt++;continue;}
let M=new Map,bad=-1;function test(i){for(let l of cl[i].L){if(!M.has(l)){M.set(l,literalFalse(C,B,l));signs++;}if(!M.get(l))return false;}return true;}if(test(prior))bad=prior;else for(let i=0;i<cl.length;i++)if(i!==prior&&test(i)){bad=i;break;}if(bad>=0){prior=bad;leaves.push({path:q,type:'direct',F:cl[bad].F,k:cl[bad].k});direct++;continue;}
let R=relaxCNF(C,cl,B,200);if(R.r===false){leaves.push({path:q,type:'LP',stats:R.stats});lp++;continue;}let A=physicalCNF(C,cl,B,1000);if(!A.unknown&&!A.physical){leaves.push({path:q,type:'QP',stats:A.stats});qp++;continue;}
if(!A.unknown&&A.physical){live.push({path:q,type:'actual',witness:A.witness,physical:A.physical});actual++;continue;}
if(q.length>=20){live.push({path:q,type:'unknown'});unknown++;continue;}todo.push(q+'1',q+'0');if(nodes%500===0)notify([nodes,direct,lp,qp,localCt,actual,unknown,todo.length]);}
let pending=todo.slice();if(!pending.length)assert(completePaths(leaves.map(l=>l.path).concat(live.map(l=>l.path)))===nodes,'tree');return {base,pidx,L:String(L),local,nodes,direct,lp,qp,localCt,actual,unknown,signs,pending,leaves,live};}
