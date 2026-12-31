
"use strict";
// Exact finite control for the analytic VC=3 theorem.
// All circular orders (A fixed clockwise) of required outside witnesses;
// *unknown* witness-witness edges are treated as possible, never false.
const assert=require("node:assert/strict");
const A=[0,1,2,3];
const groundPairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const edge=(m,a,b)=>a===b?0:(m>>groundPairs.findIndex(([x,y])=>(a===x&&b===y)||(a===y&&b===x)))&1;
function relation(m,a,b){if(a===b)return 0;if(a<4&&b<4)return edge(m,a,b);if(a>=4&&b>=4)return -1;if(a>=4)[a,b]=[b,a];return ((b-4)>>a)&1;}
function bad(m,S){let n=S.length;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++) {
let [a,b,c,d]=[S[i],S[j],S[k],S[l]];
if(relation(m,a,c)!==1||relation(m,b,d)!==1)continue;
if((relation(m,a,b)===0||relation(m,c,d)===0)&&(relation(m,a,d)===0||relation(m,b,c)===0))return true;
}
return false;}
function independentlyAllowed(m,S){for(let p of S)if(p>=4&&bad(m,S.filter(x=>x<4||x===p)))return false;return true;}
function audit(m,patterns){
const internal=A.map(a=>A.reduce((s,b)=>s+(edge(m,a,b)<<b),0));assert(patterns.every(p=>!internal.includes(p)));
let total=0,indAllowed=0,remaining=0,pass=[];
function rec(S,k){if(k===patterns.length){total++;if(independentlyAllowed(m,S)){indAllowed++;if(!bad(m,S)){remaining++;pass.push(S);}}return;}
for(let i=1;i<=S.length;i++){let T=S.slice();T.splice(i,0,4+patterns[k]);rec(T,k+1);}}
rec(A,0);assert.equal(remaining,0);return{m,patterns,groundEdges:groundPairs.filter(([a,b])=>edge(m,a,b)),total,indAllowed,remaining,pass};
}
const masks=[];for(let m=0;m<64;m++){
if(edge(m,0,2)||edge(m,1,3))continue;
let ind3=false;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++)if(!edge(m,a,b)&&!edge(m,a,c)&&!edge(m,b,c))ind3=true;
if(ind3)continue;
let n=groundPairs.filter(([a,b])=>edge(m,a,b)).length;assert(n===2||n===3||n===4); masks.push({m,n});
}
const table=[audit(12,[3,12,15]),audit(13,[3,12,15]),audit(45,[3,6,9,12,15])];
assert.deepEqual(table.map(x=>[x.total,x.indAllowed,x.remaining]),[[120,24,0],[120,12,0],[6720,8,0]]);
// Physical lower stock attached directly, not a graph-only witness.
const physical={"old":["v0","w0","v1","w1","v2","w2","v3","isolated"],"coords":[["v0",[0,-100]],["w0",[50,-100]],["p0",[200,0]],["m0",[100,0]],["u0",[10,-98]],["z0",[30,-98]],["v1",[200,-100]],["w1",[250,-100]],["p1",[400,0]],["m1",[300,0]],["u1",[210,-98]],["z1",[230,-98]],["v2",[400,-100]],["w2",[450,-100]],["p2",[600,0]],["m2",[500,0]],["u2",[410,-98]],["z2",[430,-98]],["v3",[600,-100]],["isolated",[800,-100]]],"rot":{"v0":["u0","m0"],"u0":["v0","z0"],"z0":["w0","u0"],"w0":["z0"],"v1":["u1","m1","p0"],"u1":["v1","z1"],"z1":["w1","u1"],"w1":["z1"],"v2":["u2","m2","p1"],"u2":["v2","z2"],"z2":["w2","u2"],"w2":["z2"],"isolated":[],"m0":["v0","p0"],"p0":["v1","m1","m0"],"m1":["v1","p1","p0"],"p1":["v2","m2","m1"],"m2":["v2","p2","p1"],"p2":["v3","m2"],"v3":["p2"]},"comp":[["v0","u0"],["z0","w0"],["v1","u1"],["z1","w1"],["v2","u2"],["z2","w2"],["v0","m0"],["v1","p0"],["p0","m1"],["v1","m1"],["v2","p1"],["p1","m2"],["v2","m2"],["v3","p2"]],"match":[["u0","z0"],["u1","z1"],["u2","z2"],["m0","p0"],["m1","p1"],["m2","p2"]],"H":[[0,1],[0,2],[0,4],[0,6],[2,3],[2,4],[2,6],[4,5],[4,6]],"A":[0,2,4],"patterns":[[0,7],[1,1],[2,3],[3,4],[4,5],[5,2],[6,0],[7,6]],"paid":6,"darts":72};
const coords=new Map(physical.coords), all=[...physical.comp,...physical.match], labels=[...coords.keys()];
// A drawing in the upper half-plane: all old at y=-100, all hidden above.
for(let x of labels)assert.equal(coords.get(x)[1]===-100,physical.old.includes(x));
const det=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const on=(a,b,c)=>det(a,b,c)===0&&(c[0]-a[0])*(c[0]-b[0])<=0&&(c[1]-a[1])*(c[1]-b[1])<=0;
let geomChecks=0;
for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
const [a,b]=all[i], [c,d]=all[j];if(a===c||a===d||b===c||b===d){
let u=[a,b].find(x=>[c,d].includes(x)),v=[a,b].find(x=>x!==u),w=[c,d].find(x=>x!==u);
assert(!on(coords.get(u),coords.get(v),coords.get(w))&&!on(coords.get(u),coords.get(w),coords.get(v)));geomChecks++;continue;}
const [A,B,C,D]=[a,b,c,d].map(x=>coords.get(x));
assert(!(on(A,B,C)||on(A,B,D)||on(C,D,A)||on(C,D,B)||(det(A,B,C)*det(A,B,D)<0&&det(C,D,A)*det(C,D,B)<0)));geomChecks++;
}
// Reach actual signed comparison network, never physical matching-edge transit.
const mate=new Map();for(let [u,v]of physical.match){mate.set(u,v);mate.set(v,u);}for(let u of physical.old)mate.set(u,"!"+u);
const adj=new Map([...labels,...physical.old.map(u=>"!"+u)].map(x=>[x,[]]));for(let[u,v]of physical.comp){adj.get(u).push(mate.get(v));adj.get(v).push(mate.get(u));}
let H=[],self=0;for(let i=0;i<physical.old.length;i++){
let x=physical.old[i],S=new Set([x]),Q=[x];for(let q of Q)for(let v of adj.get(q))if(!S.has(v)){S.add(v);Q.push(v);}
if(S.has("!"+x))self++;for(let j=i+1;j<physical.old.length;j++)if(S.has("!"+physical.old[j]))H.push([i,j]);
}
assert.equal(self,0);assert.deepEqual(H,physical.H);
let p=Array.from({length:physical.old.length},(_,i)=>physical.A.reduce((s,j,k)=>s+((H.some(([a,b])=>a===i&&b===j||a===j&&b===i)?1:0)<<k),0));
assert.equal(new Set(p).size,8);
console.log(JSON.stringify({masks,table,physical:{old:physical.old.length,paid:physical.match.length,H,ground:physical.A,patterns:p,geomChecks,self}},null,2));
