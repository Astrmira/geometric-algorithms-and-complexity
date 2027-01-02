
"use strict";
const R={weakOrders:0,compressedWidthPatterns:0,shapeAssignments:0,validInventories:0,qualifyingExcluded:0,noQualifying:0,covered:0,sat:0,unknown:0,solverCalls:0,maxCalls:0,maxLabels:0,maxEdges:0,forcedRoot:0,elapsedPatterns:0};
function ck(x,msg="assert"){if(!x)throw Error(msg)}
const allPairs=[];for(let c=0;c<4;c++)for(let f=0;f<4;f++)if(c!==f){let leaves=[0,1,2,3].filter(x=>x!==c&&x!==f);allPairs.push({c,f,x:leaves[0],y:leaves[1]})}
function qual(mask,l,h,rows){for(let j of rows)for(let k of rows)if(j<k&&(mask>>j&1)&&!(mask>>k&1)&&(k>j+1||l[j]>l[k]&&h[k]<h[j]))return true;return false}
function W(a,p){return [p,...a.slice(0,-1).map(x=>x+1)]}
function A(a,p,j){return W(a,p).slice(0,j).concat(a.slice(j))}
function V(a,p){return a.every((x,i)=>x>=0&&x<=p&&(!i||a[i-1]>=x))}
function le(a,b){return a.every((x,i)=>x<=b[i])}
function solvePattern(l,h){R.compressedWidthPatterns++;
let valid=Array(16).fill(false),shapes=Array(16);let top=h[0]+2,p=top+1,q=7;
for(let m=0;m<16;m++){let D=[top,...l.map((x,i)=>m>>i&1?h[i]:x),0,0];if(V(D,p-1)){valid[m]=true;shapes[m]=D}}
let cases=[];
for(let {c,f,x,y}of allPairs)for(let m=0;m<16;m++){R.shapeAssignments++;let E=m^(1<<c),F=E^(1<<f),G=m^(1<<x),H=m^(1<<y),C=[m,G,H,E,F];if(!C.every(z=>valid[z]))continue;R.validInventories++;if(qual(m,l,h,[x,y,c])||qual(E,l,h,[c,f])){R.qualifyingExcluded++;continue}R.noQualifying++;cases.push({c,f,x,y,m,C})}
if(!cases.length)return;
let labels=[],idx=new Map(),aIDs=Array(16);for(let m=0;m<16;m++)if(valid[m]){let Z=[];for(let j=1;j<=6;j++){let v=A(shapes[m],p,j),k=v.join(),i=idx.get(k);if(i===undefined){i=labels.length;idx.set(k,i);labels.push(v)}Z[j]=i}aIDs[m]=Z}
let n=labels.length,ei=[],ej=[],base=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&le(labels[j],labels[i])){let mask=0;for(let c=0;c<q;c++)for(let u=labels[j][c]+1;u<=labels[i][c];u++)mask|=1<<u;ei.push(i);ej.push(j);base.push(mask)}
R.maxLabels=Math.max(R.maxLabels,n);R.maxEdges=Math.max(R.maxEdges,base.length);const specs=Array(16);
for(let m=0;m<16;m++)if(valid[m]){let D=shapes[m],W0=W(D,p),start=aIDs[m][6],end=aIDs[m][1],L=[],M=[],allowed=labels.map(x=>le(x,labels[start])&&le(labels[end],x));for(let j=6;j>=2;j--){let mask=0;for(let u=D[j-1]+1;u<=W0[j-1];u++)mask|=1<<u;M.push(mask);let K=[];for(let k=0;k<base.length;k++)if(allowed[ei[k]]&&allowed[ej[k]]&&(base[k]&mask))K.push(k);L.push(K)}
let fore=[new Uint8Array(n)],back=Array.from({length:6},()=>new Uint8Array(n));fore[0][start]=1;back[5][end]=1;for(let t=0;t<5;t++){let z=new Uint8Array(n);for(let k of L[t])if(fore[t][ei[k]])z[ej[k]]=1;fore.push(z)}for(let t=4;t>=0;t--)for(let k of L[t])if(back[t+1][ej[k]])back[t][ei[k]]=1;
for(let t=0;t<5;t++)L[t]=L[t].filter(k=>fore[t][ei[k]]&&back[t+1][ej[k]]);
specs[m]={start,end,M,L}}
const dom=Int32Array.from(base),blocked=new Uint8Array(n),prev=new Int16Array(n),next=new Int16Array(n),pred=new Int32Array(n*5),cost0=99;
let limit=12000,calls,unknown;
function bestClause(C){let best=null,bestLen=99;for(let m of C){let spec=specs[m];prev.fill(cost0);prev[spec.end]=0;for(let t=4;t>=0;t--){next.fill(cost0);let K=spec.L[t],slot=spec.M[t];for(let ii=K.length-1;ii>=0;ii--){let k=K[ii],i=ei[k],j=ej[k],x=prev[j],d=dom[k];if(x===cost0||blocked[i]||!(d&slot))continue;let cost=x+((d&~slot)?1:0);if(cost<next[i]){next[i]=cost;pred[t*n+i]=k}}prev.set(next)}let v=prev[spec.start];if(v===0)return [];if(v<bestLen){let z=spec.start,cl=[];for(let t=0;t<5;t++){let k=pred[t*n+z],slot=spec.M[t];if(dom[k]&~slot)cl.push([k,slot]);z=ej[k]}ck(z===spec.end&&cl.length===v);best=cl;bestLen=v}}return best}
function dfs(C){if(++calls>limit){unknown=true;return false}let cl=bestClause(C);if(cl===null)return true;if(cl.length===0)return false;for(let [k,slot]of cl){let old=dom[k];dom[k]&=~slot;let yes=dfs(C);dom[k]=old;if(yes)return true;if(unknown)return false}return false}
for(let P of cases){let {C,c,f,x,y,m}=P,E=C[3];blocked.fill(0);for(let [v,j]of [[m,x],[m,y],[m,c],[E,f]])blocked[aIDs[v][j+2]]=1;ck(blocked.reduce((a,b)=>a+b,0)===4);calls=0;unknown=false;let sat=dfs(C);R.solverCalls+=calls;R.maxCalls=Math.max(R.maxCalls,calls);if(calls===1&&!sat&&!unknown)R.forcedRoot++;if(sat||unknown){if(sat)R.sat++;else R.unknown++;throw Error(JSON.stringify({l,h,P,sat,unknown,calls,R}))}R.covered++}
}
function emit(groups){R.weakOrders++;let m=groups.length;for(let mask=0;mask<1<<(m-1);mask++){let n=2,l=[],h=[];for(let i=m-1;i>=0;i--){for(let [s,j]of groups[i])(s?h:l)[j]=n;if(i)n+=1+(mask>>(i-1)&1)}solvePattern(l,h)}}
function rec(a,b,G){if(a===4&&b===4){let pos={};for(let i=0;i<G.length;i++)for(let [s,j]of G[i])pos[s+"_"+j]=i;for(let i=0;i<4;i++)if(pos["1_"+i]>=pos["0_"+i])return;emit(G);return}for(let x=0;x<=4-a;x++)for(let y=0;y<=4-b;y++)if(x||y){let z=[];for(let i=0;i<x;i++)z.push([1,a+i]);for(let i=0;i<y;i++)z.push([0,b+i]);rec(a+x,b+y,G.concat([z]))}}
rec(0,0,[]);R.elapsedPatterns=R.compressedWidthPatterns;console.log(JSON.stringify(R,null,2));
