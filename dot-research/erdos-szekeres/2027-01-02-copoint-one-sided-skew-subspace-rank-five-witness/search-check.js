const B={"P":[[0,0,0],[10,5,0],[12,10,0],[13,9,0],[30,60,0],[60,30,0]],"g":5,"support":[1,2,3,4,8,9,11,12,13,15,16],"cover":[[1,[12,15]],[2,[4,7,10,13]],[2,[0,6,9,14,16]],[1,[0,3,15]],[1,[0,3,8,17]],[1,[1,12,17]],[1,[1,5,8,17]],[2,[2,5,11,17]]]};

const A=(x,m)=>{if(!x)throw Error(m||'assert')};
function adjacency(C){let n=C.length,M=3*n,E=Array.from({length:M},()=>Array(M).fill(false));for(let u=0;u<M;u++)for(let v=u+1;v<M;v++){let i=u/3|0,j=v/3|0,r=u%3,s=v%3;E[u][v]=E[v][u]=i===j||(r!==C[i][j]&&s!==C[j][i]);}return E;}

function classes(P){return P.map((a,i)=>P.map((b,j)=>i===j?-1:b.map((x,k)=>x-a[k]).indexOf(Math.max(...b.map((x,k)=>x-a[k])))));}
function solve(B,order,cap=1e6){
 let C=classes(B.P),E=adjacency(C),n=B.P.length,g=B.g,colors=Array(3*n).fill(-1),calls=0,maxC=0,hit=false;
 function rootRec(t,nc){if(++calls>cap){hit=true;return false;}maxC=Math.max(maxC,nc);if(t===n)return true;let x=order[t],S=Array.from({length:3},(_,r)=>new Set());
 for(let j=0;j<t;j++){let y=order[j];for(let r=0;r<3;r++)for(let s=0;s<3;s++)if(E[3*x+r][3*y+s])S[r].add(colors[3*y+s]);}
 if(S.some(q=>q.size>g-1))return false;
 function inner(r,pal){if(r===3){for(let j=0;j<3;j++){let q=new Set(S[j]);for(let k=0;k<3;k++)if(k!==j)q.add(colors[3*x+k]);if(q.size>g-1)return false;}return rootRec(t+1,pal);}
 // score colors by overlap with other forbidden sets then prefer existing
 let L=Array.from({length:pal+1},(_,i)=>i).filter(c=>!S[r].has(c)&&!colors.slice(3*x,3*x+r).includes(c));
 L.sort((a,b)=>[0,1,2].reduce((s,k)=>s+(k!==r?(S[k].has(b)?1:0)-(S[k].has(a)?1:0):0),0)||a-b);
 for(let c of L){colors[3*x+r]=c;if(inner(r+1,c===pal?pal+1:pal))return true;colors[3*x+r]=-1;if(hit)return false;}return false;}
 return inner(0,Math.max(0,nc));}
 let ok=rootRec(0,0);return {ok,calls,maxC,hit,order,colors:ok?colors:null};}

let natural=[];for(let proj=0;proj<3;proj++)for(let sign of [1,-1]){let V=B.P.map(p=>[p[0],p[1],p[0]-p[1]][proj]),L=Array.from({length:B.P.length},(_,i)=>i).sort((a,b)=>sign*(V[a]-V[b]));let q=solve(B,L,1000000000);A(!q.ok&&!q.hit);natural.push(q);}
let R={orders:0,calls:0,ok:null,cap:0,maxCalls:0};function rec(S,L){if(R.ok)return;if(!L.length){let q=solve(B,S,1000000000);R.orders++;R.calls+=q.calls;R.maxCalls=Math.max(R.maxCalls,q.calls);if(q.hit)R.cap++;if(q.ok)R.ok=q;return;}for(let i=0;i<L.length;i++)rec(S.concat(L[i]),L.slice(0,i).concat(L.slice(i+1)));}rec([],Array.from({length:B.P.length},(_,i)=>i));
A(R.ok&&R.orders===304&&R.cap===0);console.log(JSON.stringify({natural,arbitrary:R},null,2));