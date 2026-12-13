import assert from 'node:assert/strict';
const P=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], pairs=[3,5,9,6,10,12];
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
function add(A,i,j){A[i]|=1<<j;A[j]|=1<<i;}
function good(A,no4=false,df=false){
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
  const W=A[i]&A[j],d=pop(W),adj=(A[i]>>j)&1;
  if(d>5||df&&adj&&d>1)return false;
  if(d<=1)continue;
  for(let x=0;x<A.length;x++)if((W>>x&1)&&(pop(A[x]&W)>1||no4&&adj&&(A[x]&W)))return false;
 }return true;
}
function inside(A,k,T){for(const q of T)add(A,P[q][0]+k,P[q][1]+k);}
function join(A,a,b,m){for(let x=0;x<4;x++)for(let y=0;y<4;y++)if(m>>(4*x+y)&1)add(A,a+x,b+y);}
const D=[1,2,3,4,5],C=[1,2,3,4],W=[2,3,4,5],S=[0,1,2],Q=[0,1,5],O=[0,1,3];
const perm=(p=[0,1,2,3])=>p.length?p.flatMap(x=>perm(p.filter(y=>y!==x)).map(z=>[x,...z])):[[]];
function masks(a,b,e,kind,both=true){
 const out=[],A0=Array(8).fill(0);inside(A0,0,a);inside(A0,4,b);
 for(let m=0;m<65536;m++){
  if(pop(m)!==e)continue;const A=A0.slice();join(A,0,4,m);
  if(A.some((z,i)=>i>=4?pop(z&15)>2:both&&pop(z&240)>2))continue;
  if(good(A,kind==='D',kind==='low'))out.push(m);
 }return out;
}
const all=masks(D,D,7,'D');assert.equal(all.length,164);
const dp=[[0,1,2,3],[1,0,2,3],[0,1,3,2],[1,0,3,2]];
const reps=[...new Set(all.map(m=>{
 let v=m;for(const p of dp)for(const q of dp)for(let s=0;s<2;s++){
  let w=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(m>>(4*i+j)&1)w|=1<<(s?4*q[j]+p[i]:4*p[i]+q[j]);
  v=Math.min(v,w);
 }return v;
}))].sort((a,b)=>a-b);
assert.deepEqual(reps,[4972,5068,5546,13466,13468,15412,18742,18746,18794,19507]);
const low7=masks(C,C,7,'low');assert.equal(low7.length,16);
for(const [a,b]of [[C,W],[W,W]])assert.equal(masks(a,b,7,'low').length,0);
const lows=[...low7.map(m=>[C,C,m])];
for(const a of [C,W])for(const b of [S,Q,O]){
 const R=masks(a,b,8,'low',false);
 assert.equal(R.length,a===C&&b!==O?2:0);
 for(const m of R)lows.push([a,b,m]);
}
assert.equal(lows.length,20);
function addvertex(A,m,f,k){
 const B=A.concat(0);for(let t=0;t<A.length;t++)if(m>>t&1)add(B,t,A.length);
 for(let j=0;j<k;j++)if(f[k]>>j&1)add(B,A.length-k+j,A.length);
 return B;
}
function attachments(A,count){
 const M=[];for(const x of pairs)for(const y of pairs)for(const z of count===3?pairs:[0]){
  const m=x|(y<<4)|(z<<8);if(good(addvertex(A,m,[],0),true))M.push(m);
 }return M;
}
function complete(A,T,M,k=0){
 if(k===T.length)return true;
 for(const m of M){const B=addvertex(A,m,T,k);if(good(B,true)&&complete(B,T,M,k+1))return true;}
 return false;
}
const d3=[],width=[];
for(const m of reps){
 const A=Array(8).fill(0);inside(A,0,D);inside(A,4,D);join(A,0,4,m);
 let M=attachments(A,2);width.push(M.length);
 for(const [a,b,z]of lows){
  const Y=Array(8).fill(0);inside(Y,0,a);inside(Y,4,b);join(Y,0,4,z);
  assert(!complete(A,Y,M));
 }
 let count=0;
 for(const j of all)for(const q of all){
  const X=A.concat([0,0,0,0]);inside(X,8,D);join(X,0,8,j);join(X,4,8,q);
  if(!good(X,true))continue;count++;
  M=attachments(X,3);
  for(const t of [C,W]){const T=Array(4).fill(0);inside(T,0,t);assert(!complete(X,T,M));}
 }
 d3.push(count);
}
assert.deepEqual(width,[2,4,2,8,7,8,8,8,7,14]);
assert.deepEqual(d3,[0,0,0,164,172,176,156,172,152,240]);
console.log('K4-free:',all.length,'DD7 masks',reps.length,'orbits',lows.length,'raw low joins; d3 cores',d3,'zero completions');

