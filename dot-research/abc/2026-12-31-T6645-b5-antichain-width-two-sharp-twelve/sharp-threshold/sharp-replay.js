'use strict';const assert=require('assert/strict'),crypto=require('crypto');
function faces(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let k=u+','+v;assert(!seen.has(k));seen.add(k);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}return F;}
function verify(R){let seen=new Set,c=0,iso=0;for(let a=0;a<R.length;a++)if(!seen.has(a)){c++;seen.add(a);if(!R[a].length)iso++;let Q=[a];for(let i=0;i<Q.length;i++)for(let b of R[Q[i]]){assert(R[b].includes(Q[i]));if(!seen.has(b)){seen.add(b);Q.push(b);}}}let E=R.reduce((s,L)=>s+L.length,0)/2;assert.equal(R.length-E+faces(R).length+iso,2*c);return 2*E;}
function K4(R,P){let K=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];for(let i=0;i<4;i++){assert.equal(R[P[i]].length,0);R[P[i]]=K[i].map(j=>P[j]);}}
function subdiv(R,a,b,x){let i=R[a].indexOf(b),j=R[b].indexOf(a);assert(i>=0&&j>=0);assert.equal(R[x].length,0);R[a][i]=x;R[b][j]=x;R[x]=[a,b];}
function corner(R,F,a,b){let i=F.indexOf(a);assert(i>=0);let p=F[(i+F.length-1)%F.length],q=F[(i+1)%F.length],j=R[a].indexOf(p);assert(j>=0);assert.equal(R[a][(j+R[a].length-1)%R[a].length],q);R[a].splice(j,0,b);}
function star(R,F,X,v){assert.equal(R[v].length,0);let L=F.filter(a=>X.includes(a));assert.equal(L.length,X.length);R[v]=L.slice();for(let a of L)corner(R,F,a,v);}
function face(R,X){let L=faces(R).filter(F=>X.every(a=>F.includes(a)));assert(L.length);return L[0];}
function bridge(R,a,b,F,G){corner(R,F,a,b);corner(R,G,b,a);}
let n=24,R=Array.from({length:n},()=>[]),P=[0,2,4,6],p=[1,3,5,7],groups=[];
// coordinate pairs centers0..3. group one leaf coords4,5(shared),6,7(private); group two 8,9,10,11.
K4(R,P);
for(let g=0;g<2;g++){let a=p[2*g],b=p[2*g+1],x=2*(4+4*g)+1,y=x+2,u=x+4,v=x+6,X=x^1,Y=y^1,U=u^1,V=v^1;K4(R,[a,X,Y,U]);subdiv(R,a,X,x);subdiv(R,a,Y,y);subdiv(R,a,U,u);
let F=face(R,[a,X,Y,x,y]);star(R,F,[X,Y],V);let H=face(R,[a,x,y,V]);star(R,H,[x,y,V],b);subdiv(R,b,V,v);let out=face(R,[a,x,b,y]);assert.equal(new Set(out).size,4);groups.push({a,b,x,y,u,v,out});
verify(R);}
for(let g=0;g<2;g++){let a=P[2*g],b=P[2*g+1],G=groups[g],third=g===0?P[2]:P[0],F=face(R,[a,b,third]);bridge(R,a,G.a,F,G.out);verify(R);let H=face(R,[b,G.b]);corner(R,H,b,G.b);corner(R,H,G.b,b);verify(R);}
let old=[];for(let g of groups){for(let [a,L]of [[g.a,[g.x,g.y,g.u]],[g.b,[g.x,g.y,g.v]]])for(let b of L){let u=R.length;R.push([]);subdiv(R,a,b,u);old.push(u);}}
let darts=verify(R),W=old.map(u=>R[u]),C=[];for(let a=0;a<n;a++){assert(R[a].includes(a^1));for(let b of R[a])if(a<b&&b<n&&b!==(a^1)){assert(!(a&1)&&!(b&1));C.push([a,b]);}}
assert.equal(C.length,16);let rows=Array.from({length:1<<12},(_,i)=>i).filter(r=>C.every(([a,b])=>!(r>>(a>>1)&1)||!(r>>(b>>1)&1))),V=W.map(L=>rows.filter(r=>L.every(a=>(r>>(a>>1)&1)===(a&1))));assert.equal(rows.length,180);assert.equal(V.length,12);for(let i=0;i<V.length;i++){assert(V[i].length);for(let j=i+1;j<V.length;j++)assert(!V[i].some(r=>V[j].includes(r)));}
let result={t:12,m:12,darts,rows:rows.length,traceSizes:V.map(L=>L.length),comparators:C,words:W,rotation:R};
function restrict(drop){let keep=Array.from({length:n},(_,a)=>a).filter(a=>!drop.includes(a>>1)),O=old.filter(u=>R[u].every(a=>!drop.includes(a>>1)));keep.push(...O);let ren=new Map(keep.map((a,i)=>[a,i])),Q=keep.map(a=>R[a].filter(b=>ren.has(b)).map(b=>ren.get(b))),t=12-drop.length,D=verify(Q),C=[];for(let a=0;a<2*t;a++)for(let b of Q[a])if(a<b&&b<2*t&&b!==(a^1))C.push([a,b]);let rows=Array.from({length:1<<t},(_,i)=>i).filter(r=>C.every(([a,b])=>!(r>>(a>>1)&1)||!(r>>(b>>1)&1))),V=Q.slice(2*t).map(L=>rows.filter(r=>L.every(a=>(r>>(a>>1)&1)===(a&1))));for(let i=0;i<V.length;i++){assert(V[i].length);for(let j=i+1;j<V.length;j++)assert(!V[i].some(r=>V[j].includes(r)));}return{t,m:O.length,darts:D,rows:rows.length,rotation:Q};}
let drops=[restrict([6]),restrict([6,7]),restrict([6,7,10]),restrict([6,7,10,11])];assert.deepEqual(drops.map(x=>[x.t,x.m]),[[11,11],[10,10],[9,9],[8,8]]);result.drops=drops;let sha=crypto.createHash('sha256').update(JSON.stringify(result)).digest('hex');console.log(JSON.stringify({...result,sha}));