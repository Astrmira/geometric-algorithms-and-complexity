function determinantBoxBank(Praw){
 const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),abs=x=>x<0n?-x:x,bit=q=>q.reduce((s,i)=>s|1<<i,0),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},perms=(n)=>{let r=[];function f(a,S){if(S.length===n){let p=S.reduce((s,x,i)=>s+S.slice(i+1).filter(y=>y<x).length,0);r.push([S.slice(),p%2?-1n:1n]);return}for(let j=0;j<n;j++)if(!(a&1<<j)){S.push(j);f(a|1<<j,S);S.pop()}}f(0,[]);return r},per={2:perms(2),3:perms(3),4:perms(4)},pop=m=>{let c=0;for(;m;m&=m-1)c++;return c},Q=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),l1=P.map(p=>p.reduce((s,x)=>s+abs(x),0n));
 const det=A=>per[A.length].reduce((s,[q,t])=>s+t*q.reduce((p,j,i)=>p*A[i][j],1n),0n);
 let out=[];
 for(let d of [3,4])for(let A of ch(V,d+1)){
  let M=A.slice(1).map(i=>P[i].map((x,k)=>x-P[A[0]][k]).concat(d===4?[Q[i]-Q[A[0]]]:[])),value=det(M),sign=d%2?-1n:1n;value*=sign;if(!value)throw Error("non GP");
  let cof=M.map((r,i)=>r.map((x,j)=>((i+j)%2?-1n:1n)*det(M.filter((_,k)=>k!==i).map(v=>v.filter((_,l)=>l!==j))))),grad=new Array(3*n).fill(0n),L=new Array(d).fill(null).map((_,i)=>new Array(d).fill(2n));
  for(let i=0;i<d;i++){let v=A[i+1],a=A[0];if(d===4)L[i][3]=2n*(l1[v]+l1[a]);for(let k=0;k<3;k++){grad[3*v+k]+=sign*(cof[i][k]+(d===4?2n*P[v][k]*cof[i][3]:0n));grad[3*a+k]-=sign*(cof[i][k]+(d===4?2n*P[a][k]*cof[i][3]:0n))}}
  let rem=new Array(d+2).fill(0n);
  for(let [perm,sg]of per[d]){
   for(let m=1;m<(1<<d);m++){
    let k=pop(m),qsel=d===4&&!!(m&8);
    if(k>=2){let prod=1n;for(let i=0;i<d;i++){let j=perm[i];prod*=m&1<<j?L[i][j]:abs(M[i][j])}rem[k]+=prod}
    if(qsel){let prod=1n;for(let i=0;i<d;i++){let j=perm[i];prod*=m&1<<j?(j===3?3n:L[i][j]):abs(M[i][j])}rem[k+1]+=prod}
   }
  }
  let gradL1=grad.reduce((s,x)=>s+abs(x),0n);
  out.push({d,A,mask:bit(A),value,grad,gradL1,rem})
 }
 return out;
}
function boxTracePatterns(records,active,delta,allowed){
 const n=16,all=(1<<n)-1,V=Array.from({length:n},(_,i)=>i),bit=q=>q.reduce((m,i)=>m|1<<i,0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},ids=m=>V.filter(i=>m&1<<i),sign=s=>BigInt(s)>0n,idx=new Map(active.map((a,i)=>[a.d+":"+a.mask,i])),B=new Map(records.map(a=>[a.d+":"+a.mask,a])),baseTriples=new Set(),changed=[];
 const sgnLast=(d,A,j)=>{let q=bit(A)|1<<j,t=A.filter(x=>x>j).length%2,rec=B.get(d+":"+q);return [sign(rec.value)!==!!t,idx.get(d+":"+q)]};
 function triples(side,contact){if(pc(side)>3)return[];let r=[];for(let s=contact;;s=(s-1)&contact){let z=side|s;if(pc(z)===3)r.push(z);if(!s)break}return r}
 for(let A of ch(V,4)){
  let q=bit(A),rec=B.get("3:"+q),ori=sign(rec.value),oa=idx.get("3:"+q),side=0,toggles=[];
  for(let j of V)if(!(q&1<<j)){let [s,a]=sgnLast(4,A,j);if(s===ori)side|=1<<j;if(a!==undefined)toggles.push([a,1<<j])}
  if(oa===undefined&&toggles.length===0)for(let t of triples(side,q))baseTriples.add(t);
  else changed.push({q,side,oa,toggles,both:false})
 }
 for(let A of ch(V,3)){let q=bit(A),side=0,toggles=[];for(let j of V)if(!(q&1<<j)){let [s,a]=sgnLast(3,A,j);if(s)side|=1<<j;if(a!==undefined)toggles.push([a,1<<j])}
  if(!toggles.length){for(let z of [side,all^q^side])for(let t of triples(z,q))baseTriples.add(t)}
  else changed.push({q,side,oa:undefined,toggles,both:true})
 }
 let holes=ch(V,5).map(bit).filter(w=>!ch(ids(w),3).some(t=>baseTriples.has(bit(t)))),H=new Map(),full=(1n<<BigInt(holes.length))-1n;
 for(let i=0;i<holes.length;i++)for(let t of ch(ids(holes[i]),3).map(bit))H.set(t,(H.get(t)||0n)|1n<<BigInt(i));
 let comps=changed.map(a=>{let I=[...new Set(a.toggles.map(x=>x[0]).concat(a.oa===undefined?[]:[a.oa]))],local=new Map(I.map((x,i)=>[x,i])),res=[];for(let mask=0;mask<1<<I.length;mask++){let s=a.side;for(let [j,b]of a.toggles)if(mask&1<<local.get(j))s^=b;if(a.oa!==undefined&&mask&1<<local.get(a.oa))s=all^a.q^s;let t=0n;for(let k of triples(s,a.q))t|=H.get(k)||0n;if(a.both)for(let k of triples(all^a.q^s,a.q))t|=H.get(k)||0n;res.push(t)}return {I,res}})
 let popBig=m=>{let c=0;for(;m;m&=m-1n)c++;return c},hist={},bad=[],best=16;
 for(let m of allowed){let cov=0n;for(let {I,res}of comps){let u=I.reduce((k,j,i)=>k|(m&1<<j?1<<i:0),0);cov|=res[u]}let h=popBig(full^cov);hist[h]=(hist[h]||0)+1;best=Math.min(best,h);if(h<13)bad.push({m,h});if(m===0&&h!==13)throw Error("baseline holes mismatch "+h)}
 return {delta:String(delta),active:active.map(a=>({d:a.d,A:a.A,mask:a.mask})),affected:changed.length,fixedTriples:baseTriples.size,residualFives:holes.length,hist,bad,best};
}
function verifyBoxCertificate(records,cert,pairTraceFn){
 const D=BigInt(cert.delta),abs=x=>x<0n?-x:x,bit=a=>a.reduce((s,i)=>s|1<<i,0),V=Array.from({length:17},(_,i)=>i),per=a=>a.reduce((s,x,i)=>s+a.slice(i+1).filter(j=>j<x).length,0)%2;
 let A=records.filter(a=>abs(BigInt(a.value))<=D*BigInt(a.gradL1)+a.rem.reduce((s,b,j)=>s+BigInt(b)*D**BigInt(j),0n));let act=A.map(a=>({d:a.d,A:a.A,mask:a.mask}));if(JSON.stringify(act)!==JSON.stringify(cert.active))throw Error("active set mismatch");
 let S=new Map(),I=new Map(),stats={pair:0,plucker:0};for(let a of records){let m=a.d===3?a.mask|1<<16:a.mask;S.set(m,(BigInt(a.value)>0n?1:-1)*(a.d===3?-1:1))}for(let i=0;i<A.length;i++){let a=A[i],m=a.d===3?a.mask|1<<16:a.mask;I.set(m,i)}
 function term(J){let m=bit(J),s=S.get(m)*(per(J)?-1:1),i=I.get(m);if(!s)throw Error("missing determinant");return{s,m,flip:i===undefined?0:1<<i}}
 function row(i,flip){let a=A[i],v=BigInt(a.value),s=(v>0n?1n:-1n)*(flip?-1n:1n),R=a.rem.reduce((s,b,j)=>s+BigInt(b)*D**BigInt(j),0n);return{a:a.grad.map(x=>s*D*BigInt(x)),b:-s*v-R}}
 for(let c of cert.clauses){if(c.value&~c.mask||c.mask<0||c.mask>=1<<A.length)throw Error("clause bits");if(c.kind==="pair"){let [i,j]=c.support,[x,y]=c.weights.map(BigInt),r=row(i,c.value&1<<i),s=row(j,c.value&1<<j);if(c.mask!==((1<<i)|(1<<j))||x<=0n||y<=0n)throw Error("pair support");let margin=x*r.b+y*s.b-r.a.reduce((a,b,k)=>a+abs(x*b+y*s.a[k]),0n);if(margin<=0n||String(margin)!==c.margin)throw Error("pair exact margin");stats.pair++}
  else if(c.kind==="plucker"){let {S:E0,E}=c;if(E0.length!==3||E.length!==4||new Set(E0.concat(E)).size!==7)throw Error("Plucker index sets");let [a,b,d,e]=E,t=[term(E0.concat([a,b])),term(E0.concat([d,e])),term(E0.concat([a,d])),term(E0.concat([b,e])),term(E0.concat([a,e])),term(E0.concat([b,d]))],flip=x=>x.s*(c.value&x.flip?-1:1),sg=[flip(t[0])*flip(t[1]),-flip(t[2])*flip(t[3]),flip(t[4])*flip(t[5])],M=[t[0].flip^t[1].flip,t[2].flip^t[3].flip,t[4].flip^t[5].flip].reduce((s,x)=>s|x,0);if(c.mask!==M||!sg.every(x=>x===sg[0])||c.terms.join()!==t.map(x=>x.m).join())throw Error("Plucker clause");stats.plucker++}
  else throw Error("unknown clause")
 }
 let ord=cert.ord,rank=new Map(ord.map((j,i)=>[j,i])),ready=ord.map(()=>[]);if(ord.length!==A.length||new Set(ord).size!==A.length||ord.some(i=>i<0||i>=A.length))throw Error("DFS order");
 for(let c of cert.clauses){let k=Math.max(...ord.filter(i=>c.mask&1<<i).map(i=>rank.get(i)));if(k<0)throw Error("empty clause");ready[k].push(c)}
 let leaves=[],nodes=0,pruned=0;function dfs(i,m){nodes++;if(i===ord.length){leaves.push(m);return}for(let v=0;v<2;v++){let x=m|(v<<ord[i]);if(ready[i].some(c=>(x&c.mask)===c.value))pruned++;else dfs(i+1,x)}}dfs(0,0);
 let t=pairTraceFn(records,A,D,leaves);if(nodes!==cert.nodes||pruned!==cert.pruned||leaves.length!==cert.leaves||JSON.stringify(t.hist)!==JSON.stringify(cert.hist)||t.best!==cert.best||t.bad.length||t.fixedTriples!==cert.fixedTriples||t.residualFives!==cert.residualFives||t.affected!==cert.affected)throw Error("complete bound");
 return {delta:cert.delta,active:A.length,stats,nodes,pruned,leaves:leaves.length,trace:{hist:t.hist,best:t.best,fixedTriples:t.fixedTriples,residualFives:t.residualFives,affected:t.affected}};
}
// node verify.js input.json certificate-header.json certificate-clauses-01.json certificate-clauses-02.json certificate-clauses-03.json
const fs=require('fs'),input=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),head=JSON.parse(fs.readFileSync(process.argv[3],'utf8')),clauses=process.argv.slice(4).flatMap(p=>JSON.parse(fs.readFileSync(p,'utf8'))),records=determinantBoxBank(input.P).map(a=>({...a,value:String(a.value),grad:a.grad.map(String),gradL1:String(a.gradL1),rem:a.rem.map(String)}));console.log(JSON.stringify(verifyBoxCertificate(records,{...head,clauses},boxTracePatterns),null,2));
