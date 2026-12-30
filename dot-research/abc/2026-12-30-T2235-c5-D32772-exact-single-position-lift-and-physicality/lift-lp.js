
function boxLiteralState(C,B){let A=new Int8Array(C.balls.length),O=A.slice(),H=new Int8Array(C.half.length);
for(let [i,{c,d,R}] of C.balls.entries()){let mn=0n,mx=0n;for(let j=0;j<3;j++){let a=d*B.L[j]-c[j]*B.d,b=d*B.H[j]-c[j]*B.d;mn+=a>0n?a*a:b<0n?b*b:0n;mx+=a*a>b*b?a*a:b*b;}let r=R*B.d*B.d;A[i]=mn>=r?-1:mx<r?1:0;O[i]=mx<=r?-1:mn>r?1:0;}
for(let [i,h] of C.half.entries()){let v=h.v.map(x=>x*BigInt(h.sign)),mx=v.reduce((s,a,j)=>s+a*((a>0n?B.H[j]:B.L[j])-C.P[h.w][j]*B.d),0n),mn=v.reduce((s,a,j)=>s+a*((a>0n?B.L[j]:B.H[j])-C.P[h.w][j]*B.d),0n);H[i]=mx<=0n?-1:mn>0n?1:0;}return {A,O,H};}
function activeClauses(C,cl,B){let S=boxLiteralState(C,B),out=[],seen=new Set;for(let q of cl){let sat=false,L=[];for(let l of q.L){let j=Math.abs(l)-1,s=j<C.balls.length?(l>0?S.A[j]:S.O[j]):S.H[j-C.balls.length];if(s===1){sat=true;break;}if(s===0)L.push(l);}if(!sat){let k=L.join(',');if(!seen.has(k)){seen.add(k);out.push(L);}}}out.sort((a,b)=>a.length-b.length);let min=[];for(let q of out)if(!min.some(p=>p.every(l=>q.includes(l))))min.push(q);return min;}
function arDet3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);}
function rowNorm(n,b){let g=n.concat(b).reduce(gcd,0n);assert(g,'zero row');return {n:n.map(x=>x/g),b:b/g};}
function val(row,v){return row.b*v.d-dot(row.n,v.p);}
function vNorm(p,d){assert(d>0n,'den');let g=p.concat(d).reduce(gcd,0n);return {p:p.map(x=>x/g),d:d/g};}
function liftedBox(C,B){let W=B.H.map((x,j)=>x-B.L[j]),M=B.L.map((x,j)=>x+B.H[j]),D=2n*B.d,Q=W.map(x=>x*x),N=Q.reduce((s,x)=>s+x,0n);assert(N>0n,'box width');let rows=[],V=[],seen=new Set,cache=new Map;
for(let j=0;j<3;j++)for(let s of [-1n,1n])rows.push(rowNorm([0,1,2,3].map(i=>i===j?s:0n),1n));rows.push(rowNorm([0n,0n,0n,1n],1n));
for(let a of [-1n,0n,1n])for(let b of [-1n,0n,1n])for(let c of [-1n,0n,1n]){let t=[a,b,c];rows.push(rowNorm(t.map((x,j)=>2n*x*Q[j]).concat(-N),t.reduce((s,x,j)=>s+x*x*Q[j],0n)));}
function add(v){let k=v.p.concat(v.d).join(',');if(seen.has(k))return;seen.add(k);v.A=rows.map((r,i)=>val(r,v)===0n?i:-1).filter(i=>i>=0);assert(rows.every(r=>val(r,v)>=0n),'base');V.push(v);}
for(let a of [-2n,-1n,1n,2n])for(let b of [-2n,-1n,1n,2n])for(let c of [-2n,-1n,1n,2n]){let t=[a,b,c],q=t.reduce((s,x,j)=>s+((x===2n||x===-2n)?Q[j]:0n),0n);add(vNorm(t.map(x=>x*N).concat(2n*q),2n*N));}
for(let a of [-1n,1n])for(let b of [-1n,1n])for(let c of [-1n,1n])add(vNorm([a,b,c,1n],1n));
function literal(l){if(cache.has(l))return cache.get(l);let j=Math.abs(l)-1,row;if(j<C.balls.length){let {c,d,R}=C.balls[j],x=M.map((v,i)=>d*v-c[i]*D),s=l>0?1n:-1n;row=rowNorm(x.map((v,i)=>s*2n*d*v*W[i]).concat(s*d*d*N),s*(R*D*D-dot(x,x)));}else{let h=C.half[j-C.balls.length],v=h.v.map(x=>BigInt(h.sign)*x);row=rowNorm(v.map((x,i)=>-x*W[i]).concat(0n),dot(v,M.map((x,i)=>x-D*C.P[h.w][i])));}
let id=rows.length;rows.push(row);cache.set(l,id);return id;}
return {rows,V,literal};}
function clipPoly(V,rows,k,strict,rankCache,stats){let R=rows[k],inside=[],outside=[],newV=[],seen=new Set;
function add(v){let key=v.p.concat(v.d).join(',');if(!seen.has(key)){seen.add(key);newV.push(v);}}
for(let v of V){let r=val(R,v);stats.signs++;if(r<0n)outside.push({v,r});else{if(!r){let u={...v,A:[...v.A,k]};add(u);}else add(v);inside.push({v,r});}}
if(!inside.length)return [];
function rank3(I){if(I.length<3)return false;let key=I.join(',');if(rankCache.has(key))return rankCache.get(key);let yes=false;outer:for(let J of comb(I.length,3)){let T=J.map(j=>rows[I[j]].n);for(let q of comb(4,3))if(arDet3(...T.map(v=>q.map(i=>v[i])))){yes=true;break outer;}}rankCache.set(key,yes);stats.ranks++;return yes;}
for(let a of inside)if(a.r>0n)for(let b of outside){stats.pairs++;let I=a.v.A.filter(i=>b.v.A.includes(i));if(!rank3(I))continue;let p=a.v.p.map((x,i)=>x*(-b.r)+b.v.p[i]*a.r),d=a.v.d*(-b.r)+b.v.d*a.r,v=vNorm(p,d);v.A=I.concat(k);assert(val(R,v)===0n,'clip');for(let j of strict)assert(val(rows[j],v)>=0n,'strict old');add(v);stats.newVerts++;}
for(let j of strict.concat(k))if(!newV.some(v=>val(rows[j],v)>0n))return [];
return newV;}
function relaxCNF(C,cl,B,cap=400){let clauses=activeClauses(C,cl,B),P=liftedBox(C,B),rows=P.rows,L=clauses.map(A=>A.map(P.literal)),rankCache=new Map,stats={nodes:0,signs:0,pairs:0,ranks:0,newVerts:0,maxV:P.V.length},witness=null;
function go(V,active,strict){if(++stats.nodes>cap)return 'unknown';stats.maxV=Math.max(stats.maxV,V.length);let best=null,remaining=[];
for(let A of active){let L=[],sat=false;for(let j of A){let pos=false,all=true;for(let v of V){let q=val(rows[j],v);stats.signs++;if(q>0n)pos=true;else all=false;}if(all){sat=true;break;}if(pos)L.push(j);}if(sat)continue;if(!L.length)return false;remaining.push(L);if(!best||L.length<best.length)best=L;}
if(!best){witness=V[0].p.concat(V[0].d).map(String);return true;}
let unknown=false;for(let j of best){let U=clipPoly(V,rows,j,strict,rankCache,stats);if(!U.length)continue;let r=go(U,remaining.filter(A=>A!==best),strict.concat(j));if(r===true)return true;if(r==='unknown')unknown=true;}return unknown?'unknown':false;}
let r=go(P.V,L,[]);return {r,stats,witness,clauses:clauses.length};}
function allLift(R,cap=400){let C=exactInsertionInventory(R.P),cl=formulaClauses(C),out=[],bad=[],possible=[],unknown=[];for(let [i,p] of R.live.entries()){let r=relaxCNF(C,cl,exactBox(R.root,p),cap);out.push({i,r:r.r,stats:r.stats,clauses:r.clauses});(r.r===false?bad:r.r===true?possible:unknown).push(i);}return {out,bad,possible,unknown};}
