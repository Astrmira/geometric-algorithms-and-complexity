'use strict';

const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function pop(x){let t=0;for(;x;x&=x-1)t++;return t}
function matchings(L){if(!L.length)return [[]];let R=[];for(let j=1;j<L.length;j+=2)for(let A of matchings(L.slice(1,j)))for(let B of matchings(L.slice(j+1)))R.push([[L[0],L[j]],...A,...B]);return R}
function productsCone(n,Y,C,D,pf){
 let L=Array.from({length:n},(_,i)=>i).filter(i=>D>>i&1);let rows=[];for(let a=D;;a=(a-1)&D){if(!(a>>L[0]&1)&&!(pop(C|a)%2)){let b=D^a,p=pf(C|a)*pf(C|b);rows.push({a,b,p})}if(!a)break}
 let G=[];let all=0;for(let M of matchings(L))for(let v=0;v<1<<M.length;v++){
  if((pop(v)%2)!==(pop(C)%2))continue; // xor endpoint colors sum parity = |C|; v=diff
  all++;let inds=rows.map((r,j)=>M.every(([u,w],i)=>(((r.a>>u)^(r.a>>w))&1)===(v>>i&1))?j:-1).filter(j=>j>=0);
  // Each row orientation and its complement represented once.
  ck(inds.length===2**(M.length-1));if(inds.some(j=>rows[j].p===0))continue;G.push({M,v,inds})
 }
 return {C,D,rows,G,all};
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n);if(b<0n){a=-a;b=-b}let c=gcd(a,b);return[a/c,b/c]}
function sub(a,b){return f(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}function mul(a,b){return f(a[0]*b[0],a[1]*b[1])}function div(a,b){return f(a[0]*b[1],a[1]*b[0])}
function solveCone(q){let {rows,G}=q, nr=rows.length, nc=G.length;
 for(let m=0;m<1<<nc;m++){let I=G.map((_,i)=>i).filter(i=>m>>i&1),k=I.length;
  let A=rows.map((r,j)=>I.map(i=>f(+G[i].inds.includes(j))).concat([f(r.p)]));let rank=0,bad=false;
  for(let i=0;i<k;i++){let s=A.findIndex((r,j)=>j>=rank&&r[i][0]!==0n);if(s<0){bad=true;break}[A[s],A[rank]]=[A[rank],A[s]];let p=A[rank][i];A[rank]=A[rank].map(x=>div(x,p));for(let j=0;j<nr;j++)if(j!==rank&&A[j][i][0]!==0n){let c=A[j][i];A[j]=A[j].map((x,l)=>sub(x,mul(c,A[rank][l])))}rank++}
  if(bad||A.slice(rank).some(r=>r[k][0]!==0n)||A.slice(0,k).some(r=>r[k][0]<0n))continue;
  let w=G.map(()=>f(0));I.forEach((i,j)=>w[i]=A[j][k]);for(let j=0;j<nr;j++){let z=f(rows[j].p);for(let i=0;i<nc;i++)if(G[i].inds.includes(j))z=sub(z,w[i]);ck(z[0]===0n)}
  return w.map(x=>x.join('/'));
 }return null;
}

function directedCounterRotation(n,G,verifyRotation=true,learn=false){
 let {E,C,L,sign}=G,pairs=[],D=[],R=new Map,arms=new Map,oldFans=Array.from({length:n},()=>[]);let h=C.length;
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]}));if(!Q.length)Q.push({v:n+h++,s:0});
  let Z=[{v:a,s:0},...Q,{v:b,s:1}];oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 let N=n+h,lookup=new Map,key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let e of D){let [a,p,b,q]=e,k=key(a,b);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]};
 const port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[],self=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(!learn&&got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i===j)self.push(i);if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned,self}
}
const STOCK={"n":6,"E":[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,4],[2,3],[2,4],[2,5],[3,4],[4,5]],"C":[[1,6],[2,6],[2,8],[2,9],[3,9],[6,9]],"opts":[[0,1],[1],[0,1],[0],[0,1],[1]],"L":[[],[0],[1,3,2],[4],[],[],[0,1,5],[],[2],[3,5,4],[],[]]};

