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
let R={banks:0,delta0Banks:0,totalM3:0,entities:0,pairChecks:0,sharedPairs:0,arrows:0,nestedChecks:0,anchorCharts:0,anchorSides:0,anchorPairs:0,anchorNested:0,properEdges:0,pathChecks:0,pathPairs:0,physicalCodes:0,deltaChecks:0,summary:[]};
function check(P,knownK=null){let n=P.length;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)A(O(P[i],P[j],P[k])!==0n);
let H=hull(P),h=H.length,K=Kcalc(P),delta=K-h,CP=Cop(P);A(K>=h&&h>=3);if(knownK!==null)A(K===knownK);
const full=(1n<<BigInt(n))-1n,Hmask=H.reduce((s,i)=>s|b(i),0n),ids=CP.map((p,i)=>i).filter(i=>CP[i].length===3);
A(H.every(i=>CP[i].length===1)&&CP.filter(c=>c.length===1).length===h);
let E=[],cls=new Map;
for(let x of ids){let L=CP[x].map(s=>full^s^b(x)).map(mask=>{let hm=H.map(i=>has(mask,i)),start=hm.findIndex((v,j)=>v&&!hm[(j+h-1)%h]),size=hm.filter(Boolean).length;A(start>=0&&size>0&&size<h);for(let j=0;j<h;j++)A(hm[(start+j)%h]===(j<size));return {x,mask,hm:mask&Hmask,start,size};});L.sort((a,b)=>a.start-b.start);let I=[];for(let k=0;k<3;k++){let e=L[k];A((e.mask&L[(k+1)%3].mask)===0n);A((e.start+e.size)%h===L[(k+1)%3].start);e.prev=L[(k+2)%3].hm;e.next=L[(k+1)%3].hm;e.id=E.length;e.local=k;I.push(e.id);E.push(e);}A((L[0].mask|L[1].mask|L[2].mask)===(full^b(x)));cls.set(x,I);}
let adj=E.map(()=>[]),indeg=E.map(()=>0);
function classAt(x,y){let I=cls.get(x),l=I.filter(i=>has(E[i].mask,y));A(l.length===1);return E[l[0]].local}
for(let ii=0;ii<ids.length;ii++)for(let jj=ii+1;jj<ids.length;jj++){
let x=ids[ii],y=ids[jj],L=cls.get(x).map(i=>E[i]),M=cls.get(y).map(i=>E[i]);let shifts=[0,1,2].filter(s=>L.every((e,k)=>(e.hm&M[(k+s)%3].hm)!==0n));A(shifts.length<=1);R.pairChecks++;if(!shifts.length)continue;R.sharedPairs++;let s=shifts[0],anchors=L.map((e,k)=>H.find(z=>has(e.hm,z)&&has(M[(k+s)%3].hm,z)));A(inside(P[x],...anchors.map(i=>P[i]))&&inside(P[y],...anchors.map(i=>P[i])));
let a=classAt(x,y),c=(classAt(y,x)-s+3)%3;A(a!==c);let k=3-a-c,e=L[k],f=M[(k+s)%3];if(a!==(k+1)%3){[e,f]=[f,e];}A(classAt(e.x,f.x)===(e.local+1)%3&&classAt(f.x,e.x)===(f.local+2)%3);
A((e.prev&f.prev)===e.prev&&(e.next&f.next)===f.next);R.nestedChecks++;let d=(f.start-e.start+h)%h;A(d+f.size>=e.size);adj[e.id].push([f.id,d]);indeg[f.id]++;R.arrows++;
}
let q=E.map(()=>0),par=E.map(()=>-1),queue=E.map(e=>e.id).filter(i=>!indeg[i]),vis=0;
for(let k=0;k<queue.length;k++){let i=queue[k];vis++;for(let [j,d]of adj[i]){if(q[i]+1-d>q[j]){q[j]=q[i]+1-d;par[j]=i;}if(--indeg[j]===0)queue.push(j);}}
A(vis===E.length,'DAG');
for(let i=0;i<E.length;i++){let e=E[i];A(q[i]<=e.size-1+delta);R.deltaChecks++;let path=[];for(let j=i;j>=0;j=par[j])path.push(j);path.reverse();let D=0;for(let k=1;k<path.length;k++)D+=adj[path[k-1]].find(([j,d])=>j===path[k])[1];A(q[i]===path.length-1-D);A(D<h&&D+e.size<=h);
let xs=path.map(j=>E[j].x),U=path.reduce((s,j)=>s|E[j].hm,0n);A(new Set(xs).size===xs.length);A(path.length<=pc(U)+delta&&pc(U)<=D+e.size);
for(let a of path)for(let x of xs)if(E[a].x!==x){A(!has(E[a].mask,x));R.pathPairs++;}
R.pathChecks++;
}
for(let z=0;z<h;z++){let a=H[z],an=H[(z+1)%h],ap=H[(z+h-1)%h],t=P.map((p,i)=>i===a?0n:O(P[a],P[an],p)+O(P[a],p,P[ap])),U=P.map(p=>O(P[a],P[an],p));A(t.every((v,i)=>i===a||v>0n));let order=(x,y)=>sg(U[x]*t[y]-U[y]*t[x]);let chart=new Map;
for(let x of ids){let I=cls.get(x).map(i=>E[i]),hc=I.find(e=>has(e.mask,a)),other=I.filter(e=>e!==hc),left=other.find(e=>P.some((p,i)=>has(e.mask,i)&&order(i,x)<0)),right=other.find(e=>e!==left);A(left&&right);for(let i=0;i<n;i++)if(has(left.mask,i)||has(right.mask,i)){A(i!==a&&i!==x);A(has(left.mask,i)?order(i,x)<0:order(i,x)>0);R.anchorSides++;}chart.set(x,{hc,left,right});}
for(let x of ids)for(let y of ids)if(x!==y&&order(x,y)<0){let X=chart.get(x),Y=chart.get(y);if(has(X.hc.mask,y)||has(Y.hc.mask,x))continue;R.anchorPairs++;A((X.left.mask&Y.left.mask)===X.left.mask&&(Y.right.mask&X.right.mask)===Y.right.mask);R.anchorNested++;let b1=H.find(i=>has(X.left.mask,i)),c1=H.find(i=>has(Y.right.mask,i));A(b1!==undefined&&c1!==undefined&&inside(P[x],P[a],P[b1],P[c1])&&inside(P[y],P[a],P[b1],P[c1]));A(adj[X.hc.id].some(([j])=>j===Y.hc.id)||adj[Y.hc.id].some(([j])=>j===X.hc.id));}
R.anchorCharts++;}
if(delta===0){let colors=[];for(let e of E)colors.push({x:e.x,mask:full^b(e.x)^e.mask,color:H[(e.start+q[e.id])%h]});for(let x of H)colors.push({x,mask:full^b(x),color:x});for(let i=0;i<colors.length;i++)for(let j=i+1;j<colors.length;j++){let a=colors[i],b1=colors[j];if(has(a.mask,b1.x)&&has(b1.mask,a.x)){A(a.color!==b1.color);R.properEdges++;}}}

if(delta===0){let codes=new Set;for(let x of ids){let T=cls.get(x).map(i=>H[(E[i].start+q[i])%h]);A(new Set(T).size===3&&inside(P[x],...T.map(i=>P[i])));let k=T.sort((a,b)=>a-b).join(',');A(!codes.has(k),'code collision');codes.add(k);R.physicalCodes++;}A(ids.length<=h*(h-1)*(h-2)/6);R.delta0Banks++;}
R.banks++;R.totalM3+=ids.length;R.entities+=E.length;R.summary.push({n,h,K,m3:ids.length,arrows:adj.reduce((s,r)=>s+r.length,0),maxOverflow:Math.max(0,...E.map((e,i)=>q[i]-e.size+1))});
}
for(let K=3;K<=9;K++){let P=XES(K),m=Cop(P).map(r=>r.length);check(P.filter((p,i)=>m[i]<=3),K);}
let seed=5288337;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
for(let n=5;n<=19;n++)for(let rep=0;rep<11;rep++){let P;for(let a=0;;a++){A(a<10000);P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rng(100000))]);let good=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(O(P[i],P[j],P[k])===0n)good=false;if(good)break;}check(P);}
console.log(JSON.stringify(R,null,2));