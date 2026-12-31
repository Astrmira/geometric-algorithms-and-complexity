function main(){
let stats={asserts:0,boxCases:0,infeasible:0,rootUnchanged:0,sphere:0,sphereFixed:0,sphereLinearCorner:0,spherePositiveRoot:0,sphereNegativeDP:0,sweepIntervals:0,rootCandidates:0,plateauCandidates:0,dpStates:0,dpTransitions:0,negativeVertexEnumerations:0,positiveActiveEnumerations:0,positiveActiveValid:0,randomFeasibleSamples:0,negativeHighGridBanks:0,negativeFractionalDeficits:0,actualStockCases:0,actualScoreChecks:0,strictUpperBox:0,strictUpperSeparateTail:0,maxDPSpan:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,sq=a=>mu(a,a),neg=a=>R(-a[0],a[1]),max=(a,b)=>rc(a,b)>=0?a:b,min=(a,b)=>rc(a,b)<=0?a:b,sum=a=>a.reduce(ad,R(0)),norm=a=>sum(a.map(sq)),dot=(a,b)=>sum(a.map((z,i)=>mu(z,b[i]))),N=x=>Number(x[0])/Number(x[1]),ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
const Z=R(0),O=R(1),clip=(x,l,u)=>min(u,max(l,x));
function cmpVal(a,b){
 // sign of (a.c+sqrt(a.r))-(b.c+sqrt(b.r)), exact.
 let d=su(b.c,a.c);if(d[0]<0n)return -cmpVal(b,a);if(!d[0])return rc(a.r,b.r);
 let g=su(su(a.r,b.r),sq(d));if(g[0]<0n)return -1;return rc(sq(g),mu(R(4),mu(sq(d),b.r)))
}
function ratioCmp(a,L,b){// a/sqrt(L) vs b
 let sa=cmp(a[0],0n),sb=cmp(b[0],0n);if(sa!==sb)return cmp(sa,sb);if(!sa)return 0;let z=rc(sq(a),mu(sq(b),L));return sa>0?z:-z
}
function breaks(w,l,h){let b=[];for(let i=0;i<w.length;i++)for(let v of [l[i],h[i]])if(v[0]){let z=dv(w[i],v);if(z[0]>0n)b.push(z)}
 b.sort(rc);return b.filter((z,i)=>!i||rc(b[i-1],z)!==0)
}
function representatives(B){let out=[];for(let j=0;j<=B.length;j++){let lo=j?B[j-1]:Z,hi=j<B.length?B[j]:null,m=hi?dv(ad(lo,hi),R(2)):ad(lo,O);out.push({lo,hi,m})}return out}
function classify(w,l,h,t){return w.map((a,i)=>{let x=dv(a,t);return rc(x,l[i])<0?-1:rc(x,h[i])>0?1:0})}
function valid(w,l,h,status,L2){return w.every((a,i)=>{let q=ratioCmp(a,L2,l[i]),r=ratioCmp(a,L2,h[i]);return status[i]===-1?q<=0:status[i]===1?r>=0:q>=0&&r<=0})}
function coeff(w,l,h,status){let C=Z,Q=Z,S=Z;for(let i=0;i<w.length;i++){if(!status[i])Q=ad(Q,sq(w[i]));else{let t=status[i]<0?l[i]:h[i];C=ad(C,sq(t));S=ad(S,mu(w[i],t))}}return{C,Q,S}}
function activeCandidate(w,l,h,r2,status,window){
 let {C,Q,S}=coeff(w,l,h,status),a=ad(Q,r2),b=su(O,C),L2;
 if(a[0]>0n&&b[0]>0n)L2=dv(a,b);
 else if(!a[0]&&!b[0]&&window)L2=sq(window.m);else return null;
 if(window&&(rc(L2,sq(window.lo))<0||window.hi&&rc(L2,sq(window.hi))>0))return null;
 if(!valid(w,l,h,status,L2))return null;
 if(rc(ad(C,dv(Q,L2)),su(O,dv(r2,L2)))!==0)return null;
 return{val:{c:S,r:mu(a,b)},L2,status,plateau:!a[0]&&!b[0]}
}
function solve(w,l,h,r2){
 let m=w.length,z0=w.map((_,i)=>clip(Z,l[i],h[i])),c0=norm(z0);
 if(rc(c0,O)>0)return{type:"infeasible"};
 if(rc(c0,O)===0)return{type:"boundary",val:{c:dot(w,z0),r:Z},z0};
 let corner=w.map((v,i)=>v[0]>0n?h[i]:v[0]<0n?l[i]:z0[i]);
 if(!r2[0]&&rc(norm(corner),O)<=0)return{type:"corner",val:{c:dot(w,corner),r:Z},corner};
 let B=breaks(w,l,h),P=representatives(B),result=null;
 for(let q of P){stats.sweepIntervals++;let st=classify(w,l,h,q.m),z=activeCandidate(w,l,h,r2,st,q);if(z){stats.rootCandidates++;if(z.plateau)stats.plateauCandidates++;if(result)ass(cmpVal(result.val,z.val)===0,"sweep found different optima");else result=z}}
 ass(!!result,"no scalar root");return{type:result.plateau?"plateau":"root",...result}
}

function F(c=Z,terms=[]){return{c,terms:terms.filter(x=>x[0][0]!==0n&&x[1][0]!==0n)}}
function fromV(v){return F(v.c,[[O,v.r]])}
function plus(x,y){return F(ad(x.c,y.c),x.terms.concat(y.terms))}
function minus(x,y){return F(su(x.c,y.c),x.terms.concat(y.terms.map(([a,b])=>[neg(a),b])))}
// Exact sign in a formal multiquadratic representation. Dependent
// radicands are allowed: each step compares the true real values.
function signAlgebra(v){
 let rad=v.terms.map(x=>x[1]),N=rad.length,A=Array(1<<N).fill(Z);A[0]=v.c;v.terms.forEach(([x],j)=>A[1<<j]=x);
 function mult(a,b,n){let z=Array(1<<n).fill(Z);for(let i=0;i<a.length;i++)if(a[i][0])for(let j=0;j<b.length;j++)if(b[j][0]){let c=mu(a[i],b[j]),both=i&j;for(let k=0;k<n;k++)if(both&(1<<k))c=mu(c,rad[k]);z[i^j]=ad(z[i^j],c)}return z}
 function sign(a,n){if(!n)return cmp(a[0][0],0n);let h=1<<(n-1),x=a.slice(0,h),y=a.slice(h),s=sign(x,n-1),t=sign(y,n-1);if(!rad[n-1][0])return s;if(!s)return t;if(!t||s===t)return s;let aa=mult(x,x,n-1),bb=mult(y,y,n-1),delta=aa.map((z,i)=>su(z,mu(rad[n-1],bb[i])));return s*sign(delta,n-1)}
 return sign(A,N)
}
const compare=(a,b)=>signAlgebra(minus(a,b));
function sphereCandidate(w,l,h,rad2,st,window){
 let {C,Q,S}=coeff(w,l,h,st),a=Q,b=su(rad2,C),L2;
 if(a[0]>0n&&b[0]>0n)L2=dv(a,b);else if(!a[0]&&!b[0]&&window)L2=sq(window.m);else return null;
 if(window&&(rc(L2,sq(window.lo))<0||window.hi&&rc(L2,sq(window.hi))>0))return null;
 if(!valid(w,l,h,st,L2)||rc(ad(C,dv(Q,L2)),rad2)!==0)return null;
 return{c:S,r:mu(a,b),L2,st:st.slice()}
}
function spherePositive(w,l,h,rho2){
 let B=breaks(w,l,h),P=representatives(B),ans=null;
 for(let win of P){let st=classify(w,l,h,win.m),v=sphereCandidate(w,l,h,rho2,st,win);if(v){if(ans)ass(cmpVal(v,ans)===0,"positive sweep inconsistent");else ans=v}}
 ass(!!ans,"sphere positive no clip root");
 // Independent exhaustive active statuses, including plateau roots.
 let st=Array(w.length),ct=0;
 function go(i){if(i===st.length){stats.positiveActiveEnumerations++;let v=sphereCandidate(w,l,h,rho2,st,null);if(!v){let z=coeff(w,l,h,st);if(!z.Q[0]&&rc(z.C,rho2)===0)for(let win of P){v=sphereCandidate(w,l,h,rho2,st,win);if(v)break}}if(v){ass(cmpVal(v,ans)===0,"independent positive KKT differs");stats.positiveActiveValid++;ct++}return}for(let x of [-1,0,1]){st[i]=x;go(i+1)}}go(0);ass(ct>0,"no positive active code");return fromV(ans)
}
function negDP(w,l,h,rho2,G,corner){
 let H=mu(su(rho2,norm(corner)),R(G*G)),limit=Number(H[0]/H[1]),ids=w.map((x,i)=>i).filter(i=>w[i][0]<0n&&rc(l[i],h[i])<0),
 C=ids.map(i=>Number(mu(su(sq(h[i]),sq(l[i])),R(G*G))[0]/mu(su(sq(h[i]),sq(l[i])),R(G*G))[1])),cost=ids.map(i=>mu(neg(w[i]),su(h[i],l[i]))),base=dot(w,corner),best=null;
 if(H[0]%H[1]!==0n)stats.negativeFractionalDeficits++;ass(H[0]>0n&&ids.length>0&&C.every(c=>c>0),"bad negative deficit");ass(rc(R(C.reduce((s,x)=>s+x,0)),H)>=0,"negative deficit infeasible");stats.maxDPSpan=Math.max(stats.maxDPSpan,limit+1);
 function evalPartial(j,s,c){if(!c)return null;let r=su(H,R(s));if(r[0]<0n||rc(r,R(C[j]))>0)return null;let i=ids[j],a=neg(w[i]),x=ad(sq(l[i]),dv(r,R(G*G)));return{c:su(c,mu(a,l[i])),r:mu(sq(a),x),j,s}}
 for(let j=0;j<ids.length;j++){
  let dp=Array(limit+1).fill(null);dp[0]=Z;stats.dpStates+=limit+1;
  for(let k=0;k<ids.length;k++)if(k!==j)for(let s=limit-C[k];s>=0;s--)if(dp[s]!==null){let z=ad(dp[s],cost[k]),i=s+C[k];if(dp[i]===null||rc(z,dp[i])<0)dp[i]=z;stats.dpTransitions++}
  for(let s=0;s<=limit;s++){let v=evalPartial(j,s,dp[s]);if(v&&(!best||cmpVal(v,best)<0))best=v}
 }
 ass(!!best,"no negative partial candidate");
 let brute=null;
 for(let j=0;j<ids.length;j++){
  function go(k,s,c){if(k===ids.length){stats.negativeVertexEnumerations++;let v=evalPartial(j,s,c);if(v&&(!brute||cmpVal(v,brute)<0))brute=v;return}if(k===j){go(k+1,s,c);return}go(k+1,s,c);go(k+1,s+C[k],ad(c,cost[k]))}go(0,0,Z)
 }
 ass(!!brute&&cmpVal(best,brute)===0,"negative DP differs from independent vertices");
 return F(su(base,best.c),[[R(-1),best.r]])
}
function solveAnn(w,l,h,r2,T2,G){
 let rho2=su(O,T2),mn=norm(l),mx=norm(h);if(rc(mn,O)>0||rc(mx,rho2)<0)return{type:"infeasible"};
 let box=solve(w,l,h,r2);ass(box.type!=="infeasible","annulus feasible but not box");
 let n2=box.type==="corner"?norm(box.corner):box.type==="boundary"?norm(box.z0):su(O,dv(r2,box.L2)),old=fromV(box.val),naive=F(dot(w,w.map((x,i)=>x[0]>=0n?h[i]:l[i])),[[O,mu(r2,T2)]]);
 if(rc(n2,rho2)>=0)return{type:"unchanged",value:old,old,naive};
 let lin,type;
 if(rc(mn,rho2)===0){lin=F(dot(w,l));type="fixed"}else{
 let ymin=w.map((x,i)=>x[0]>0n?h[i]:l[i]),ymax=w.map((x,i)=>x[0]>=0n?h[i]:l[i]);
 if(rc(norm(ymax),rho2)>=0){
  if(rc(norm(ymin),rho2)<=0){lin=F(dot(w,ymin));type="corner"}else{lin=spherePositive(w,l,h,rho2);type="positive"}
 }else{lin=negDP(w,l,h,rho2,G,ymax);type="negative"}
 }
 let value=plus(lin,F(Z,[[O,mu(r2,T2)]]));return{type,value,old,naive}
}
let seed=915628;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function check(w,l,h,r2,T2,G){
 stats.boxCases++;let a=solveAnn(w,l,h,r2,T2,G);if(a.type==="infeasible"){stats.infeasible++;return a}if(a.type==="unchanged")stats.rootUnchanged++;else{stats.sphere++;if(a.type==="fixed")stats.sphereFixed++;else if(a.type==="corner")stats.sphereLinearCorner++;else if(a.type==="positive")stats.spherePositiveRoot++;else stats.sphereNegativeDP++}
 ass(compare(a.value,a.old)<=0&&compare(a.value,a.naive)<=0,"annulus value exceeds simpler bounds");if(compare(a.value,a.old)<0)stats.strictUpperBox++;if(compare(a.value,a.naive)<0)stats.strictUpperSeparateTail++;
 for(let j=0;j<35;j++){let z=l.map((v,i)=>ad(v,mu(su(h[i],v),R(rand()%17,16)))),q=norm(z);if(rc(q,O)>0||rc(q,su(O,T2))<0)continue;let candidate=F(dot(w,z),[[O,mu(r2,su(O,q))]]);ass(compare(candidate,a.value)<=0,"feasible rational projected sample exceeds optimum");stats.randomFeasibleSamples++}
 return a
}
function repr(a){return{constant:a.c.map(String),terms:a.terms.map(([s,t])=>({coefficient:s.map(String),radicand:t.map(String)}))}}
let first=check([R(-2),R(-1)],[R(1,4),R(1,2)],[R(1,2),R(3,4)],R(9),R(9,16),4n);
ass(first.type==="negative"&&compare(first.value,F(R(7,4),[[R(-1),R(3,8)]]))===0,"explicit physical negative value incorrect");
for(let i=0;i<600;i++){
 let m=1+i%6,G=1n<<BigInt(1+i%3),g=Number(G),w=Array.from({length:m},()=>R(Number(rand()%17)-8)),l=[],h=[];
 for(let j=0;j<m;j++){let k=BigInt(rand()%(g+1));l.push(R(k,G));h.push(R(k===G?G:k+1n,G))}
 let T=R(rand()%17,16),r2=R(i%4?rand()%23+1:0);check(w,l,h,r2,sq(T),G)
}
for(let b0=0;b0<48;b0++){
 let m=5+b0%5,G=1n<<BigInt(4+b0%4),g=Number(G),w=Array.from({length:m},()=>R(-1-Number(rand()%19))),l=[],h=[];
 for(let j=0;j<m;j++){let k=BigInt(Math.max(0,Math.floor(g/(2*Math.sqrt(m)))-2+Number(rand()%5)));l.push(R(k,G));h.push(R(k+1n,G))}
 let mn=norm(l),mx=norm(h),mid=dv(ad(mn,mx),R(2)),GT=1n<<12n,lo=0n,hi=GT,target=su(O,mid);
 while(lo<hi){let k=(lo+hi+1n)>>1n;if(rc(R(k*k,GT*GT),target)<=0)lo=k;else hi=k-1n}
 let T2=R(lo*lo,GT*GT);ass(rc(su(O,T2),mn)>0&&rc(su(O,T2),mx)<0,"highgrid annulus not inside capacity");
 let a=check(w,l,h,R(2+b0%5),T2,G);ass(a.type==="negative","highgrid failed negative branch");stats.negativeHighGridBanks++;
}
function floorMag(a,N,G){let l=0n,h=G;while(l<h){let k=(l+h+1n)>>1n;if(k*k*N<=G*G*a*a)l=k;else h=k-1n}return l}
function ceilTail(T,N,G){let l=0n,h=G;while(l<h){let k=(l+h)>>1n;if(k*k*N>=G*G*T)h=k;else l=k+1n}return l}
for(let i=0;i<300;i++){
 let D=3+i%5,m=1+rand()%(D-1),G=1n<<BigInt(1+i%4),b=Array.from({length:D},()=>BigInt(Number(rand()%23)-11)),q=Array.from({length:D},()=>BigInt(Number(rand()%21)-10));if(b.every(x=>!x))b[0]=1n;if(q.every(x=>!x))q[0]=1n;
 let N=b.reduce((s,x)=>s+x*x,0n),tail=b.slice(m).reduce((s,x)=>s+x*x,0n),T=R(ceilTail(tail,N,16n),16n),W=q.slice(0,m).map((x,j)=>R(b[j]<0n?-x:x)),r2=R(q.slice(m).reduce((s,x)=>s+x*x,0n)),l=[],h=[],D0=q.reduce((s,x,j)=>s+x*b[j],0n);
 for(let j=0;j<m;j++){let k=floorMag(b[j],N,G);l.push(R(k,G));h.push(R(k===G?G:k+1n,G))}
 let a=check(W,l,h,r2,sq(T),G),c=check(W.map(neg),l,h,r2,sq(T),G);ass(a.type!=="infeasible"&&c.type!=="infeasible","actual stock annulus infeasible");
 let score=F(Z,[[R(D0),R(1,N)]]),minusScore=F(Z,[[R(-D0),R(1,N)]]);ass(compare(score,a.value)<=0&&compare(minusScore,c.value)<=0,"physical real score outside annulus hull");stats.actualStockCases++;stats.actualScoreChecks+=2
}
return{stats,explicit:{type:first.type,value:repr(first.value),old:repr(first.old),separateTail:repr(first.naive)}}
}
console.log(JSON.stringify(main(),null,2));