function maskList(m,n=6){return Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1)}
function demand(a,b){return a!==b&&!(a%2&&b%2)}
function hPM(S){if(!S.length)return true;return S.slice(1).some((v,i)=>demand(S[0],v)&&hPM(S.filter((_,j)=>j!==0&&j!==i+1)))}
function det(A){if(!A.length)return 1n;return A[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n)}
function pfMatrix(A,m,memo){if(memo.has(m))return memo.get(m);let L=maskList(m,A.length),a=L[0],p=0n;for(let j=1;j<L.length;j++)p+=(j%2?1n:-1n)*A[a][L[j]]*pfMatrix(A,m^(1<<a)^(1<<L[j]),memo);memo.set(m,p);return p}
function physicalCheck(w,n=6){
 let N=n+2*w.hidden,em=Array(N).fill(0n),O=new Map,from=(a,s)=>a<n?a:n+2*(a-n)+s;
 const literal=(a,s)=>a<n?'o'+a:'h'+a+':'+s,bar=x=>x[0]==='o'?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 function und(a,b){ck(a!==b);ck(!(em[a]>>BigInt(b)&1n));em[a]|=1n<<BigInt(b);em[b]|=1n<<BigInt(a)}
 function arc(a,b){let L=O.get(a)||[];L.push(b);O.set(a,L)}
 for(let [a,s,b,t]of w.D){ck(a>=n||b>=n,'old-old comparison');und(from(a,s),from(b,t));let u=literal(a,s),v=literal(b,t);arc(u,bar(v));arc(v,bar(u))}
 for(let a=0;a<w.hidden;a++)und(n+2*a,n+2*a+1);
 // Independently verify that actual non-boundary rotation edges equal precisely those
 // in the counted hidden/old graph, and all old vertices occur on unique exterior cycle.
 let oldBoundary=Array.from({length:n},(_,i)=>['o'+i,'o'+(n+w.hidden+i)]).flat(),outer=new Set(oldBoundary),vertex=x=>x.startsWith('o')?+x.slice(1):from(+x.slice(1).split(':')[0],+x.at(-1));let bd=new Set(oldBoundary.filter((_,i)=>i%2));let E=0;
 for(let [x,L]of Object.entries(w.rot))for(let y of L){ck(w.rot[y].includes(x));if(bd.has(x)||bd.has(y)){ck(outer.has(x)&&outer.has(y));continue}let a=vertex(x),b=vertex(y);ck((em[a]>>BigInt(b)&1n)!==0n,'rotation wire');E++}ck(E===2*(w.D.length+w.hidden));
 let outside=oldBoundary.map((x,i)=>[x,oldBoundary[(i+1)%oldBoundary.length]]);
 let darts=Object.values(w.rot).reduce((s,L)=>s+L.length,0),seen=new Set(),faceCount=0,outerFace=0;
 for(let [u,L]of Object.entries(w.rot))for(let v of L){let key=u+'>'+v;if(seen.has(key))continue;let a=u,b=v,F=[];do{let k=a+'>'+b;ck(!seen.has(k));seen.add(k);F.push(a);let Q=w.rot[b],c=Q[(Q.indexOf(a)+1)%Q.length];a=b;b=c}while(a+'>'+b!==key);
  faceCount++;if(F.length===oldBoundary.length&&F.every(x=>outer.has(x)))outerFace++
 }ck(seen.size===darts&&Object.keys(w.rot).length-darts/2+faceCount===2&&outerFace===1);
 let self=[],selfPaths={},reaches=0;for(let a=0;a<n;a++){let S='o'+a,Q=[S],P=new Map([[S,null]]);for(let i=0;i<Q.length;i++)for(let y of O.get(Q[i])||[])if(!P.has(y)){P.set(y,Q[i]);Q.push(y)}
  for(let b=0;b<n;b++){let z='z'+b,got=P.has(z);if(a!==b){ck(got===demand(a,b),'offdiagonal');reaches+=+got}else if(got){self.push(a);let R=[];for(let x=z;x!==null;x=P.get(x))R.push(x);selfPaths[a]=R.reverse()}}
 }ck(self.length>0);
 // Exact independent matching count on the graph itself, no literal/normal-form assumption.
 let hidden=((1n<<BigInt(N))-1n)^((1n<<BigInt(n))-1n),memo=new Map([[0n,1n]]);
 function F(m){if(memo.has(m))return memo.get(m);let a=-1,L=[];for(let i=0;i<N;i++)if(m>>BigInt(i)&1n){let Q=[];for(let j=0;j<N;j++)if((m&em[i])>>BigInt(j)&1n)Q.push(j);if(a<0||Q.length<L.length){a=i;L=Q;if(L.length<2)break}}
  let t=0n;for(let b of L)t+=F(m^(1n<<BigInt(a))^(1n<<BigInt(b)));memo.set(m,t);return t}
 let Z=new Map();for(let m=0;m<1<<n;m++)if(!(pop(m)%2)){let t=F(hidden|BigInt(m));ck((t>0n)===hPM(maskList(m)),'full even PM support');Z.set(m,t)}
 return {Z,states:memo.size,self,selfPaths,reaches,darts,faces:faceCount}
}
function atlasCheck(Z,n=6){let z0=Z.get(0),Y=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>a===b?0n:Z.get((1<<a)|(1<<b)))),memo=new Map([[0,1n]]);
 let pf=0,charts=0,bases=0,positive=0,zero=0;
 for(let [m,z]of Z)if(m){let p=pfMatrix(Y,m,memo);ck(p===z*z0**BigInt(pop(m)/2-1),'Pf signature');pf++}
 for(let A=0;A<1<<n;A++){let L=maskList(A);if(L.some(a=>L.some(b=>demand(a,b))))continue;charts++;let X=L.map(a=>Array.from({length:n},(_,b)=>A>>b&1?(a===b?z0:0n):(-1n)**BigInt(L.filter(c=>Math.min(a,b)<c&&c<Math.max(a,b)).length)*Y[a][b]));
  for(let J=0;J<1<<n;J++)if(pop(J)===L.length){let d=det(X.map(r=>maskList(J).map(b=>r[b]))),w=Z.get(A^J);ck(L.length?d===w*z0**BigInt(L.length-1):d===1n);ck(d>=0n);bases++;positive+=+(d>0n);zero+=+(d===0n)}
 }
 return{pf,charts,bases,positive,zero};
}
function weightedCones(Z,n=6){let st={profiles:0,rows:0,allZero:0,allCols:0,goodCols:0,positiveCoeffs:0,denominators:{},full:null};for(let D=1;D<1<<n;D++)if(!(pop(D)%2))for(let C=((1<<n)-1)^D;;C=(C-1)&(((1<<n)-1)^D)){
  let q=productsCone(n,null,C,D,m=>Number(Z.get(m))),w=solveCone(q);ck(w!==null,'weighted two-color cone');st.profiles++;st.rows+=q.rows.length;st.allZero+=+q.rows.every(r=>!r.p);st.allCols+=q.all;st.goodCols+=q.G.length;
  for(let v of w){if(v==='0/1')continue;st.positiveCoeffs++;let k=v.split('/')[1];st.denominators[k]=(st.denominators[k]||0)+1}if(D===63)st.full={w,columns:q.G.map(({M,v})=>[M,v]),rows:q.rows};if(!C)break;
 }return st;
}
function main(){
 let W=[],first=null;function go(i,sign){if(i<STOCK.C.length){for(let x of STOCK.opts[i])go(i+1,sign.concat(x));return}let w=directedCounterRotation(6,{...STOCK,sign},true,true),r=physicalCheck(w),A=atlasCheck(r.Z),Q=weightedCones(r.Z);
  ck(w.self.join()===r.self.join());let z=Array.from(r.Z,([m,t])=>[m,t.toString()]);
  W.push({sign,paid:w.hidden,wires:w.D.length,darts:r.darts,faces:r.faces,self:r.self,selfPaths:r.selfPaths,offdiag:r.reaches,PMstates:r.states,Z:z,atlas:A,weightedCones:Q});if(!first)first={comparisonRecords:w.D,rotation:w.rot,matching:Array.from({length:w.hidden},(_,i)=>['h'+(6+i)+':0','h'+(6+i)+':1'])};
 }go(0,[]);
 let Y=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>BigInt(i===j||i%2&&j%2?0:i%2!==j%2&&Math.abs(i-j)!==3?2:1))),S=new Map([[0,1n]]),memo=new Map([[0,1n]]);
 for(let m=1;m<64;m++)if(!(pop(m)%2)){let p=pfMatrix(Y,m,memo);ck((p>0n)===hPM(maskList(m)));ck(p>=0n);S.set(m,p)}
 return{stock:STOCK,actual:W,firstPhysical:first,simple:{Y:Y.map(r=>r.map(String)),signature:Array.from(S,([m,x])=>[m,String(x)]),atlas:atlasCheck(S),weightedCones:weightedCones(S)}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(main()));
