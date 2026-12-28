
function diagnostic(input){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);
 for(const row of rows)for(const [v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[];
 for(let ri=0;ri<rows.length;ri++){let p=[],m=[];for(const [v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push({p,ri});else if(p.length===2)C.push({p,h:m[0],ri});else if(p.length===1)H.push({v:p[0],t:m,ri});else F.push({r:m,ri})}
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
 const base=bits.slice();for(let g=0;g<R.length;g++)clause(base,neg(2*g),neg(2*g+1));const U=closure(base);
 const sizes=R.map(()=>3).concat(C.map(()=>2)),slices=sizes.map((size,g)=>Array.from({length:size},(_,o)=>{let M=U.slice();if(g<R.length){let a=o===1?pos(2*g):neg(2*g),b=o===2?pos(2*g+1):neg(2*g+1);clause(M,a,a);clause(M,b,b)}else{let v=2*R.length+g-R.length,a=o===1?pos(v):neg(v);clause(M,a,a)}return closure(M)}));
 function meet(A,B){if(!A||!B)return null;return closure(A.map((a,i)=>a|B[i]))}
 function join(A,B){if(!A)return B;if(!B)return A;return A.map((a,i)=>a&B[i])}
 const rules=[];R.forEach(({p,ri},g)=>p.forEach((v,o)=>rules.push({v,g,o,t:[],ri})));C.forEach(({p,h,ri},i)=>p.forEach((v,o)=>rules.push({v,g:R.length+i,o,t:[h],ri})));H.forEach(x=>rules.push(x));
 let A=Array(n).fill(null),rounds=0,updates=0;while(true){let ch=false;rounds++;for(const r of rules){let z=U;for(const v of r.t){z=meet(z,A[v]);if(!z)break}if(z&&r.g!==undefined)z=meet(z,slices[r.g][r.o]);if(!z)continue;let p=A[r.v],y=join(p,z);if(!p||p.some((a,i)=>a!==y[i])){A[r.v]=y;ch=true;updates++}}if(!ch)break}
 let full=A.filter(p=>p&&p.every((a,i)=>a===U[i])).length,empty=A.filter(p=>!p).length;const owners=F.map(f=>{let z=U;for(let v of f.r){z=meet(z,A[v]);if(!z)break}return z});
 let fullOwners=owners.filter(p=>p&&p.every((a,i)=>a===U[i])).length,possibleOwners=owners.filter(Boolean).length;
 const state=(seed^0xa61f456)>>>0;let s=state;function rand(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}
 function member(M,p){if(!M)return false;let z=0n;for(let g=0;g<R.length;g++){z|=bits[p[g]===1?pos(2*g):neg(2*g)];z|=bits[p[g]===2?pos(2*g+1):neg(2*g+1)]}for(let g=0;g<C.length;g++)z|=bits[p[R.length+g]===1?pos(2*R.length+g):neg(2*R.length+g)];for(let i=0;i<L;i++)if((z&bits[i])&&(M[i]&z)!==M[i])return false;return true}
 let ac=0,pc=0,checks=0,clauses=0;for(let i=0;i<128;i++){let p=sizes.map(rand),x=new Uint8Array(n);for(let g=0;g<R.length;g++)x[R[g].p[p[g]]]=1;let ch=true;while(ch){ch=false;for(let j=0;j<C.length;j++)if(x[C[j].h]&&!x[C[j].p[p[R.length+j]]]){x[C[j].p[p[R.length+j]]]=1;ch=true}for(let {v,t}of H)if(!x[v]&&t.every(v=>x[v])){x[v]=1;ch=true}}for(let v=0;v<n;v++){checks++;if(x[v]&&!member(A[v],p))throw Error("unsound")}let q=0;for(let row of rows){clauses++;if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))q++}if(q!==F.filter(f=>f.r.every(v=>x[v])).length)throw Error("orig");ac+=q;pc+=owners.filter(o=>member(o,p)).length}
 return {seed,n,m:rows.length,groups:sizes.length,binaryBits:k,rounds,updates,full,empty,possibleOwners,fullOwners,originalBad:ac,predictedBad:pc,literalChecks:checks,originalClauseChecks:clauses};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(diagnostic),null,2))}
