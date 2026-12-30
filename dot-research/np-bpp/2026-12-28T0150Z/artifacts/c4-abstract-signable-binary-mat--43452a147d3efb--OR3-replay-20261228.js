// Complete binary matroid base-table recognition and arbitrary signed halfedge parity gluing.
// Actual proper ordinary OR3 mixed-gauge K4 and larger triangle-split torus; only small parity optimization.
"use strict";
const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1;}return n;};
function isBase(R,a){if(!R.length)return false;const S=new Set(R),r=pop(R[0]);if(R.some(x=>pop(x)!==r)||S.size!==R.length)return false;
 for(const x of R)for(const y of R)for(let i=0;i<a;i++)if((x>>i&1)&&!(y>>i&1)){let ok=false;for(let j=0;j<a;j++)if((y>>j&1)&&!(x>>j&1)&&S.has(x^(1<<i)^(1<<j))){ok=true;break;}if(!ok)return false;}return true;
}
function xorSolve(n,E){let adj=Array.from({length:n},()=>[]),x=Array(n).fill(-1),c=Array(n).fill(-1),nC=0;for(let[u,v,s]of E){adj[u].push([v,s]);adj[v].push([u,s]);}
 for(let i=0;i<n;i++)if(x[i]<0){x[i]=0;c[i]=nC;let q=[i];for(let j=0;j<q.length;j++){let u=q[j];for(let[v,s]of adj[u]){const b=x[u]^s;if(x[v]<0){x[v]=b;c[v]=nC;q.push(v);}else if(x[v]!==b)return null;}}nC++;}
 return {x,c,nC};}
function recognize(R,a){if(!R.length)return null;let E=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let d=R[i]^R[j];if(pop(d)!==2)continue;let bits=[];for(let h=0;h<a;h++)if(d>>h&1)bits.push(h);let[u,v]=bits;E.push([u,v,1^(R[i]>>u&1)^(R[i]>>v&1)]);}
 let sol=xorSolve(a,E);if(!sol)return null;let g=sol.x.reduce((s,x,i)=>s+(x<<i),0),B=R.map(x=>x^g);if(!isBase(B,a))return null;return {g,B,components:sol.c,nC:sol.nC,E};}

function rankBits(cols){let b=[];for(let x of cols){for(let v of b)x=Math.min(x,x^v);if(x){b.push(x);b.sort((a,b)=>b-a);}}return b.length;}
function rankBig(cols){let b=[];for(let x of cols){for(let v of b)if((x^v)<x)x^=v;if(x){b.push(x);b.sort((a,b)=>a>b?-1:a<b?1:0);}}return b.length;}
function binaryRec(B,a){if(!isBase(B,a))return null;let b0=B[0],r=pop(b0),base=Array.from({length:a},(_,i)=>i).filter(i=>b0>>i&1),C=Array(a).fill(0),S=new Set(B);for(let j=0;j<r;j++)C[base[j]]=1<<j;
 for(let e=0;e<a;e++)if(!(b0>>e&1))for(let j=0;j<r;j++)if(S.has(b0^(1<<base[j])^(1<<e)))C[e]|=1<<j;
 const indep=x=>rankBits(C.filter((_,i)=>x>>i&1))===r;
 if(B.some(x=>!indep(x)))return null;let Q=[b0],seen=new Set(Q);for(let h=0;h<Q.length;h++){let x=Q[h];for(let i=0;i<a;i++)if(x>>i&1)for(let j=0;j<a;j++)if(!(x>>j&1)){let y=x^(1<<i)^(1<<j);if(seen.has(y)||!indep(y))continue;if(!S.has(y))return null;seen.add(y);Q.push(y);}}
 if(seen.size!==S.size)throw Error("missing represented base");return {r,C,visited:Q.length};}
const tiny=[];for(let a=0;a<=4;a++){let Q=1<<a,binary=new Set,mat=0,gotCount=0;for(let r=0;r<=a;r++)for(let enc=0;enc<(1<<(r*a));enc++){let C=Array.from({length:a},(_,i)=>(enc>>(r*i))&((1<<r)-1));if(rankBits(C)!==r)continue;let s=0;for(let x=0;x<Q;x++)if(pop(x)===r&&rankBits(C.filter((_,i)=>x>>i&1))===r)s|=1<<x;binary.add(s);}
 for(let r=0;r<=a;r++){let L=Array.from({length:Q},(_,x)=>x).filter(x=>pop(x)===r);for(let mask=1;mask<(1<<L.length);mask++){let B=L.filter((_,i)=>mask>>i&1);if(!isBase(B,a))continue;mat++;let s=B.reduce((s,x)=>s|(1<<x),0),got=Boolean(binaryRec(B,a));if(got!==binary.has(s))throw Error("binary recognition");gotCount+=got?1:0;}}
 tiny.push({a,matroids:mat,binary:gotCount,independentMatrices:binary.size});}
