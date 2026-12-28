function flatDiagnostic(input,refine="all"){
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
 function run(fix=null){let D=fix?slices[fix.g][fix.o]:U,A=Array(n).fill(null),rounds=0,updates=0;while(true){let ch=false;rounds++;for(let r of rules){let z=D;for(let v of r.t){z=intersect(z,A[v]);if(!z)break}if(z&&r.g!==undefined)z=intersect(z,slices[r.g][r.o]);if(!z)continue;let p=A[r.v],y=hull(p,z);if(!p||y.b.size!==p.b.size||y.t.size!==p.t.size){A[r.v]=y;updates++;ch=true}}if(!ch)break;if(rounds>n*(b+t+1))throw Error("termination")}
 let numer=0n,den=(2n**BigInt(b-D.b.size))*(3n**BigInt(t-D.t.size)),active=[],empty=0,full=0;for(let x of A){if(!x){empty++;continue;}if(x.b.size===D.b.size&&x.t.size===D.t.size)full++}
 for(let f of F){let z=D;for(let v of f.r){z=intersect(z,A[v]);if(!z)break}if(z){let v=2n**BigInt(b-z.b.size)*3n**BigInt(t-z.t.size);numer+=v;active.push({ri:f.ri,binaryRank:z.b.size,ternaryRank:z.t.size,numerator:v.toString()})}}
 return {A,fix,rounds,updates,empty,full,predictedOwners:active.length,numer:numer.toString(),den:den.toString(),mean:Number(numer)/Number(den),owners:active};}
 const z=run(),{A,...baseline}=z;let state=(seed^0xa61f456)>>>0;function rand(k){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%k}
 let tests=128,actualChecks=0,literalChecks=0,actualBad=0,predBad=0;for(let i=0;i<tests;i++){let p=sizes.map(rand),x=new Uint8Array(n);for(let g=0;g<R.length;g++)x[R[g].p[p[g]]]=1;let ch=true;while(ch){ch=false;for(let j=0;j<C.length;j++)if(x[C[j].h]&&!x[C[j].p[p[R.length+j]]]){x[C[j].p[p[R.length+j]]]=1;ch=true}for(let {v,t}of H)if(!x[v]&&t.every(v=>x[v])){x[v]=1;ch=true}}
 let y=Array.from({length:n},(_,v)=>member(A[v],p));for(let v=0;v<n;v++){literalChecks++;if(x[v]&&!y[v])throw Error("false negative predicted")}let q=0;for(let row of rows){actualChecks++;if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))q++}if(q!==F.filter(f=>f.r.every(v=>x[v])).length)throw Error("original");actualBad+=q;predBad+=F.filter(f=>f.r.every(v=>y[v])).length}
 let refined=[];if(refine==="all"){for(let g=0;g<sizes.length;g++){let phases=[];for(let o=0;o<sizes[g];o++){let {A,...u}=run({g,o});phases.push(u)}let mean=phases.reduce((z,a)=>z+a.mean,0)/sizes[g];refined.push({g,type:g<R.length?"ternaryRoot":"binaryChild",mean,phases})}}
 return {seed,b,t,m:rows.length,negativeRows:F.length,baseline,tests,literalChecks,actualChecks,actualBad,predBad,refined};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(u=>flatDiagnostic(u)),null,2))}
