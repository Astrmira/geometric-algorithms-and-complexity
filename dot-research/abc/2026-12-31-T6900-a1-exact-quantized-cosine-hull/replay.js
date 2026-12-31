function main(){
let stats={asserts:0,boxCases:0,infeasible:0,minNormBoundary:0,linearCorner:0,activeRoots:0,plateauRoots:0,plateauCandidates:0,sweepIntervals:0,rootCandidates:0,activeSetEnumerations:0,validActiveSets:0,strictUpperImprovements:0,strictLowerImprovements:0,feasibleSampleChecks:0,quantizedStockCases:0,quantizedCoordChecks:0,actualDirectionChecks:0,actualF32QuantizedCases:0,pinnedScoreHullChecks:0,pinnedScoreSingletons:0};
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
function exhaustive(w,l,h,r2,ref){
 if(ref.type==="infeasible")return;
 let m=w.length,st=Array(m),B=breaks(w,l,h),P=representatives(B),count=0;
 function test(){stats.activeSetEnumerations++;let z=activeCandidate(w,l,h,r2,st,null);
  if(!z){let {C,Q}=coeff(w,l,h,st);if(!r2[0]&&!Q[0]&&rc(C,O)===0){for(let window of P){z=activeCandidate(w,l,h,r2,st,window);if(z)break}}}
  if(z){stats.validActiveSets++;count++;ass(cmpVal(z.val,ref.val)<=0,"active set exceeds returned optimum");if(ref.type==="root"||ref.type==="plateau")ass(cmpVal(z.val,ref.val)===0,"valid KKT optima differ")}
 }
 function go(i){if(i===m){test();return}for(let z of [-1,0,1]){st[i]=z;go(i+1)}}go(0);
 if(ref.type==="root"||ref.type==="plateau")ass(count>0,"exhaustive found no active set")
}
function naive(w,l,h,r2,z0){
 let v=w.map((x,i)=>x[0]>=0n?h[i]:l[i]),c=dot(w,v),z=mu(r2,su(O,norm(z0))),raw={c,r:z},cap={c:Z,r:ad(norm(w),r2)};
 return cmpVal(raw,cap)<=0?raw:cap
}
let seed=316547,rand=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
function check(name,w,l,h,r2,detail=false){
 stats.boxCases++;let ref=solve(w,l,h,r2),res2=solve(w.map(neg),l,h,r2);
 ass((ref.type==="infeasible")===(res2.type==="infeasible"),"wrong feasible interval");
 if(ref.type==="infeasible"){stats.infeasible++;return{ref}}
 if(ref.type==="boundary")stats.minNormBoundary++;else if(ref.type==="corner")stats.linearCorner++;else if(ref.type==="plateau")stats.plateauRoots++;else stats.activeRoots++;
 exhaustive(w,l,h,r2,ref);exhaustive(w.map(neg),l,h,r2,res2);
 let z0=w.map((_,i)=>clip(Z,l[i],h[i])),na=naive(w,l,h,r2,z0),nb=naive(w.map(neg),l,h,r2,z0);ass(cmpVal(ref.val,na)<=0&&cmpVal(res2.val,nb)<=0,"tight solution beyond simple bound");if(cmpVal(ref.val,na)<0)stats.strictUpperImprovements++;if(cmpVal(res2.val,nb)<0)stats.strictLowerImprovements++;
 for(let t=0;t<40;t++){let x=l.map((v,i)=>ad(v,mu(su(h[i],v),R(rand()%13,12))));if(rc(norm(x),O)>0)continue;
  let z=mu(r2,su(O,norm(x))),a={c:dot(w,x),r:z},b={c:neg(dot(w,x)),r:z};
  ass(cmpVal(a,ref.val)<=0&&cmpVal(b,res2.val)<=0,"feasible test exceeds optimum");stats.feasibleSampleChecks++
 }
 return{ref,res2,na,nb,detail:detail?{name,type:ref.type,max:[N(ref.val.c),N(ref.val.r)],negativeMin:[N(res2.val.c),N(res2.val.r)],naiveMax:[N(na.c),N(na.r)],lambda2:ref.L2?.map(String)}:null}
}
let examples=[];
for(let [name,w,l,h,r2] of [
 ["strict-clamped-bound",[3],[R(4,5)],[R(9,10)],16],
 ["one-free-one-clipped",[1,2],[R(7,10),R(-1)],[R(4,5),R(1)],4],
 ["zero-residual-plateau",[1,2],[R(3,5),R(0)],[R(9,10),R(4,5)],0],
 ["zero-residual-active",[1,1],[R(0),R(0)],[R(1),R(1)],0],
 ["zero-residual-corner",[1,-1],[R(0),R(-1,3)],[R(1,3),R(0)],0],
 ["boundary-only",[2,3],[R(3,5),R(4,5)],[R(1),R(1)],7],
 ["infeasible",[1,1],[R(4,5),R(4,5)],[R(1),R(1)],1]
]){let z=check(name,w.map(x=>R(x)),l,h,R(r2),true);if(z.detail)examples.push(z.detail);else examples.push({name,type:z.ref.type})}
for(let i=0;i<600;i++){
 let m=1+(i%6),w=Array.from({length:m},()=>R(Number(rand()%17)-8)),l=[],h=[];
 for(let j=0;j<m;j++){let a=Number(rand()%23)-11,b=Number(rand()%23)-11;l.push(R(Math.min(a,b),10));h.push(R(Math.max(a,b),10))}
 check("random",w,l,h,R(i%4?rand()%15+1:0))
}
// Exact quantization of directions computed from genuine integer-valued
// binary32 data and raw query coordinates. Compare actual dot/sqrt norm.
function coordCmp(b,B,t){let x=R(b),z=ratioCmp(x,R(B),t);return z}
function boxFor(b,m,bits){let G=1n<<BigInt(bits),B=b.reduce((s,x)=>s+x*x,0n),l=[],h=[];ass(B>0n,"zero sidecar avoided");
 for(let i=0;i<m;i++){let a=-G,c=G;while(a<c){let j=(a+c+1n)>>1n;if(coordCmp(b[i],B,R(j,G))>=0)a=j;else c=j-1n}l.push(R(a,G));h.push(R(a===G?G:a+1n,G));ass(coordCmp(b[i],B,l[i])>=0&&coordCmp(b[i],B,h[i])<=0,"normalized quant box incorrect");stats.quantizedCoordChecks++}
 return{B,l,h}
}
function signedRootLE(D,B,v){// D/sqrt(B) <= c+sqrt(r)
 if(D>=0n)return cmpVal({c:Z,r:R(D*D,B)},v)<=0;
 if(v.c[0]>=0n)return true;let a=R(D*D,B),b=v.r,g=su(sq(v.c),ad(a,b));if(g[0]<=0n)return true;return rc(mu(R(4),mu(a,b)),sq(g))>=0
}
for(let i=0;i<240;i++){
 let D=3+(i%7),m=1+(rand()%(D-1)),b=Array.from({length:D},()=>BigInt(Number(rand()%31)-15)),q=Array.from({length:D},()=>BigInt(Number(rand()%31)-15));if(b.every(x=>!x))b[0]=1n;if(q.every(x=>!x))q[0]=1n;
 let B=boxFor(b,m,2+i%5),w=q.slice(0,m).map(x=>R(x)),r2=R(q.slice(m).reduce((s,x)=>s+x*x,0n)),z=check("quantized",w,B.l,B.h,r2),D0=q.reduce((s,x,j)=>s+x*b[j],0n);
 ass(z.ref.type!=="infeasible"&&signedRootLE(D0,B.B,z.ref.val)&&signedRootLE(-D0,B.B,z.res2.val),"actual normalized stock score outside hull");stats.actualDirectionChecks++;stats.quantizedStockCases++
}
// Integrate the actual widened score arithmetic with the tight continuous
// box hull for finite exactly representable binary32 raw components.
const view=new DataView(new ArrayBuffer(4)),fromBits=x=>{view.setUint32(0,x>>>0,false);return view.getFloat32(0,false)},bits=x=>{view.setFloat32(0,x,false);return view.getUint32(0,false)};
function scaled32(x){let u=bits(x),e=(u>>>23)&255,m=BigInt(u&0x7fffff);ass(e!==255,"sidecar nonfinite");if(e)m=(m+(1n<<23n))<<BigInt(e-1);return u>>>31?-m:m}
function random32(){let v=rand(),e=rand()%255,m=rand()&0x7fffff;return fromBits(((v&0x80000000)|(e<<23)|m)>>>0)}
function engine(a,b){
 let s=0,r=0,tail=[],A=0,B=0;
 function split(a,b){let z=a+b,t=Math.abs(a)>=Math.abs(b)?(a-z)+b:(b-z)+a;return[z,t]}
 function accumulate(P,v){let k=0;for(let i=0;i<P.length;i++){let [z,e]=split(v,P[i]);if(e!==0)P[k++]=e;v=z}P.length=k;P.push(v)}
 for(let i=0;i<a.length;i++){let [z,e]=split(s,a[i]*b[i]);s=z;if(e!==0){let [q,t]=split(r,e);r=q;if(t!==0)accumulate(tail,t)}A+=a[i]*a[i];B+=b[i]*b[i]}
 let p;if(!tail.length)p=s+r;else{accumulate(tail,r);accumulate(tail,s);p=tail.reduce((a,b)=>a+b,0)}
 if(!A||!B)return R(0);let q=Math.fround(Math.min(1,Math.max(-1,p/(Math.sqrt(A)*Math.sqrt(B)))));return R(scaled32(q),1n<<149n)
}
function round32(a){if(!a[0])return Z;let n=abs(a[0]),d=a[1],sign=a[0]<0n?-1n:1n,e=0,shift;if((n<<126n)<d)shift=149;else{while((n<<BigInt(-e))<d)e--;shift=23-e}let v=n<<BigInt(shift),k=v/d,r=v%d;if(2n*r>d||2n*r===d&&k%2n)k++;return R(sign*k,1n<<BigInt(shift))}
function E64(n){let Q=1n<<53n,v=BigInt(n),S=2n*v+(v+1n)*(v+2n)/2n,gn=R(v,Q-v),gd=R(v+2n,Q-v-2n),u=R(1,Q),Ed=dv(gd,su(O,mu(R(2n*S),u))),up=ad(O,u),down=su(O,u),Dl=mu(mu(mu(down,down),down),su(O,gn)),Dh=mu(mu(mu(up,up),up),ad(O,gn)),rmin=dv(down,Dh),rmax=dv(up,Dl);return ad(mu(rmax,Ed),max(su(O,rmin),su(rmax,O)))}
function normalizedBracket(v,Q){let H=1n<<72n,l=-H,h=H;while(l<h){let a=(l+h+1n)>>1n;if(signedRootLE(a*Q,H*H*Q,v))l=a;else h=a-1n}return[R(l,H),R(l===H?H:l+1n,H)]}
function f32check(a,b,m,bits0){
 let A=a.map(scaled32),B=b.map(scaled32);if(A.every(x=>!x)||B.every(x=>!x))return;let Q=A.reduce((s,x)=>s+x*x,0n),H=boxFor(B,m,bits0),w=A.slice(0,m).map(x=>R(x)),r2=R(A.slice(m).reduce((s,x)=>s+x*x,0n)),z=check("actual-f32-box",w,H.l,H.h,r2),[lo,hi]=normalizedBracket(z.ref.val,Q),[nlo,nhi]=normalizedBracket(z.res2.val,Q),E=E64(a.length),L=round32(clip(su(neg(nhi),E),R(-1),O)),U=round32(clip(ad(hi,E),R(-1),O)),score=engine(a,b);
 ass(rc(L,score)<=0&&rc(score,U)<=0,"pinned score outside box hull + outward error");stats.pinnedScoreHullChecks++;stats.actualF32QuantizedCases++;if(rc(L,U)===0)stats.pinnedScoreSingletons++
}
f32check([3,4],[4,3],1,3);
f32check([1,0],[1,Math.fround(2**-14)],1,20);
f32check([fromBits(1),fromBits(0x7f7fffff)],[-fromBits(0x7f7fffff),0],1,8);
for(let i=0;i<50;i++){let D=3+i%5,m=1+(rand()%(D-1));f32check(Array.from({length:D},()=>random32()),Array.from({length:D},()=>random32()),m,2+i%6)}
return{stats,examples}
}
console.log(JSON.stringify(main(),null,2));