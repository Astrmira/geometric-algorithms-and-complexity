function mixedDiagnostic(input){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[],rules=[];
 for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(let[v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push({p,ri});else if(p.length===2)C.push({p,h:m[0],ri});else if(p.length===1)H.push({v:p[0],t:m,ri});else F.push({r:m,ri})}
 R.forEach(({p,ri},g)=>p.forEach((v,o)=>rules.push({v,g,o,t:[],ri})));C.forEach(({p,h,ri},i)=>p.forEach((v,o)=>rules.push({v,g:R.length+i,o,t:[h],ri})));H.forEach(x=>rules.push(x));
 const b=C.length,t=R.length,sizes=R.map(()=>3).concat(C.map(()=>2)),hit2=1n<<BigInt(b),zero3=()=>Array(t+1).fill(0),hit3=zero3();hit3[t]=1;
 const pivot2=x=>x.toString(2).length-1,red2=(A,x)=>{while(x){let p=pivot2(x),v=A.get(p);if(v===undefined)break;x^=v}return x};
 function add2(A,v){let r=red2(A,v);if(r)A.set(pivot2(r),r)}
 function join2(A,B){if(A.size===0)return B;if(B.size===0)return A;let Z=new Map(A);for(let v of B.values())add2(Z,v);return red2(Z,hit2)?Z:null}
 function meet2(A,B){if(A.size===0||B.size===0)return new Map();let L=new Map(),out=new Map();for(let u of A.values())L.set(pivot2(u),{v:u,tag:u});for(let u of B.values()){let v=u,tag=0n;while(v){let p=pivot2(v),q=L.get(p);if(!q){L.set(p,{v,tag});break;}v^=q.v;tag^=q.tag}if(!v&&tag)add2(out,tag)}return out}
 const mod=x=>(x%3+3)%3,piv3=x=>{for(let i=x.length-1;i>=0;i--)if(x[i])return i;return -1};
 function red3(A,v){let x=v.slice();for(;;){let j=piv3(x);if(j<0)break;let p=A.get(j);if(!p)break;let c=x[j];for(let k=0;k<=j;k++)x[k]=mod(x[k]-c*p[k])}return x}
 function add3(A,v){let x=red3(A,v),j=piv3(x);if(j>=0){if(x[j]===2)x=x.map(a=>mod(2*a));A.set(j,x)}}
 function join3(A,B){if(!A.size)return B;if(!B.size)return A;let Z=new Map(A);for(let v of B.values())add3(Z,v);return piv3(red3(Z,hit3))>=0?Z:null}
 function meet3(A,B){if(!A.size||!B.size)return new Map();let L=new Map(),out=new Map();for(let v of A.values())L.set(piv3(v),{v,tag:v.slice()});for(let w of B.values()){let v=w.slice(),tag=zero3();for(;;){let j=piv3(v);if(j<0){if(piv3(tag)>=0)add3(out,tag);break}let q=L.get(j);if(!q){if(v[j]===2){v=v.map(z=>mod(2*z));tag=tag.map(z=>mod(2*z))}L.set(j,{v,tag});break}let c=v[j];for(let k=0;k<=t;k++){v[k]=mod(v[k]-c*q.v[k]);tag[k]=mod(tag[k]-c*q.tag[k])}}}return out}
 const U={b:new Map(),t:new Map()},slices=sizes.map((k,g)=>Array.from({length:k},(_,o)=>{if(g<R.length){let e=zero3();e[g]=1;e[t]=o;let A=new Map();add3(A,e);return {b:U.b,t:A}}let A=new Map();add2(A,(1n<<BigInt(g-R.length))|(o?hit2:0n));return {b:A,t:U.t}}));
 function intersect(A,B){if(!A||!B)return null;const a=join2(A.b,B.b);if(!a)return null;const c=join3(A.t,B.t);if(!c)return null;return {b:a,t:c}}
 function hull(A,B){if(!A)return B;if(!B)return A;return {b:meet2(A.b,B.b),t:meet3(A.t,B.t)}}
 function member(A,p){if(!A)return false;let z=0n;for(let i=0;i<b;i++)if(p[R.length+i])z|=1n<<BigInt(i);if(true)z|=hit2;const parity=x=>{let a=0;while(x){x&=x-1n;a^=1}return a};for(let r of A.b.values())if(parity(r&z))return false;for(let r of A.t.values()){let a=0;for(let i=0;i<t;i++)a+=r[i]*p[i];if(mod(a-r[t]))return false}return true}
 let k=2*R.length+C.length,L=2*k;const bits=Array.from({length:L},(_,i)=>1n<<BigInt(i)),all=(1n<<BigInt(L))-1n;
 const pos=(v)=>2*v,neg=(v)=>2*v+1,op=x=>x^1;
 function closure(M){
   M=M.slice();for(let a=0;a<L;a++) for(let b=0;b<L;b++)if(M[b]&bits[a])M[b]|=M[a];
   for(let a=0;a<L;a+=2)if((M[a]&bits[a+1])&&(M[a+1]&bits[a]))return null;
   let forced=0n;for(let a=0;a<L;a++)if(M[op(a)]&bits[a])forced|=bits[a];
   for(let a=0;a<L;a++)if(forced&bits[op(a)])M[a]=all;else M[a]|=forced;
   return M;
 }
 function clause(M,a,b){M[op(a)]|=bits[b];M[op(b)]|=bits[a]}
 const base=bits.slice();for(let g=0;g<R.length;g++)clause(base,neg(2*g),neg(2*g+1));const UB=closure(base);
 const slicesB=sizes.map((size,g)=>Array.from({length:size},(_,o)=>{let M=UB.slice();if(g<R.length){let a=o===1?pos(2*g):neg(2*g),b=o===2?pos(2*g+1):neg(2*g+1);clause(M,a,a);clause(M,b,b)}else{let v=2*R.length+g-R.length,a=o===1?pos(v):neg(v);clause(M,a,a)}return closure(M)}));
 function meetB(A,B){if(!A||!B)return null;return closure(A.map((a,i)=>a|B[i]))}
 function joinB(A,B){if(!A)return B;if(!B)return A;return A.map((a,i)=>a&B[i])}

const parity=z=>{let t=0;while(z){z&=z-1n;t^=1}return t};
function eq(A,B){return A===B||A&&B&&A.b.size===B.b.size&&A.t.size===B.t.size&&[...A.b.values()].every(v=>!red2(B.b,v))&&[...A.t.values()].every(v=>piv3(red3(B.t,v))<0)}
function eqB(A,B){return A===B||A&&B&&A.every((v,i)=>v===B[i])}
const group=Array.from({length:L},(_,i)=>{let v=i>>1;return v<2*t?v>>1:t+v-2*t}),mask=Array.from({length:L},(_,i)=>{let v=i>>1,g=group[i],a=i%2===0;if(g<t)return Array.from({length:3},(_,m)=>m).filter(m=>(m===(v%2===0?1:2))===a);return [0,1].filter(m=>(m===1)===a)});
let cacheAB=new Map(),cacheBA=new Map(),cross={toA:0,toB:0,hitA:0,hitB:0,iterations:0};
function keyA(A){return [...A.b.entries()].sort((u,v)=>u[0]-v[0]).map(x=>x[1].toString(16)).join(".")+";"+[...A.t.entries()].sort((u,v)=>u[0]-v[0]).map(x=>x[1].join("")).join(".")}
function support(A){
 const aa=new Map(),bb=new Map();for(let r of A.b.values())add2(aa,((r&(hit2-1n))<<1n)|((r&hit2)?1n:0n));for(let r of A.t.values())add3(bb,[mod(-r[t]),...r.slice(0,t)]);
 function eval2(seed){let z=seed;for(let i=1;i<=b;i++)if(aa.has(i)&&parity(aa.get(i)&z))z|=1n<<BigInt(i);return z}
 function eval3(seed){let z=seed.slice();for(let i=1;i<=t;i++)if(bb.has(i)){let q=bb.get(i);z[i]=mod(-q.reduce((s,r,j)=>s+r*z[j],0))}return z}
 let x=eval2(1n),y=zero3();y[0]=1;y=eval3(y);let d2=[],d3=[];for(let i=1;i<=b;i++)if(!aa.has(i))d2.push(eval2(1n<<BigInt(i)));for(let i=1;i<=t;i++)if(!bb.has(i)){let z=zero3();z[i]=1;d3.push(eval3(z))}
 const D=[];for(let i=1;i<=t;i++){let s=d3.map(x=>x[i]),c=s.find(x=>x)||0;D.push({p:3,v:y[i],sig:c?s.map(z=>mod(z*c)).join(""):"",c,allowed:c?[0,1,2]:[y[i]]})}for(let i=1;i<=b;i++){let v=Number((x>>BigInt(i))&1n),s=d2.map(x=>Number((x>>BigInt(i))&1n)).join(""),c=s.includes("1")?1:0;D.push({p:2,v,sig:c?s:"",c,allowed:c?[0,1]:[v]})}return D
}
function affineToB(A){if(!A)return null;let key=keyA(A),c=cacheAB.get(key);if(c){cross.hitB++;return c}cross.toB++;const d=support(A),M=bits.map(()=>0n);for(let i=0;i<L;i++){let g=group[i],u=d[g];for(let j=0;j<L;j++){let h=group[j],v=d[h],exists=false;for(let x of mask[i])if(u.allowed.includes(x)){for(let y of mask[j^1])if(v.allowed.includes(y)){if(g===h&&x!==y)continue;if(g!==h&&u.p===v.p&&u.c&&v.c&&u.sig===v.sig&&((u.c*(y-v.v)-v.c*(x-u.v))%u.p)!==0)continue;exists=true;break}if(exists)break}if(!exists)M[i]|=bits[j]}}cacheAB.set(key,M);return M}
let evenmask=0n;for(let i=0;i<L;i+=2)evenmask|=bits[i];const flipMask=x=>((x&evenmask)<<1n)|((x&(evenmask<<1n))>>1n);
function bijToA(M){if(!M)return null;let key=M.map(x=>x.toString(16)).join("."),c=cacheBA.get(key);if(c){cross.hitA++;return c}cross.toA++;let z=0n;for(let i=0;i<L;i++)if(M[i^1]&bits[i])z|=bits[i];for(let i=0;i<L;i+=2)if(!(z&(bits[i]|bits[i+1])))z|=M[i];
 if((z&flipMask(z))!==0n)throw Error("bad baseline");
 const P2=new Map(),P3=new Map();function add(z){let x=hit2,y=zero3();y[t]=2;for(let g=0;g<t;g++)y[g]=(z&bits[pos(g*2)]?1:0)+(z&bits[pos(g*2+1)]?2:0);for(let g=0;g<b;g++)if(z&bits[pos(2*t+g)])x|=1n<<BigInt(g);add2(P2,x);add3(P3,y)}
 add(z);for(let i=0;i<L;i++)if(!(z&bits[i])&&M[i]!==all)add((z&~flipMask(M[i]))|M[i]);
 const A2=new Map(),A3=new Map();for(let j=0;j<=b;j++)if(!P2.has(j)){let x=1n<<BigInt(j);for(let i=0;i<=b;i++)if(P2.has(i)&&parity(P2.get(i)&x))x|=1n<<BigInt(i);add2(A2,x)}
 for(let j=0;j<=t;j++)if(!P3.has(j)){let x=zero3();x[j]=1;for(let i=0;i<=t;i++)if(P3.has(i)){let q=P3.get(i);x[i]=mod(-q.reduce((a,b,j)=>a+b*x[j],0))}add3(A3,x)}
 let out={b:A2,t:A3};cacheBA.set(key,out);return out
}
function reduce(X){if(!X||!X.a||!X.b)return null;let a=X.a,b=X.b;while(true){cross.iterations++;let na=intersect(a,bijToA(b));if(!na)return null;let nb=meetB(b,affineToB(na));if(!nb)return null;if(eq(a,na)&&eqB(b,nb))return{a:na,b:nb};a=na;b=nb}}
const D={a:U,b:UB}, S=slices.map((x,i)=>x.map((a,j)=>({a,b:slicesB[i][j]})));
function meetP(x,y){if(!x||!y)return null;let a=intersect(x.a,y.a),b=meetB(x.b,y.b);return a&&b?{a,b}:null}
function joinP(x,y){if(!x)return y;if(!y)return x;return{a:hull(x.a,y.a),b:joinB(x.b,y.b)}}
let A=Array(n).fill(null),rounds=0,updates=0;while(true){let ch=false;rounds++;for(const r of rules){let z=D;for(let v of r.t){z=meetP(z,A[v]);if(!z)break}if(z&&r.g!==undefined)z=meetP(z,S[r.g][r.o]);z=reduce(z);if(!z)continue;let y=reduce(joinP(A[r.v],z));if(!A[r.v]||!eq(A[r.v].a,y.a)||!eqB(A[r.v].b,y.b)){A[r.v]=y;ch=true;updates++}}if(!ch)break}
const E=F.map(f=>{let z=D;for(let v of f.r){z=meetP(z,A[v]);if(!z)break}return reduce(z)});
function memberB(M,p){if(!M)return false;let z=0n;for(let g=0;g<t;g++){z|=bits[p[g]===1?pos(2*g):neg(2*g)];z|=bits[p[g]===2?pos(2*g+1):neg(2*g+1)]}for(let g=0;g<b;g++)z|=bits[p[t+g]===1?pos(2*t+g):neg(2*t+g)];for(let i=0;i<L;i++)if((z&bits[i])&&(M[i]&z)!==M[i])return false;return true}
function inP(X,p){return X&&member(X.a,p)&&memberB(X.b,p)}
let state=(seed^0xa61f456)>>>0;function rand(k){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%k}
let checks=0,clauses=0,ac=0,pc=0;for(let i=0;i<128;i++){let p=sizes.map(rand),x=new Uint8Array(n);for(let g=0;g<t;g++)x[R[g].p[p[g]]]=1;let ch=true;while(ch){ch=false;for(let j=0;j<b;j++)if(x[C[j].h]&&!x[C[j].p[p[t+j]]]){x[C[j].p[p[t+j]]]=1;ch=true}for(let {v,t}of H)if(!x[v]&&t.every(v=>x[v])){x[v]=1;ch=true}}for(let v=0;v<n;v++){checks++;if(x[v]&&!inP(A[v],p))throw Error("unsound "+v)}let q=0;for(let row of rows){clauses++;if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))q++}if(q!==F.filter(f=>f.r.every(v=>x[v])).length)throw Error("orig");ac+=q;pc+=E.filter(e=>inP(e,p)).length;}
return {seed,rounds,updates,fullA:A.filter(x=>x&&eq(x.a,U)).length,fullB:A.filter(x=>x&&eqB(x.b,UB)).length,empty:A.filter(x=>!x).length,possibleOwners:E.filter(Boolean).length,fullOwners:E.filter(x=>x&&eq(x.a,U)&&eqB(x.b,UB)).length,originalBad:ac,predictedBad:pc,literalChecks:checks,originalClauseChecks:clauses,cross};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(mixedDiagnostic),null,2))}