const Q=32,mod=37;function mul(a,b){let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&Q)a^=mod;}return s;}
function pow(a,n){let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1;}return r;}
function det(A){A=A.map(r=>r.slice());let d=1,n=A.length;for(let j=0;j<n;j++){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return 0;[A[p],A[j]]=[A[j],A[p]];d=mul(d,A[j][j]);const iv=pow(A[j][j],Q-2);for(let i=j+1;i<n;i++){let f=mul(A[i][j],iv);for(let h=j;h<n;h++)A[i][h]^=mul(f,A[j][h]);}}return d;}
function build(edges,n,selected,flip){let ports=Array.from({length:n},()=>[]);edges.forEach(([u,v],i)=>{ports[u].push(i+1);ports[v].push(i+1);});let rows=[],ranks=[];for(let v=0;v<n;v++){let scope=ports[v].sort((a,b)=>a-b);if(scope.length!==3||new Set(scope).size!==3)throw Error("cubic");let g=0;if(v===flip[0])g=1<<scope.indexOf(flip[1]);let pat=scope.reduce((s,e,j)=>s+(selected.has(e)?1<<j:0),0),r=pop(pat^g);if(r!==1&&r!==2)throw Error("local rank");ranks.push(r);for(let x=0;x<8;x++)if(pop(x^g)!==r)rows.push(scope.map((e,j)=>x>>j&1?-e:e));}
return rows;}
function parser(rows){let map=new Map,occ=new Map;for(let row of rows){if(new Set(row.map(Math.abs)).size!==3)throw Error("proper");let scope=row.map(Math.abs).sort((a,b)=>a-b),key=scope.join(),x=row.reduce((s,l)=>s+(l<0?1<<scope.indexOf(-l):0),0),G=map.get(key)||{scope,F:new Set};if(G.F.has(x))throw Error("dup");G.F.add(x);map.set(key,G);for(let l of row)occ.set(Math.abs(l),(occ.get(Math.abs(l))||0)+1);}
 if([...occ.values()].some(x=>x!==10))throw Error("degree10");let banks=[...map.values()],endpoints=new Map,ofs=0,cofs=0;
 for(let v=0;v<banks.length;v++){let G=banks[v];if(G.F.size!==5)throw Error("menu size");G.R=Array.from({length:8},(_,x)=>x).filter(x=>!G.F.has(x));G.rec=recognize(G.R,3);if(!G.rec||G.rec.nC!==1)throw Error("gauge");G.rep=binaryRec(G.rec.B,3);if(!G.rep)throw Error("rep");G.ofs=ofs;ofs+=G.rep.r;G.cofs=cofs;cofs+=G.rec.nC;for(let j=0;j<3;j++){let e=G.scope[j],L=endpoints.get(e)||[];L.push({v,j,c:G.cofs+G.rec.components[j],g:G.rec.g>>j&1,col:BigInt(G.rep.C[j])<<BigInt(G.ofs)});endpoints.set(e,L);}}
 let r=ofs,opp=0,options=[],eqs=[];for(let [e,L]of endpoints){if(L.length!==2)throw Error("alias");let tau=L[0].g^L[1].g;eqs.push([L[0].c,L[1].c,1^tau]);if(tau){let d=1n<<BigInt(r+opp++);options.push({e,kind:1,port:0,cols:[L[0].col,d]},{e,kind:1,port:1,cols:[L[1].col,d]});}else options.push({e,kind:0,port:null,cols:[L[0].col,L[1].col]});}
 if(xorSolve(cofs,eqs))throw Error("expected frustrated");let n=r+opp;if(n%2)throw Error("odd rank");if(rankBig(options.flatMap(o=>o.cols))!==n)throw Error("span");return {banks,endpoints,options,opp,r,n,k:n/2};}
