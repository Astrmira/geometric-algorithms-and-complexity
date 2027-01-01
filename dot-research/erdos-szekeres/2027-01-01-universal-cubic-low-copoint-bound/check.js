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
let R={banks:0,delta0Banks:0,totalM3:0,entities:0,pairChecks:0,sharedPairs:0,arrows:0,nestedChecks:0,demands:0,positiveDemands:0,packingChecks:0,capChecks:0,slotColorEdges:0,expandedCodes:0,totalCopies:0,maxCopiesRatio:0,pathChecks:0,pathPairs:0,physicalCodes:0,deltaChecks:0,summary:[]};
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

const intervals=[];
for(let l=0;l<h;l++)for(let len=1;len<=h-2;len++){
 let list=Array.from({length:len},(_,i)=>H[(l+i)%h]),mask=list.reduce((s,i)=>s|b(i),0n),allowed=E.map(e=>(e.hm&mask)===e.hm),dist=E.map((e,i)=>allowed[i]?1:0),pp=E.map(()=>-1);
 for(let i of queue)if(allowed[i])for(let [j,d] of adj[i])if(allowed[j]&&dist[i]+1>dist[j]){dist[j]=dist[i]+1;pp[j]=i;}
 let t=Math.max(0,...dist),d=Math.max(0,t-len);A(d<=delta);R.demands++;
 if(d>0){R.positiveDemands++;let path=[];for(let i=dist.indexOf(t);i>=0;i=pp[i])path.push(i);path.reverse();A(path.length===t);let as=H[(l+h-1)%h],bs=H[(l+len)%h],si=sg(O(P[as],P[bs],P[list[0]]));A(si!==0&&list.every(i=>sg(O(P[as],P[bs],P[i]))===si));let xs=path.map(i=>E[i].x);A(new Set(xs).size===xs.length);for(let i of xs)A(sg(O(P[as],P[bs],P[i]))===si);intervals.push({l,len,mask,d,path,xs,as,bs,si});}
}
let W=Array(h).fill(0),parent=Array(h).fill(null);
for(let r=1;r<h;r++){W[r]=W[r-1];parent[r]={p:r-1,I:null};for(let I of intervals)if(I.l>0&&I.l+I.len-1===r&&I.l+I.len<=h&&W[I.l-1]+I.d>W[r]){W[r]=W[I.l-1]+I.d;parent[r]={p:I.l-1,I};}}
let pack=[];for(let r=h-1;r>0;){let a=parent[r];A(a);if(a.I)pack.push(a.I);r=a.p;}pack.reverse();A(pack.reduce((s,I)=>s+I.d,0)===W[h-1]);
for(let parity=0;parity<2;parity++){let S=pack.filter((I,i)=>i%2===parity);let demand=S.reduce((s,I)=>s+I.d,0);A(demand<=delta);R.packingChecks++;
 for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)if(i!==j){let I=S[i],J=S[j];A((I.mask&J.mask)===0n&&!has(I.mask,J.as)&&!has(I.mask,J.bs));for(let x of J.xs){A(sg(O(P[I.as],P[I.bs],P[x]))===-I.si);R.capChecks++;}}
}
A(W[h-1]<=2*delta);
let extras=[delta,...W.slice(1).map((v,i)=>v-W[i])],slots=[],starts=[];
for(let i=0;i<h;i++){starts.push(slots.length);for(let j=0;j<=extras[i];j++)slots.push(H[i]);}
let d=slots.length;A(d<=h+3*delta);R.totalCopies+=d-h;if(delta)R.maxCopiesRatio=Math.max(R.maxCopiesRatio,(d-h)/delta);
for(let I of intervals)A(I.len+Array.from({length:I.len},(_,i)=>extras[(I.l+i)%h]).reduce((a,b)=>a+b,0)>=I.len+I.d);
let eq=E.map(()=>0),esize=E.map(e=>Array.from({length:e.size},(_,i)=>1+extras[(e.start+i)%h]).reduce((a,b)=>a+b,0));
for(let i of queue)for(let [j]of adj[i]){let D=(starts[E[j].start]-starts[E[i].start]+d)%d;eq[j]=Math.max(eq[j],eq[i]+1-D);}
let colors=[],codes=new Set;
for(let e of E){A(eq[e.id]<esize[e.id]);let c=(starts[e.start]+eq[e.id])%d;A(has(e.hm,slots[c]));colors.push({x:e.x,mask:full^b(e.x)^e.mask,color:c});}
for(let i=0;i<h;i++)colors.push({x:H[i],mask:full^b(H[i]),color:starts[i]});
for(let i=0;i<colors.length;i++)for(let j=i+1;j<colors.length;j++){let x=colors[i],y=colors[j];if(has(x.mask,y.x)&&has(y.mask,x.x)){A(x.color!==y.color);R.slotColorEdges++;}}
for(let x of ids){let cs=cls.get(x).map(i=>colors[i].color),T=cs.map(c=>slots[c]);A(new Set(T).size===3&&inside(P[x],...T.map(i=>P[i])));let k=cs.sort((a,b)=>a-b).join(',');A(!codes.has(k));codes.add(k);R.expandedCodes++;}
A(ids.length<=d*(d-1)*(d-2)/6);

if(delta===0){let codes=new Set;for(let x of ids){let T=cls.get(x).map(i=>H[(E[i].start+q[i])%h]);A(new Set(T).size===3&&inside(P[x],...T.map(i=>P[i])));let k=T.sort((a,b)=>a-b).join(',');A(!codes.has(k),'code collision');codes.add(k);R.physicalCodes++;}A(ids.length<=h*(h-1)*(h-2)/6);R.delta0Banks++;}
R.banks++;R.totalM3+=ids.length;R.entities+=E.length;R.summary.push({n,h,K,m3:ids.length,arrows:adj.reduce((s,r)=>s+r.length,0),maxOverflow:Math.max(0,...E.map((e,i)=>q[i]-e.size+1)),slots:d,extraCopies:extras});
}
for(let K=3;K<=9;K++){let P=XES(K),m=Cop(P).map(r=>r.length);check(P.filter((p,i)=>m[i]<=3),K);}
let seed=5288337;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
for(let n=5;n<=19;n++)for(let rep=0;rep<11;rep++){let P;for(let a=0;;a++){A(a<10000);P=Array.from({length:n},(_,i)=>[BigInt(i),BigInt(rng(100000))]);let good=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(O(P[i],P[j],P[k])===0n)good=false;if(good)break;}check(P);}

for(let n=5;n<=12;n++)for(let rep=0;rep<4;rep++){
 let P,Z;for(let z=0;;z++){A(z<100000);Z=Array.from({length:n},()=>[rng(31),rng(31),rng(31)]);if(!Z.every((p,i)=>Z.every((q,j)=>i===j||new Set(p.map((x,k)=>q[k]-x)).size===3)))continue;
 let M=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]].concat(Z.map(p=>p.map(s=>7n**BigInt(s)))),den=M.map(p=>p.reduce((a,b)=>a+b,0n)),D=den.reduce((a,b)=>a*b,1n);P=M.map((p,i)=>[p[0]*(D/den[i]),p[1]*(D/den[i])]).map(([x,y])=>[x*(D+1n)+y,y]).sort((a,b)=>sg(a[0]-b[0]));
 let good=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(!O(P[i],P[j],P[k]))good=false;if(good)break;
 }check(P); }

console.log(JSON.stringify(R,null,2));