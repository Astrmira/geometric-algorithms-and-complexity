function independentMetric(Praw,Dirs){
 let P=Praw.map(p=>p.map(BigInt)),V=Array.from({length:16},(_,i)=>i),choose=k=>{let R=[];function f(i,S){if(S.length===k){R.push(S.slice());return}for(let j=i;j<=16-(k-S.length);j++){S.push(j);f(j+1,S);S.pop()}}f(0,[]);return R},bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),tri=choose(3).map(bit),five=choose(5).map(Q=>{let m=bit(Q),A=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)A.push(m^(1<<Q[i])^(1<<Q[j]));return A});
 const circuit=choose(5).map(Q=>{let L=Q.map((_,i)=>(i%2?-1n:1n)*ori(...Q.filter((_,j)=>j!==i).map(j=>P[j]))),S=bit(Q.filter((_,i)=>L[i]>0n)),B=bit(Q.filter((_,i)=>L[i]<0n)),M=bit(Q),mk=t=>pc(t)===3?[t]:pc(t)===2?V.filter(i=>!(M&(1<<i))).map(i=>t|(1<<i)):[];return {Q,L,A:mk(S),B:mk(B)}});
 let N=(Q,p)=>Q[0]*p[0]*p[0]+Q[1]*p[1]*p[1]+Q[2]*p[2]*p[2]+2n*(Q[3]*p[0]*p[1]+Q[4]*p[0]*p[2]+Q[5]*p[1]*p[2]),delta=(c,N)=>c.L.reduce((s,x,i)=>s+x*N[c.Q[i]],0n),cmp=(a,b)=>{let x=a.n*b.d-b.n*a.d;return x<0n?-1:x>0n?1:0},mid=(a,b)=>({n:a.n*b.d+a.d*b.n,d:2n*a.d*b.d});
 let out=[];
 for(let item of Dirs){let Q=item.base.map(BigInt),R=item.R.map(BigInt),a=P.map(p=>N(Q,p)),b=P.map(p=>N(R,p)),pol=circuit.map(c=>[delta(c,a),delta(c,b)]),roots=[];
 for(let [a,b] of pol){if(!b)continue;let f={n:-a,d:b};if(f.d<0){f.n=-f.n;f.d=-f.d}if(f.n> -f.d&&f.n<f.d)roots.push(f)}
 roots.sort(cmp);let cuts=[{n:-1n,d:1n},...roots.filter((r,i)=>i===0||cmp(r,roots[i-1])!==0),{n:1n,d:1n}],best={holes:Infinity,triples:0},marked=new Uint8Array(65536);
 for(let k=0;k<cuts.length-1;k++){let t=mid(cuts[k],cuts[k+1]);marked.fill(0);for(let i=0;i<circuit.length;i++){let z=pol[i][0]*t.d+pol[i][1]*t.n;if(!z)throw Error("root midpoint");for(let T of z>0n?circuit[i].A:circuit[i].B)marked[T]=1}let triples=tri.reduce((n,t)=>n+!marked[t],0),holes=five.reduce((n,T)=>n+T.every(t=>marked[t]),0);if(holes<best.holes||holes===best.holes&&triples>best.triples)best={holes,triples};}
 if(best.holes!==item.best.holes||best.triples!==item.best.triples||cuts.length-1!==item.cells||roots.length!==item.roots)throw Error("independent line mismatch");out.push({i:item.i,cells:cuts.length-1,roots:roots.length,best});notify({i:item.i,independent:true,cells:cuts.length-1});
 }
 return out;
}
const fs=require("fs");const notify=()=>{};const I=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));console.log(JSON.stringify(independentMetric(I.P,I.directions),null,2));