function backfill(P,I,rows){if(I.length!==P.k||rankBig(I.flatMap(i=>P.options[i].cols))!==P.n)throw Error("not paired basis");let Z=new Map;for(let i of I){let o=P.options[i],x=Z.get(o.e)||[0,0];if(o.kind===0)x=[1,1];else x[o.port]=1;Z.set(o.e,x);}let out=new Map;
 for(let[e,L]of P.endpoints){let z=Z.get(e)||[0,0],a=z[0]^L[0].g,b=z[1]^L[1].g;if(a!==b)throw Error("alias");out.set(e,a);}
 if(rows.some(R=>!R.some(l=>Boolean(out.get(Math.abs(l)))===(l>0))))throw Error("rows");return out;}
function pf(P,avail,t){let n=P.n,A=Array.from({length:n},()=>Array(n).fill(0));for(let i of avail){let [u,v]=P.options[i].cols;for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(((u>>BigInt(a)&1n)*(v>>BigInt(b)&1n))!==((v>>BigInt(a)&1n)*(u>>BigInt(b)&1n)))A[a][b]^=t[i];}return pow(det(A),16);}
let seed=987654321>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&31;}
const K4=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],Y=new Set([1,3,4,6]),rows=build(K4,4,Y,[0,1]),P=parser(rows),all=Array.from({length:P.options.length},(_,i)=>i),t=all.map(rand);let direct=0,valid=0,solutions=0;
for(let mask=0;mask<(1<<all.length);mask++)if(pop(mask)===P.k){let I=all.filter(i=>mask>>i&1);if(rankBig(I.flatMap(i=>P.options[i].cols))===P.n){valid++;backfill(P,I,rows);direct^=I.reduce((s,i)=>mul(s,t[i]),1);}}
for(let x=0;x<64;x++)if(rows.every(R=>R.some(l=>Boolean(x>>(Math.abs(l)-1)&1)===(l>0))))solutions++;
let got=pf(P,all,t);if(got!==direct||!got||valid!==solutions)throw Error("Pf");let avail=all.slice(),tests=0;for(let i of all){if(!avail.includes(i))continue;let rem=avail.filter(j=>j!==i),success=false;for(let a=0;a<16;a++){let tt=all.map(rand);if(pf(P,rem,tt)){success=true;break;}}tests++;if(success)avail=rem;}let actual=backfill(P,avail,rows);
const out={tiny,K4:{vars:6,rows:rows.length,localRanks:P.banks.map(G=>G.rep.r),opposite:P.opp,equal:P.endpoints.size-P.opp,extendedRank:P.n,options:all.length,k:P.k,independentPairedBases:valid,solutions,pf:got,direct,exclusionTests:tests,chosen:avail,word:[...actual].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join("")}};
const m=4,base=[],cell=(x,y)=>(x+m)%m*m+(y+m)%m;for(let x=0;x<m;x++)for(let y=0;y<m;y++){let v=cell(x,y);base.push([2*v,2*cell(x+1,y)],[2*v+1,2*cell(x,y+1)+1],[2*v,2*v+1]);}
let n0=2*m*m,inc=Array.from({length:n0},()=>[]);base.forEach(([u,v],i)=>{inc[u].push(i);inc[v].push(i);});let large=[],sel=new Set;for(let v=0;v<n0;v++){if(inc[v].length!==3)throw Error("base cubic");for(let i=0;i<3;i++){large.push([3*v+i,3*v+(i+1)%3]);sel.add(large.length);}}
base.forEach(([u,v],i)=>large.push([3*u+inc[u].indexOf(i),3*v+inc[v].indexOf(i)]));let bigRows=build(large,3*n0,sel,[0,1]),BP=parser(bigRows),bi=[];
for(let[e,L]of BP.endpoints){let bits=L.map(z=>Number(sel.has(e))^z.g),opts=BP.options.map((o,i)=>[o,i]).filter(([o])=>o.e===e);if(bits[0]||bits[1]){let q=opts.find(([o])=>o.kind===0?bits[0]&&bits[1]:bits[o.port]);if(!q)throw Error("planted pairing");bi.push(q[1]);}}
backfill(BP,bi,bigRows);out.large={m,vertices:3*n0,edges:large.length,rows:bigRows.length,opposite:BP.opp,equal:BP.endpoints.size-BP.opp,extendedRank:BP.n,pairedSize:bi.length,verifiedKnownWitness:true,solverRun:false};
console.log(JSON.stringify(out,null,2));
