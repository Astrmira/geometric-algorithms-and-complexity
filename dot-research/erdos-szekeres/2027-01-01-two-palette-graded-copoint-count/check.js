'use strict';
const A=(b,m)=>{if(!b)throw Error(m||'assert')};
const O=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),sg=x=>x>0n?1:x<0n?-1:0;
function join(P,Q){if(!P.length)return Q;if(!Q.length)return P;let span=(P.at(-1)[1]>Q.at(-1)[1]?P.at(-1)[1]:Q.at(-1)[1])+1n,rise=BigInt(P.length+Q.length+1)*span;return P.concat(Q.map(([x,y])=>[x+BigInt(P.length),y+rise]));}
let memo=new Map;function block(a,b){let k=a+','+b;if(memo.has(k))return memo.get(k);let P=(!a||!b)?[[0n,0n]]:join(block(a-1,b),block(a,b-1));memo.set(k,P);return P;}
function XES(K){let P=[];for(let i=0;i<K;i++)P=join(P,block(i,K-1-i));return P;}
function hull(P){let n=P.length,L=Array.from({length:n},(_,i)=>i).sort((i,j)=>sg(P[i][0]-P[j][0])||sg(P[i][1]-P[j][1]));function chain(I){let S=[];for(let i of I){while(S.length>=2&&O(P[S.at(-2)],P[S.at(-1)],P[i])<=0n)S.pop();S.push(i);}return S.slice(0,-1);}return chain(L).concat(chain(L.reverse()));}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=P[i],b=P[j];A(b[0]>a[0]);E.push([i,j,b[0]-a[0],b[1]-a[1]]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let [i,j]of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}
const b=i=>1n<<BigInt(i),has=(s,i)=>Boolean(s&b(i));
function pc(s){let k=0;while(s){s&=s-1n;k++;}return k;}
function Cop(P){return P.map((p,i)=>{let S=new Set;for(let j=0;j<P.length;j++)if(j!==i){let L=0n,R=0n;for(let k=0;k<P.length;k++)if(k!==i){let v=O(p,P[j],P[k]);if(v>=0n)L|=b(k);if(v<=0n)R|=b(k);}S.add(L);S.add(R);}let T=[...S];return T.filter(s=>!T.some(t=>t!==s&&(s&t)===s));});}
function inside(p,a,b,c){let d=sg(O(a,b,c));return d!==0&&sg(O(p,b,c))===d&&sg(O(a,p,c))===d&&sg(O(a,b,p))===d;}


