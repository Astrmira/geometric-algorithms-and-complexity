'use strict';const assert=require('assert/strict'),crypto=require('crypto');
function faces(R){let seen=new Set,F=[];for(let a=0;a<R.length;a++)for(let b of R[a])if(!seen.has(a+','+b)){let u=a,v=b,L=[];do{let k=u+','+v;assert(!seen.has(k));seen.add(k);L.push(u);let j=R[v].indexOf(u);assert(j>=0);[u,v]=[v,R[v][(j+R[v].length-1)%R[v].length]];}while(u!==a||v!==b);F.push(L);}return F;}
function verify(R){let seen=new Set,c=0,iso=0;for(let a=0;a<R.length;a++)if(!seen.has(a)){c++;seen.add(a);if(!R[a].length)iso++;let Q=[a];for(let i=0;i<Q.length;i++)for(let b of R[Q[i]]){assert(R[b].includes(Q[i]));if(!seen.has(b)){seen.add(b);Q.push(b);}}}let E=R.reduce((s,L)=>s+L.length,0)/2;assert.equal(R.length-E+faces(R).length+iso,2*c);return 2*E;}
function K4(R,P){let K=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];for(let i=0;i<4;i++){assert.equal(R[P[i]].length,0);R[P[i]]=K[i].map(j=>P[j]);}}
function subdiv(R,a,b,x){let i=R[a].indexOf(b),j=R[b].indexOf(a);assert(i>=0&&j>=0);assert.equal(R[x].length,0);R[a][i]=x;R[b][j]=x;R[x]=[a,b];}
function corner(R,F,a,b){let i=F.indexOf(a);assert(i>=0);let p=F[(i+F.length-1)%F.length],q=F[(i+1)%F.length],j=R[a].indexOf(p);assert(j>=0);assert.equal(R[a][(j+R[a].length-1)%R[a].length],q);R[a].splice(j,0,b);}
function star(R,F,X,v){assert.equal(R[v].length,0);let L=F.filter(a=>X.includes(a));assert.equal(L.length,X.length);R[v]=L.slice();for(let a of L)corner(R,F,a,v);}
function face(R,X){let L=faces(R).filter(F=>X.every(a=>F.includes(a)));assert(L.length);return L[0];}
function bridge(R,a,b,F,G){corner(R,F,a,b);corner(R,G,b,a);}

function path(R,a,b,L){let i=R[a].indexOf(b),j=R[b].indexOf(a);assert(i>=0&&j>=0);R[a][i]=L[0];R[b][j]=L.at(-1);for(let k=0;k<L.length;k++){assert.equal(R[L[k]].length,0);R[L[k]]=[k?L[k-1]:a,k+1<L.length?L[k+1]:b];}}
function glueEdge(R,Q,u,v){assert(R[u].includes(v)&&R[v].includes(u)&&Q[u].includes(v)&&Q[v].includes(u));let i=Q[u].indexOf(v),j=Q[v].indexOf(u),A=Q[u].slice(i+1).concat(Q[u].slice(0,i)),B=Q[v].slice(j+1).concat(Q[v].slice(0,j));R[u].splice(R[u].indexOf(v)+1,0,...A);R[v].splice(R[v].indexOf(u),0,...B);for(let a=0;a<Q.length;a++)if(a!==u&&a!==v&&Q[a].length){assert.equal(R[a].length,0);R[a]=Q[a].slice();}verify(R);}

function addPairGroup(R,X,Y,x,y,F){star(R,F,[X,Y],x);let H=face(R,[X,Y,x]);star(R,H,[X,Y,x],y);}
function addSplitGroup(R,X,Y,x,y,p,q){let Q=Array.from({length:R.length},()=>[]);K4(Q,[p,q,x,y]);path(Q,x,y,[X,Y]);verify(Q);glueEdge(R,Q,X,Y);}
function evaluate(R,t,W){let n=2*t;for(let[a,b]of W){let v=R.length;R.push([]);subdiv(R,a,b,v);}let darts=verify(R),C=[];for(let a=0;a<n;a++){assert(R[a].includes(a^1));for(let b of R[a])if(a<b&&b<n&&b!==(a^1)){assert(!(a&1)&&!(b&1));C.push([a,b]);}}let rows=Array.from({length:1<<t},(_,i)=>i).filter(r=>C.every(([a,b])=>!(r>>(a>>1)&1)||!(r>>(b>>1)&1))),V=W.map(L=>rows.filter(r=>L.every(a=>(r>>(a>>1)&1)===(a&1))));for(let i=0;i<V.length;i++){assert(V[i].length);for(let j=i+1;j<V.length;j++)assert(!V[i].some(r=>V[j].includes(r)));}return{t,m:W.length,darts,rows:rows.length,comparators:C,words:W,rotation:R,traceSizes:V.map(L=>L.length)};}
let results=[];
// t=4: F=K2,2 on inactive X,Y,U,V. The two 3-event blocks attach in opposite faces of the F cycle.
{let R=Array.from({length:8},()=>[]);R[0]=[4,6];R[2]=[6,4];R[4]=[2,0];R[6]=[0,2];let F=face(R,[0,2,4,6]);addPairGroup(R,0,2,1,3,F);let G=faces(R).find(L=>L.length===4&&[0,2,4,6].every(a=>L.includes(a)));assert(G);addPairGroup(R,4,6,5,7,G);verify(R);results.push(evaluate(R,4,[[1,3],[1,2],[3,0],[5,7],[5,6],[7,4]]));}
// t=5: same 3-event block plus one free-binary split block, F=K4 minus missing X-Y.
{let R=Array.from({length:10},()=>[]);K4(R,[0,2,4,6]);R[0].splice(R[0].indexOf(2),1);R[2].splice(R[2].indexOf(0),1);let F=face(R,[0,2,4,6]);addPairGroup(R,0,2,1,3,F);addSplitGroup(R,4,6,5,7,9,8);results.push(evaluate(R,5,[[1,3],[1,2],[3,0],[9,5],[9,7],[8,5],[8,7]]));}
// t=6: F=K4, split two selector pairs with two independent free bits into 8 old events.
{let R=Array.from({length:12},()=>[]);K4(R,[0,2,4,6]);addSplitGroup(R,0,2,1,3,9,8);addSplitGroup(R,4,6,5,7,11,10);results.push(evaluate(R,6,[[9,1],[9,3],[8,1],[8,3],[11,5],[11,7],[10,5],[10,7]]));}
assert.deepEqual(results.map(o=>[o.t,o.m]),[[4,6],[5,7],[6,8]]);let sha=crypto.createHash('sha256').update(JSON.stringify(results)).digest('hex');console.log(JSON.stringify({results,sha}));