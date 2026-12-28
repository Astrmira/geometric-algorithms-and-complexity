// Fixed pure-math controls for half-integral inverse in *actual* normal bases.
// Integer rational arithmetic. No solver choice or raw stock.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!n)return [0n,1n];let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const str=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1],num=a=>Number(a[0])/Number(a[1]);
function assert(x,m){if(!x)throw Error(m)}
function inverse(B){let d=B.length,A=Array.from({length:d},(_,i)=>[...B.map(c=>F(c[i])),...Array.from({length:d},(_,j)=>F(+(i===j)))]);
 for(let j=0;j<d;j++){let k=j;while(k<d&&!A[k][j][0])k++;if(k===d)return null;[A[j],A[k]]=[A[k],A[j]];
 let a=A[j][j];for(let q=j;q<2*d;q++)A[j][q]=div(A[j][q],a);
 for(let i=0;i<d;i++)if(i!==j&&A[i][j][0]){let a=A[i][j];for(let q=j;q<2*d;q++)A[i][q]=sub(A[i][q],mul(a,A[j][q]))}}
 return A.map(r=>r.slice(d));
}
function comp(I,v){return I.map(r=>r.reduce((s,a,j)=>v[j]?add(s,mul(a,F(v[j]))):s,F(0)));}
let rng=0x38a82119;function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0}function shuffle(a){a=a.slice();for(let i=a.length-1;i;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function chooseBasis(V,order,d){const p=101,M=x=>(x%p+p)%p,inv=x=>{let t=1;while(M(t*x)!==1)t++;return t},r=[],ids=[];
 for(const id of order){let v=V[id].map(M);for(const [j,w] of r){let a=v[j];if(a)for(let q=j;q<d;q++)v[q]=M(v[q]-a*w[q])}
 let j=v.findIndex(x=>x!==0);if(j>=0){let a=inv(v[j]);for(let q=j;q<d;q++)v[q]=M(v[q]*a);r.push([j,v]);r.sort((a,b)=>a[0]-b[0]);ids.push(id);if(ids.length===d)return ids}}
 throw Error('basis not acquired');
}
function allComb(a,k){if(!k)return [[]];if(a.length<k)return [];return [...allComb(a.slice(1),k-1).map(t=>[a[0],...t]),...allComb(a.slice(1),k)];}
function checkCore(d,edges){let n=d+edges.length,V=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>i<d?+(i===j):-(+edges[i-d].includes(j))));let checked=0,basis=0,half=0;
 for(const B of allComb([...Array(n).keys()],d)){checked++;let I=inverse(B.map(i=>V[i]));if(!I)continue;basis++;
  for(const v of V){let c=comp(I,v);assert(c.every(a=>a[1]===1n||a[1]===2n),'core halfintegral');half+=c.filter(a=>a[1]===2n).length;}
 }
 return {checked,basis,half};
}
function make(d,edges){let M=edges.length,D=d+6*M,rows=[],V=[],a=[],which=[];
 function label(norm,offset,id){let j=V.length;V.push(norm);a.push(offset);which.push(id);return j}
 const core=Array.from({length:d+M},(_,i)=>Array.from({length:D},(_,j)=>i<d?+(i===j):-(+edges[i-d].includes(j))));
 for(let rep=0;rep<3;rep++)for(let e=0;e<M;e++){let ids=[...edges[e],d+e],r=ids.map(i=>label(core[i],+(i>=d),i));rows.push(r)}
 let high=V.length,p=0,pairs=[];
 for(let i=0;i<d+M;i++){let ids=[...Array(high).keys()].filter(j=>which[j]===i);for(const shift of [0,1])for(let q=0;q<ids.length;q+=3){
  let h=Array(D).fill(0);h[d+p++]=1;let aa=label(h,0,-1),bb=label(h.map((v,j)=>-v-core[i][j]),1-(+(i>=d)),-1);
  pairs.push({i,aa,bb});for(let t=0;t<3;t++)rows.push([ids[(q+t+shift)%ids.length],aa,bb]);
 }}
 assert(p===6*M&&V.length===21*M&&rows.length===V.length,'physical counts');
 let degree=Array(V.length).fill(0),triples=new Set();for(const r of rows){assert(new Set(r).size===3,'proper');let s=r.slice().sort((a,b)=>a-b).join(',');assert(!triples.has(s),'distinct');triples.add(s);for(const i of r)degree[i]++;assert(r.reduce((s,i)=>s+a[i],0)===1,'offset');for(let j=0;j<D;j++)assert(r.reduce((s,i)=>s+V[i][j],0)===0,'normal row')}
 assert(degree.every(x=>x===3),'cubic');
 return {d,M,D,N:V.length,rows,V,a,which,core,high,pairs};
}
let records=[];
for(const [name,d,edges,k,count] of [
 ['K4',4,Array.from({length:4},(_,i)=>Array.from({length:4-i-1},(_,j)=>[i,i+j+1])).flat(),1,16],
 ['K33',6,Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>[i,3+j])).flat(),2,8]
]){
 let C=make(d,edges),stats=[],coreCheck=checkCore(d,edges);
 for(let t=0;t<count+1;t++){
  let ids;
  if(t===count){let roots=name==='K4'?[3,...[[0,1],[0,2],[1,2]].map(e=>d+edges.findIndex(x=>x[0]===e[0]&&x[1]===e[1]))]:[0,...[[0,3],[0,4],[0,5],[1,3],[2,3]].map(e=>d+edges.findIndex(x=>x[0]===e[0]&&x[1]===e[1]))];assert(roots.length===d,'prescribed core basis');let doubles=new Set(roots.map(i=>C.pairs.find(p=>p.i===i).aa));ids=C.pairs.flatMap(p=>doubles.has(p.aa)?[p.aa,p.bb]:[p.aa]);assert(ids.length===C.D,'all private basis with doubles');}else{let order=shuffle([...Array(C.N).keys()]);ids=chooseBasis(C.V,order,C.D);}
  let I=inverse(ids.map(i=>C.V[i]));assert(I,'actual basis');
  let coeff=C.V.map(v=>comp(I,v));assert(coeff.flat().every(a=>a[1]===1n||a[1]===2n),'raw halfintegrality');
  let block=Array.from({length:C.D},(_,i)=>Math.floor(i/k)),primary=[],tail=[],cross=0,cut=F(0),beta=F(0);
  for(let i=0;i<C.N;i++){let mass=Array(Math.ceil(C.D/k)).fill(0n),all=0n;for(let j=0;j<C.D;j++){let a=coeff[i][j],h=abs(2n*a[0]/a[1]);mass[block[j]]+=h;all+=h}
   let b=mass.reduce((x,v,j)=>v>mass[x]?j:x,0),t=all-mass[b];primary.push(b);tail.push(t);
   if(all){let sq=mass.reduce((s,a)=>s+a*a,0n);cut=add(cut,F(3n*(all*all-sq),4n*all));}
  }
  for(let e=0;e<C.M;e++){let clones=[...Array(C.high).keys()].filter(i=>C.which[i]===d+e);assert(clones.length===3,'z clones');let nonlocal=tail[clones[0]]>0n;assert(clones.every(i=>(tail[i]>0n)===nonlocal),'same phase');if(nonlocal){cross++;assert(clones.every(i=>tail[i]>=1n),'off mass')}}
  for(const row of C.rows){let b4=0n;for(const i of row)b4+=tail[i];for(let j=0;j<C.D;j++)b4+=abs(row.filter(i=>primary[i]!==block[j]).reduce((s,i)=>s+2n*coeff[i][j][0]/coeff[i][j][1],0n));beta=add(beta,F(b4,4n))}
  let lower=name==='K4'?C.M-d*(k+1)/2:C.M-d;
  assert(cross>=lower,'localized rank');assert(4n*cut[0]>=9n*BigInt(lower)*cut[1]&&4n*beta[0]>=9n*BigInt(lower)*beta[1],'cut bound');
  if(t===count&&name==='K4')assert(coeff.flat().some(a=>a[1]===2n),'true raw odd cycle halfintegral');stats.push({t,mode:t===count?'prescribed all-private basis with d double pairs':'fixed seed order Gaussian basis',actualBasis:ids,nonlocalEdges:cross,lower,cut:str(cut),beta:str(beta),halfEntries:coeff.flat().filter(a=>a[1]===2n).length});
 }
 records.push({name,d,M:C.M,N:C.N,D:C.D,k,coreCheck,stats});
}
return records;