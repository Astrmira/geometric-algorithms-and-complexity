"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:[],actualCandidateQueries:0,actualPowerChecks:0,closedBoundaryPowers:0,validBankChecks:0,deepFlagChecks:0,insideFixedVarianceChecks:0,insideCrossOrderChecks:0,exteriorExclusiveBankChecks:0,maxOwnerByS:{},integerNetChecks:0,integerTraceHits:0,weightedNetChecks:0,weightedTraceHits:0,nestedChecks:0,planarFlagChecks:0,planarMinLineChecks:0,planarTwoKeyLabels:0,planarOwnerThresholdChecks:0,similitudePowerChecks:0,uniqueAssignedLabels:0,uniqueOwnerBankChecks:0,largeThresholdBudgetChecks:0};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),z0=v(0,0,0),one=q(1),zero=q(0),key=x=>x.map(t=>t.str()).join("|");
function power(x,B){return B.type==="aff"?dot(x,B.n).sub(B.b):B.R2.sub(norm(sub(x,B.c)))}
function hit(f,B){return B.type==="out"?B.closed?f.cmp(0)<=0:f.cmp(0)<0:B.closed?f.cmp(0)>=0:f.cmp(0)>0}
function allBanks(n,s){let A=[];for(let b=1;b<(1<<n);b++){let I=range(n).filter(i=>b>>i&1);if(I.length<=s)A.push(I)}return A}
function make(kind){
 let P=[],IDs=new Map(),L=[],desc=[];
 function line(a,u,T){let order=[];for(let t of T){let p=add(a,scale(u,t)),k=key(p);if(!IDs.has(k)){IDs.set(k,P.length);P.push(p)}order.push(IDs.get(k))}
  L.push(order);desc.push({a,u})
 }
 if(kind==="two-planes"){line(z0,e0,range(13).map(i=>q(-22+i)).concat([zero],range(13).map(i=>q(10+i))));line(z0,e1,range(12).map(i=>q(-12+i,16)).concat([zero],range(12).map(i=>q(i+1,16))));line(z0,e2,range(9).map(i=>q(i,16)))}
 if(kind==="star3"){let T=range(12).map(i=>q(-12+i)).concat([zero],range(12).map(i=>q(i+1)));for(let u of [e0,e1,e2])line(z0,u,T)}
 if(kind==="skew3"){let T=range(23).map(i=>q(i-11));line(z0,e0,T);line(v(0,0,1),e1,T);line(v(0,3,3),e0,T)}
 for(let j=0;j<L.length;j++)A(L[j].join(",")===range(P.length).filter(i=>norm(cross(sub(P[i],desc[j].a),desc[j].u)).eq(0)).sort((i,k)=>dot(P[i],desc[j].u).cmp(dot(P[k],desc[j].u))).join(","),"literal complete actual stock line");
 let Q=[];
 if(kind==="two-planes"){Q.push({type:"in",c:v(0,0,-10000),R2:q(100000485),closed:false});Q.push({type:"in",c:z0,R2:q(1),closed:false})}
 Q.push({type:"in",c:z0,R2:q(10000),closed:false});Q.push({type:"out",c:v(1000,1000,1000),R2:q(1),closed:false});Q.push({type:"aff",n:e0,b:q(-1000),closed:false});
 for(let c of [z0,v(0,0,-1),v(0,2,0),v(0,2,2),v(3,1,0),v(-4,0,0)]){
  let D=P.map(x=>norm(sub(x,c))).sort((a,b)=>a.cmp(b));
  for(let j=0;j<D.length;j+=3)for(let type of ["in","out"])for(let closed of [false,true]){let rr=closed?D[j]:j+1<D.length?D[j].add(D[j+1]).div(2):D[j].add(one);if(rr.cmp(0)>0)Q.push({type,c,R2:rr,closed})}
 }
 for(let n of [e0,e1,e2,v(1,1,1),v(-1,1,-1)]){let D=P.map(x=>dot(x,n)).sort((a,b)=>a.cmp(b));for(let j=0;j<D.length;j+=3)for(let closed of [false,true])Q.push({type:"aff",n,b:closed?D[j]:j+1<D.length?D[j].add(D[j+1]).div(2):D[j].add(one),closed})}
 let T=[],seen=new Set();
 for(let B of Q){let f=P.map(x=>power(x,B)),I=range(P.length).filter(i=>hit(f[i],B)),k=B.type+":"+B.closed+":"+I.join(",");result.actualCandidateQueries++;result.actualPowerChecks+=P.length;result.closedBoundaryPowers+=B.closed?f.filter(v=>v.eq(0)).length:0;if(I.length===0||seen.has(k))continue;seen.add(k);T.push({B,f,I,H:new Set(I)})}
 // Independent similarity reclassification, including exact margin identities.
 let F=[v(q(3,5),q(4,5),0),v(q(-4,5),q(3,5),0),e2],lin=x=>F.reduce((a,u,j)=>add(a,scale(u,x[j])),z0);
 for(let S of [dyad(60),q(1n<<60n)]){
  let a=scale(v(q(13,17),q(-5,11),q(19,23)),S),X=P.map(p=>add(a,scale(lin(p),S)));
  for(let t of T.filter((_,i)=>i%13===0)){
   let B=t.B,BB=B.type==="aff"?{type:B.type,n:lin(B.n),b:B.b.mul(S).add(dot(lin(B.n),a)),closed:B.closed}:{type:B.type,c:add(a,scale(lin(B.c),S)),R2:B.R2.mul(S.pow(2)),closed:B.closed};
   for(let i=0;i<P.length;i++){let ff=power(X[i],BB),sc=B.type==="aff"?S:S.pow(2);A(ff.eq(t.f[i].mul(sc))&&hit(ff,BB)===t.H.has(i),"exact physical similarity power");result.similitudePowerChecks++}
  }
 }
 return {P,L,desc,T}
}
function pPlane(P,I){
 if(I.length<3)return null;let p=P[I[0]],u=sub(P[I[1]],p),n=null;for(let i of I.slice(2)){let a=cross(u,sub(P[i],p));if(!norm(a).eq(0)){n=a;break}}
 if(!n||I.some(i=>!dot(sub(P[i],p),n).eq(0)))return null;
 let I0=range(P.length).filter(i=>dot(sub(P[i],p),n).eq(0));return {key:I0.join(","),p,n,I0}
}
function run(kind){
 let {P,L,desc,T}=make(kind),N=P.length,stats={kind,sites:N,queries:T.length,maxOwner:{}};
 for(let s=1;s<=3;s++){
  let h=s+1,banks=allBanks(L.length,s),BT=T.map(t=>({...t,banks:banks.filter(J=>t.I.every(i=>J.some(j=>L[j].includes(i))))})).filter(t=>t.banks.length);
  for(let t of BT)result.validBankChecks+=t.banks.length;
  for(let type of ["in","out","aff"]){
   let Z=BT.filter(t=>t.B.type===type),G=Array.from({length:L.length},()=>new Set()),owners=Array.from({length:N},()=>new Map());
   let flags=[];
   for(let t of Z)for(let bank of t.banks)for(let j of bank){
    let T=L[j].filter(i=>t.H.has(i));for(let k=h;k<T.length-h;k++){let p=T[k],ff={t,bank,j,side:[T[k-h],T[k+h]]};flags.push({p,...ff});owners[p].set(j,ff);G[j].add(p);result.deepFlagChecks++;
     if(type==="in"){let k0=L[j].indexOf(p),u=L[j][k0-h],v0=L[j][k0+h];A(t.H.has(u)&&t.H.has(v0),"fixed h-th stock neighbors both actual hits");
      let a=sub(P[u],P[p]),b=sub(P[v0],P[p]),V=dot(a,b).neg();A(V.cmp(0)>0&&(t.B.closed?t.f[p].cmp(V)>=0:t.f[p].cmp(V)>0),"exact fixed deep variance inequality");ff.V=V;flags[flags.length-1].V=V;result.insideFixedVarianceChecks++}
    }
   }
   let maxO=Math.max(0,...owners.map(x=>x.size));A(maxO<=s,"deep eligible line owner count <=s");stats.maxOwner[type+":"+s]=maxO;result.maxOwnerByS[s]=Math.max(result.maxOwnerByS[s]||0,maxO);
   for(let p=0;p<N;p++){
    let O=[...owners[p].values()];if(!O.length)continue;
    if(type==="in"){
     let maxV=O.reduce((a,b)=>a.V.cmp(b.V)>=0?a:b);A(O.every(f=>maxV.bank.includes(f.j)),"maximum V witness bank contains all eligible lines");
     for(let f of flags.filter(z=>z.p===p))for(let g of O)if(!f.bank.includes(g.j)){
      let k=L[g.j].indexOf(p),left=L[g.j].slice(k-h,k).find(i=>!f.bank.some(j=>L[j].includes(i))),right=L[g.j].slice(k+1,k+h+1).find(i=>!f.bank.some(j=>L[j].includes(i)));
      A(left!==undefined&&right!==undefined&&!f.t.H.has(left)&&!f.t.H.has(right),"actual off-other-bank first h witnesses");
      let v0=dot(sub(P[left],P[p]),sub(P[right],P[p])).neg();A(v0.cmp(g.V)<=0&&(f.t.B.closed?f.t.f[p].cmp(v0)<0:f.t.f[p].cmp(v0)<=0)&&f.V.cmp(g.V)<0,"literal strict cross variance ordering");result.insideCrossOrderChecks++;
     }
    }else for(let t of Z)if(t.H.has(p))for(let bank of t.banks){A(O.every(f=>bank.includes(f.j)),"exterior/affine every other hit bank contains all eligible lines");result.exteriorExclusiveBankChecks++}
   }
   let own=owners.map(O=>{let F=[...O.values()];return !F.length?-1:type==="in"?F.reduce((a,b)=>a.V.cmp(b.V)<=0?a:b).j:F[0].j});
   for(let p=0;p<N;p++)if(own[p]>=0)result.uniqueAssignedLabels++;
   for(let f of flags){A(own[f.p]>=0&&f.bank.includes(own[f.p]),"unique minimum owner included in every actual deep occurrence bank");result.uniqueOwnerBankChecks++}
   let ordered=L.map((T,j)=>T.filter(i=>own[i]===j)),prev=null;
   A(ordered.reduce((a,b)=>a+b.length,0)<=N,"unique disjoint owner membership");
   for(let k=1;k<=N;k++){
    let net=new Set(),nested=new Set(),threshold=2*s*h;
    if(k<=threshold)for(let i=0;i<N;i++){net.add(i);nested.add(i)}else{
      let t=Math.ceil((k-threshold)/((type==="out"?2:1)*s)),d=1;while(2*d<=t)d*=2;
      for(let O of ordered)O.forEach((i,j)=>{if((j+1)%t===0)net.add(i);if((j+1)%d===0)nested.add(i)});A(net.size*t<=N&&nested.size*d<=N,"exact sharp unique owner spacing budget");if(k>=4*s*h){A(net.size*k<=(type==="out"?4:2)*s*N,"O(s N/k) large threshold actual count");result.largeThresholdBudgetChecks++}
    }
    A(net.size*k<=4*s*h*N&&nested.size*k<=8*s*h*N,"uniform small-threshold or large-threshold owner budget");
    if(prev){A([...nested].every(i=>prev.has(i)),"actual nested owner nets");result.nestedChecks++}prev=nested;
    for(let t of Z)if(t.I.length>=k){A(t.I.some(i=>net.has(i))&&t.I.some(i=>nested.has(i)),"actual all-sparse-line union net");result.integerTraceHits++}result.integerNetChecks++;
   }
   let w=P.map((_,i)=>(i*7+3)%11),W=w.reduce((a,b)=>a+b,0);
   for(let r=1;r<=W;r++){
    let net=new Set();for(let i=0;i<N;i++)if(w[i]*4*s*h>=r)net.add(i);
    let fac=(type==="out"?4:2)*s;
    for(let O of ordered){let a=0;for(let i of O){a+=w[i];if(fac*a>=r){net.add(i);a=0}}}
    A(net.size*r<=(4*s*h+4*s)*W,"weighted heavy-label plus unique interval marks budget");
    for(let t of Z)if(t.I.reduce((a,i)=>a+w[i],0)>=r){A(t.I.some(i=>net.has(i)),"weighted actual full sparse-line union hit");result.weightedTraceHits++}result.weightedNetChecks++;
   }
  }
 }
 // All genuine full planar traces, choose only actual line banks lying in that plane.
 for(let type of ["in","out","aff"]){
  let Z=T.filter(t=>t.B.type===type).map(t=>({...t,pl:pPlane(P,t.I)})).filter(t=>t.pl).map(t=>({...t,banks:allBanks(L.length,L.length).filter(J=>J.every(j=>dot(sub(desc[j].a,t.pl.p),t.pl.n).eq(0)&&dot(desc[j].u,t.pl.n).eq(0))&&t.I.every(i=>J.some(j=>L[j].includes(i))))})).filter(t=>t.banks.length);
  let Pflags=Array.from({length:N},()=>new Map());
  for(let t of Z)for(let bank of t.banks)for(let j of bank){let I=L[j].filter(i=>t.H.has(i));for(let p of I.slice(1,-1)){
   let k=L[j].indexOf(p),V=dot(sub(P[L[j][k-1]],P[p]),sub(P[L[j][k+1]],P[p])).neg();
   if(type==="in")A(t.H.has(L[j][k-1])&&t.H.has(L[j][k+1])&&(t.B.closed?t.f[p].cmp(V)>=0:t.f[p].cmp(V)>0),"actual planar nearest variance");
   Pflags[p].set(t.pl.key+";"+j,{t,j,V});result.planarFlagChecks++;
  }}
  let keySets=Array.from({length:N},()=>new Set());
  for(let p=0;p<N;p++){
   let F=[...Pflags[p].values()];if(!F.length)continue;
   if(type==="in"){
    let l0=F.reduce((a,b)=>a.V.cmp(b.V)<=0?a:b).j,other=new Set();
    for(let f of F){A(dot(sub(desc[l0].a,f.t.pl.p),f.t.pl.n).eq(0)&&dot(desc[l0].u,f.t.pl.n).eq(0),"actual min variance line in every flagged plane");result.planarMinLineChecks++;if(f.j!==l0)other.add(f.t.pl.key)}
    A(other.size<=1,"at most one noncommon-line plane owner");keySets[p].add("L"+l0);for(let H of other)keySets[p].add("H"+H);if(other.size===1)result.planarTwoKeyLabels++;
   }else{
    let lines=[...new Set(F.map(x=>x.j))];if(lines.length===1)keySets[p].add("L"+lines[0]);else{let H=new Set(F.map(f=>f.t.pl.key));A(H.size===1,"exterior/affine planar single plane owner");keySets[p].add("H"+F[0].t.pl.key)}
   }
   A(F.every(f=>keySets[p].has("L"+f.j)||keySets[p].has("H"+f.t.pl.key)),"actual planar flag covered by <=2 keys");
  }
  for(let t of Z){
   let bank=t.banks.slice().sort((a,b)=>a.length-b.length)[0],s=bank.length,deep=new Map();
   for(let j of bank){let I=L[j].filter(i=>t.H.has(i));for(let p of I.slice(1,-1))if(!deep.has(p))deep.set(p,j)}
   A(deep.size>=t.I.length-2*s,"actual planar endpoint loss");
   let Hcount=0,Lcount=Array(L.length).fill(0);
   for(let [p,j] of deep){if(keySets[p].has("H"+t.pl.key))Hcount++;else{A(keySets[p].has("L"+j),"actual shared plane or line owner");Lcount[j]++}}
   if(t.I.length>=4*s){let k=t.I.length;A(Hcount*4>=k||Math.max(...Lcount)*4*s>=k,"actual plane or one line threshold split");result.planarOwnerThresholdChecks++}
  }
 }
 if(kind==="two-planes")A(result.planarTwoKeyLabels>=1,"actual genuine two-plane label requires two keys");
 if(kind==="star3")A(stats.maxOwner["in:3"]===3&&stats.maxOwner["out:3"]===3&&stats.maxOwner["aff:3"]===3,"sharp s=3 owner multiplicity");
 result.banks.push(stats);
}
for(let kind of ["two-planes","star3","skew3"])run(kind);
text(JSON.stringify(result,null,2));