let R={banks:0,points:0,copoints:0,edgeChecks:0,transitivityChecks:0,chainChecks:0,orderChecks:0,majorityChecks:0,degreeCodes:0,paletteChecks:0,summary:[]};
function check(P){let n=P.length,H=hull(P),h=H.length,K=Kcalc(P),CP=Cop(P);let p=H[0],an=H[1],ap=H.at(-1),t=P.map((q,i)=>i===p?0n:O(P[p],P[an],q)+O(P[p],q,P[ap])),u=P.map(q=>O(P[p],P[an],q));A(t.every((x,i)=>i===p||x>0n));
let C=[],order=Array.from({length:n},(_,i)=>i).filter(i=>i!==p).sort((i,j)=>sg(u[i]*t[j]-u[j]*t[i]));A(order.every((x,i)=>!i||u[x]*t[order[i-1]]!==u[order[i-1]]*t[x]));
let full=(1n<<BigInt(n))-1n;
for(let [g,z] of [[0,0],[1,1]])for(let x of order)for(let cp of CP[x])if(Number(has(cp,p))===z)C.push({x,cp,g});
let ncp=C.length,out=C.map(()=>0n),rk=C.map(()=>1),parent=C.map(()=>-1);
for(let i=0;i<ncp;i++)for(let j=i+1;j<ncp;j++){let e=C[i],f=C[j];if(e.g!==f.g)continue;if(has(e.cp,f.x)&&has(f.cp,e.x)){A(e.x!==f.x&&u[e.x]*t[f.x]<u[f.x]*t[e.x]);out[i]|=b(j);if(rk[i]+1>rk[j]){rk[j]=rk[i]+1;parent[j]=i;}}}
for(let i=0;i<ncp;i++)for(let j=i+1;j<ncp;j++)if(has(out[i],j)){A((out[i]&out[j])===out[j]);R.transitivityChecks++;}
for(let i=0;i<ncp;i++){let e=C[i];A(rk[i]<=K-e.g);let path=[];for(let j=i;j>=0;j=parent[j])path.push(j);A(path.length===rk[i]);for(let j=0;j<path.length;j++)for(let k=j+1;k<path.length;k++){let a=C[path[j]],d=C[path[k]];A(has(a.cp,d.x)&&has(d.cp,a.x));R.chainChecks++;}}
let d0=Math.max(1,...C.map((e,i)=>e.g===0?rk[i]:0)),d1=Math.max(0,...C.map((e,i)=>e.g===1?rk[i]:0));A(d0<=K&&d1<=K-1);
let fullC=C.map((e,i)=>({...e,c:rk[i]-1+(e.g?d0:0)}));fullC.push({x:p,cp:full^b(p),g:0,c:0});
for(let i=0;i<fullC.length;i++)for(let j=i+1;j<fullC.length;j++){let e=fullC[i],f=fullC[j];if(has(e.cp,f.x)&&has(f.cp,e.x)){A(e.c!==f.c);R.edgeChecks++;}}
function half(x,y){return y>0n||y===0n&&x>=0n?0:1;}
function cycle(x){let E=[],mask=0n;for(let y=0;y<n;y++)if(y!==x){let a=P[y][0]-P[x][0],b1=P[y][1]-P[x][1];A(a!==0n);if(a>0n)mask|=b(y);E.push([b1,-a,1,y],[-b1,a,0,y]);}E.sort((a,b)=>half(a[0],a[1])-half(b[0],b[1])||-sg(a[0]*b[1]-a[1]*b[0]));let L=[];for(let i=0;i<E.length;i++){let e=E[i];if(e[2])mask|=b(e[3]);else mask&=~b(e[3]);if(e[2]&&!E[(i+1)%E.length][2])L.push(mask);}A(L.length===CP[x].length&&L.every(v=>CP[x].includes(v)));return L;}
function witness(a){let m=a.length,h=(m+1)>>1;for(let i=0;i<m;i++){let W=Array.from({length:h},(_,j)=>a[(i+j)%m]),seen=new Set,j=0;while(j<h&&!seen.has(W[j]))seen.add(W[j++]);if(j<h){let p=(i+j)%m,lo=(p-h+m)%m,hi=(p-1+m)%m;return witness(a.filter((v,k)=>k!==lo&&k!==hi));}}
 let S=[...new Set(a)];if(S.length%2===0)S.pop();return S;}
let codes=new Set,degree=[];
for(let x=0;x<n;x++){let L=cycle(x),Acol=L.map(cp=>{let e=fullC.find(e=>e.x===x&&e.cp===cp);A(e);return e.c;});let m=L.length,s=(m-1)>>1;A(m%2===1);if(x!==p){A(L.filter(cp=>!has(cp,p)).length===s);A(L.filter(cp=>has(cp,p)).length===s+1);R.paletteChecks++;}
let W=witness(Acol),h1=s+1;A(W.length%2===1&&W.length<=m);for(let i=0;i<m;i++){let B=new Set(Array.from({length:h1},(_,j)=>Acol[(i+j)%m]));A(W.filter(c=>B.has(c)).length*2>W.length);R.majorityChecks++;}
if(x!==p)A(W.filter(c=>c<d0).length<=s&&W.filter(c=>c>=d0).length<=s+1);
let k=W.sort((a,b)=>a-b).join(',');A(!codes.has(k));codes.add(k);degree.push([m,W.length]);R.degreeCodes++;R.orderChecks+=m;
}
R.banks++;R.points+=n;R.copoints+=fullC.length;R.summary.push({n,h,K,d0,d1,maxm:Math.max(...degree.map(x=>x[0]))});}
for(let K=3;K<=8;K++)check(XES(K));
let seed=329135;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
for(let n=5;n<=19;n++)for(let rep=0;rep<15;rep++){let P;for(let j=0;;j++){P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rng(100000))]);let ok=true;for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)for(let l=k+1;l<n;l++)if(!O(P[i],P[k],P[l]))ok=false;if(ok)break;}check(P);}
console.log(JSON.stringify(R,null,2));