const F=[0,0,1,3,6,7,9], pm=perm();
function canonical(s){
 const key=s.join('');for(const p of pm){
  const z=s.map((v,k)=>{let m=0;for(let i=0;i<4;i++)if(pairs[k]>>i&1)m|=1<<p[i];return s[pairs.indexOf(m)];});
  if(z.join('')<key)return false;
 }return true;
}
const cores=[],coreStats=[];
for(let k=0;k<4096;k++){
 const s=Array.from({length:6},(_,i)=>(k>>(i*2))&3);if(s.reduce((a,b)=>a+b,0)!==8)continue;
 if(F[s[0]+s[5]]+F[s[1]+s[4]]+F[s[2]+s[3]]<10||!canonical(s))continue;
 const labels=[];for(let i=0;i<6;i++)for(let j=0;j<s[i];j++)labels.push(pairs[i]);
 const A=Array(12).fill(0);inside(A,0,[0,1,2,3,4,5]);
 for(let x=0;x<8;x++)for(let i=0;i<4;i++)if(labels[x]>>i&1)add(A,x+4,i);
 const edges=[];for(let i=0;i<8;i++)for(let j=0;j<i;j++)
  if((labels[i]^labels[j])===15||labels[i]===labels[j]&&s[pairs.indexOf(labels[i])]===2)edges.push([i+4,j+4]);
 let n=0;for(let m=0;m<1<<edges.length;m++){if(pop(m)!==10)continue;const B=A.slice();for(const [ix,[x,y]]of edges.entries())if(m>>ix&1)add(B,x,y);if(good(B)){n++;cores.push(B);}}
 coreStats.push(n);
}
assert.equal(cores.length,69);
assert.deepEqual(coreStats,[1,66,1,0,0,1,0]);
const bad=[];
for(let k=0;k<64;k++){
 const e=pop(k);if(e<2||e>5)continue;let canonicalType=true;
 for(const p of pm){
  let m=0;for(let j=0;j<6;j++)if(k>>j&1){const [x,y]=P[j].map(z=>p[z]).sort((a,b)=>a-b);m|=1<<P.findIndex(z=>z[0]===x&&z[1]===y);}
  if(m<k)canonicalType=false;
 }
 if(!canonicalType)continue;
 const A=Array(4).fill(0);for(let j=0;j<6;j++)if(k>>j&1)add(A,...P[j]);bad.push([e,A,k]);
}
assert.deepEqual(bad.map(z=>z[2]),[3,7,11,12,13,15,30,31]);
let nodes=0;
for(const C of cores){
 const W=Array.from({length:9},()=>[]);
 for(let t=0;t<4;t++)for(let m=0;m<256;m++){
  const h=pop(m);if(h<2)continue;const A=C.concat(0);add(A,t,12);for(let j=0;j<8;j++)if(m>>j&1)add(A,4+j,12);
  if(good(A))W[h].push((m<<4)|(1<<t));
 }
 const cap=Math.max(0,W.findLastIndex(x=>x.length));
 for(const [e,B]of bad){
  function walk(A,i,left){
   nodes++;if(i===4)return left===0;
   for(let h=Math.max(2,left-cap*(3-i));h<=Math.min(cap,left-2*(3-i));h++)for(const m of W[h]){
    const X=addvertex(A,m,B,i);
    if(good(X)&&walk(X,i+1,left-h))return true;
   }return false;
  }
  assert(!walk(C,0,28-e));
 }
}
assert.equal(nodes,696);
console.log('K4: 69 labeled good cores; 8 bad types; 696 visited DFS nodes; zero completions.');
