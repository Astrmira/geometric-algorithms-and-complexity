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
function addvertex(A,m,f,k){
 const B=A.concat(0);for(let t=0;t<A.length;t++)if(m>>t&1)add(B,t,A.length);
 for(let j=0;j<k;j++)if(f[k]>>j&1)add(B,A.length-k+j,A.length);
 return B;
}
const F=[0,0,1,3,6,7,9], pm=perm();
function canonical(s){
 const key=s.join('');for(const p of pm){
  const z=s.map((v,k)=>{let m=0;for(let i=0;i<4;i++)if(pairs[k]>>i&1)m|=1<<p[i];return s[pairs.indexOf(m)];});
  if(z.join('')<key)return false;
 }return true;
}

function forced(A){
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)if(A[i]>>j&1){
  const W=A[i]&A[j];let U=0;
  for(let x=0;x<A.length;x++)if(x!==i&&x!==j&&pop(A[x]&W)>=2)U|=1<<x;
  if(pop(U)>3)return false;
  if(pop(U)===3)for(let x=0;x<A.length;x++)if((U>>x&1)&&(A[x]&U))return false;
 }
 return true;
}
function labels(A){
 for(let x=0;x<A.length;x++)for(let y=0;y<x;y++)if(A[x]>>y&1)
 for(let z=0;z<y;z++)if((A[x]&A[y])>>z&1)
 for(let w=0;w<z;w++)if((A[x]&A[y]&A[z])>>w&1){
  const C=(1<<x)|(1<<y)|(1<<z)|(1<<w),U=new Map;let single=0,double=0;
  for(let t=0;t<A.length;t++)if(!(C>>t&1)){
   const S=A[t]&C;const p=pop(S);
   if(p===0||p>2)return false;
   if(p===1){if(++single>4)return false;}
   else{if(++double>8)return false;U.set(S,(U.get(S)??0)|(1<<t));}
  }
  for(const M of U.values())if(pop(M)===3)for(let t=0;t<A.length;t++)if((M>>t&1)&&(A[t]&M))return false;
 }
 return true;
}
function partial(A){return good(A)&&forced(A)&&labels(A);}
const coreStats=Array(13).fill(0),cores=[];
for(let k=0;k<4096;k++){
 const s=Array.from({length:6},(_,i)=>(k>>(i*2))&3);if(s.reduce((a,b)=>a+b,0)!==8)continue;
 if(F[s[0]+s[5]]+F[s[1]+s[4]]+F[s[2]+s[3]]<8||!canonical(s))continue;
 const L=[];for(let i=0;i<6;i++)for(let j=0;j<s[i];j++)L.push(pairs[i]);
 const A=Array(12).fill(0);inside(A,0,[0,1,2,3,4,5]);
 for(let x=0;x<8;x++)for(let i=0;i<4;i++)if(L[x]>>i&1)add(A,x+4,i);
 const edges=[];for(let i=0;i<8;i++)for(let j=0;j<i;j++)
  if((L[i]^L[j])===15||L[i]===L[j]&&s[pairs.indexOf(L[i])]===2)edges.push([i+4,j+4]);
 for(let m=0;m<1<<edges.length;m++){
  const E=pop(m);if(E<8)continue;
  const B=A.slice();for(const [ix,[x,y]]of edges.entries())if(m>>ix&1)add(B,x,y);
  if(partial(B)){coreStats[E]++;cores.push([E,B]);}
 }
}
const bad=[];
for(let k=0;k<64;k++){
 const e=pop(k);let canonicalType=true;
 for(const p of pm){
  let m=0;for(let j=0;j<6;j++)if(k>>j&1){const [x,y]=P[j].map(z=>p[z]).sort((a,b)=>a-b);m|=1<<P.findIndex(z=>z[0]===x&&z[1]===y);}
  if(m<k)canonicalType=false;
 }
 if(!canonicalType)continue;
 const A=Array(4).fill(0);for(let j=0;j<6;j++)if(k>>j&1)add(A,...P[j]);bad.push([e,A,k]);
}
let nodes=0,hits=0;
for(const [E,C] of cores){
 const W=Array.from({length:9},()=>[]);
 for(let t=0;t<4;t++)for(let m=0;m<256;m++){
  const h=pop(m);const A=C.concat(0);add(A,t,12);
  for(let j=0;j<8;j++)if(m>>j&1)add(A,4+j,12);
  if(partial(A))W[h].push((m<<4)|(1<<t));
 }
 const cap=Math.max(0,W.findLastIndex(x=>x.length));
 for(const [e,B,bm]of bad){
  function walk(A,i,left){
   nodes++;if(i===4){if(!left&&hits++<3)console.log('witness',E,bm,JSON.stringify(A));return;}
   for(let h=Math.max(0,left-cap*(3-i));h<=Math.min(cap,left);h++)for(const m of W[h]){
    const X=addvertex(A,m,B,i);
    if(partial(X))walk(X,i+1,left-h);
   }
  }
  walk(C,0,36-E-e);
 }
}
assert.deepEqual(coreStats.slice(8),[92,17,5,0,0]);assert.equal(nodes,1254);assert.equal(hits,0);
console.log('Core counts 8..12',coreStats.slice(8),'nodes',nodes,'hits',hits);
