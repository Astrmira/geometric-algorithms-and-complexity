function main(){
let stats={asserts:0,banks:0,feasible:0,infeasible:0,activeStates:0,validActiveStates:0,flatStates:0,feasibilityStates:0,physicalWitnesses:0,sampleDirections:0,strictUpperSingleAnchor:0,strictLowerSingleAnchor:0,actualScoreBanks:0,actualAnchorObservations:0,actualEngineIntervals:0,zeroObservationBins:0,endpointObservationBins:0};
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

let seed=413691;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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

function inverse(M){
 let n=M.length,X=M.map((r,i)=>r.slice().concat(Array.from({length:n},(_,j)=>i===j?O:Z)));
 for(let i=0;i<n;i++){let j=i;while(j<n&&!X[j][i][0])j++;ass(j<n,"singular anchor subset");[X[j],X[i]]=[X[i],X[j]];let d=X[i][i];X[i]=X[i].map(x=>dv(x,d));for(let k=0;k<n;k++)if(k!==i){let z=X[k][i];if(z[0])X[k]=X[k].map((v,l)=>su(v,mu(z,X[i][l])))}}
 return X.map(x=>x.slice(n))
}
function mv(M,x){return M.map(r=>dot(r,x))}
function project(A,I,h){
 if(!I.length)return Array(A[0].length).fill(Z);
 let G=I.map(i=>I.map(j=>dot(A[i],A[j]))),a=mv(inverse(G),h);return Array.from({length:A[0].length},(_,d)=>sum(I.map((i,k)=>mu(a[k],A[i][d]))))
}
function linCmp(c,g,r,t){// c+g sqrt(r) vs t
 let x=su(c,t),s=cmp(x[0],0n),q=cmp(g[0],0n);if(!r[0]||!q)return s;if(!s)return q;if(s===q)return s;return s*rc(sq(x),mu(sq(g),r))
}
function solve(A,G,b,l,h,U){
 let r=A.length,all=[];
 for(let mask=0;mask<3**r;mask++){let z=mask,I=[],v=[];for(let i=0;i<r;i++){let c=z%3;z=Math.floor(z/3);if(c){I.push(i);v.push(c===1?l[i]:h[i])}}all.push([I,v])}
 let best=null,feas=false;
 for(let [I,v] of all){
  stats.activeStates++;let M=I.map(i=>I.map(j=>G[i][j])),Mi=inverse(M),α=mv(Mi,v),bI=I.map(i=>b[i]),β=mv(Mi,bI),qa=dot(v,α),ba=dot(bI,β),C=su(O,ba),Q=su(O,qa);ass(C[0]>=0n,"candidate projected norm invalid");
  let centers=G.map(row=>dot(I.map(i=>row[i]),α)),p=G.map(row=>dot(I.map(i=>row[i]),β)),delta=b.map((x,i)=>su(x,p[i]));
  stats.feasibilityStates++;if(Q[0]>=0n&&centers.every((x,i)=>rc(x,l[i])>=0&&rc(x,h[i])<=0))feas=true;
  if(Q[0]<0n)continue;let L=C[0]?dv(Q,C):Z,ana=centers.every((x,i)=>linCmp(x,delta[i],L,l[i])>=0&&linCmp(x,delta[i],L,h[i])<=0);if(!ana)continue;
  let val={c:dot(bI,α),r:mu(Q,C)};
  // Independent actual ambient query witness: q0 from equality projection
  // and tangent part of the original physical unit candidate.
  let q0=project(A,I,v),P=project(A,I,bI),tangent=U.map((x,i)=>su(x,P[i]));ass(rc(norm(q0),qa)===0&&rc(norm(tangent),C)===0&&rc(dot(q0,tangent),Z)===0,"ambient projection witness");
  if(C[0]){
   ass(rc(ad(norm(q0),mu(L,norm(tangent))),O)===0,"physical query witness not unit");
   for(let i=0;i<r;i++){let a=dot(A[i],q0),d=dot(A[i],tangent);ass(rc(a,centers[i])===0&&rc(d,delta[i])===0&&linCmp(a,d,L,l[i])>=0&&linCmp(a,d,L,h[i])<=0,"physical anchor witness outside slab")}
   ass(rc(dot(U,q0),val.c)===0&&rc(mu(sq(dot(U,tangent)),L),val.r)===0&&dot(U,tangent)[0]>=0n,"physical score witness differs")
  }else{stats.flatStates++;ass(rc(norm(tangent),Z)===0&&rc(dot(U,q0),val.c)===0,"flat witness invalid")}
  stats.physicalWitnesses++;stats.validActiveStates++;if(!best||cmpVal(val,best)>0)best=val
 }
 ass(!!best===feas,"independent minimum-norm slab feasibility disagrees");return best
}
function singleBound(b,l,h){let x=clip(b,l,h);return{c:mu(b,x),r:mu(su(O,sq(b)),su(O,sq(x)))}}
function joint(A,U,l,h,detail=false){
 let G=A.map(x=>A.map(y=>dot(x,y))),b=A.map(x=>dot(x,U)),a=solve(A,G,b,l,h,U),v=solve(A,G,b.map(neg),l,h,U.map(neg));stats.banks++;
 ass(!!a===!!v,"upper/lower feasibility differs");if(!a){stats.infeasible++;return null}stats.feasible++;
 let sb=b.map((x,i)=>singleBound(x,l[i],h[i])).reduce((s,x)=>cmpVal(x,s)<0?x:s),sbn=b.map((x,i)=>singleBound(neg(x),l[i],h[i])).reduce((s,x)=>cmpVal(x,s)<0?x:s);
 ass(cmpVal(a,sb)<=0&&cmpVal(v,sbn)<=0,"joint bound exceeds independent cap");if(cmpVal(a,sb)<0)stats.strictUpperSingleAnchor++;if(cmpVal(v,sbn)<0)stats.strictLowerSingleAnchor++;
 return{a,v,sb,sbn}
}
function unitRaw(p,C){let M=p.reduce((s,x)=>s+x*x,0),N=C*C+M;let raw=p.map(x=>Math.fround(2*C*x)).concat(Math.fround(C*C-M));return{raw,u:raw.map(x=>R(BigInt(x),BigInt(N)))}}
function anchorRaw(r,i,t,C){let p=Array(r).fill(0);p[i]=t;return unitRaw(p,C)}
function randUnit(r){return unitRaw(Array.from({length:r},()=>Number(rand()%31)-15),16)}
function checkSample(A,U,l,h,J,q){if(A.every((a,i)=>rc(dot(a,q),l[i])>=0&&rc(dot(a,q),h[i])<=0)){let x=dot(q,U);ass(cmpVal({c:x,r:Z},J.a)<=0&&cmpVal({c:neg(x),r:Z},J.v)<=0,"actual sampled query exceeds joint hull");stats.sampleDirections++}}
let exA=[[O,Z,Z],[R(3,5),R(4,5),Z]],exU=[Z,O,Z],explicit=joint(exA,exU,[R(-1,10),R(-1,10)],[R(1,10),R(1,10)]);
ass(cmpVal(explicit.a,{c:R(1,5),r:Z})===0&&cmpVal(explicit.v,{c:R(1,5),r:Z})===0,"nonorthogonal exact example");
ass(!joint([[O,Z,Z],[Z,O,Z]],[Z,Z,O],[R(9,10),R(9,10)],[O,O]),"impossible orthogonal slabs feasible");
for(let i=0;i<220;i++){
 let r=1+i%5,A=Array.from({length:r},(_,j)=>anchorRaw(r,j,3+Number(rand()%14),19).u),U=randUnit(r).u,q0=randUnit(r).u,qa=A.map(a=>dot(a,q0)),l=[],h=[];
 for(let j=0;j<r;j++){let e=R(i%6===0?0:1+rand()%8,32);l.push(max(R(-1),su(qa[j],e)));h.push(min(O,ad(qa[j],e)))}
 let J=joint(A,U,l,h);ass(!!J,"constructed physical query infeasible");checkSample(A,U,l,h,J,q0);for(let j=0;j<30;j++)checkSample(A,U,l,h,J,randUnit(r).u)
}
function scoreVal(x){return R(scaled32(x),1n<<149n)}
function invScoreInterval(raw,E){
 if(!raw[0])stats.zeroObservationBins++;
 if(rc(absR(raw),O)===0)stats.endpointObservationBins++;
 let f=Number(raw[0])/Number(raw[1]),u=bits(f),p,n;
 if(!raw[0]){p=R(-1n,1n<<150n);n=R(1n,1n<<150n)}
 else{let lo=raw[0]>0n?u-1:u+1,hi=raw[0]>0n?u+1:u-1;p=rc(raw,R(-1))===0?R(-1):dv(ad(scoreVal(fromBits(lo)),raw),R(2));n=rc(raw,O)===0?O:dv(ad(scoreVal(fromBits(hi)),raw),R(2))}
 return{l:max(R(-1),su(p,E)),u:min(O,ad(n,E))}
}
function absR(a){return a[0]<0n?neg(a):a}
function valBracket(v){let H=1n<<72n,l=-H,h=H;while(l<h){let j=(l+h+1n)>>1n;if(cmpVal(v,{c:R(j,H),r:Z})>=0)l=j;else h=j-1n}return[R(l,H),R(l===H?H:l+1n,H)]}
for(let i=0;i<72;i++){
 let r=2+i%3,a0=Array.from({length:r},(_,j)=>anchorRaw(r,j,2+Number(rand()%15),19)),U=randUnit(r),q=randUnit(r);
 if(i%9===0){a0=Array.from({length:r},(_,j)=>({raw:Array.from({length:r+1},(_,d)=>d===j?1:0),u:Array.from({length:r+1},(_,d)=>d===j?O:Z)}));q={raw:Array.from({length:r+1},(_,d)=>d===r?1:0),u:Array.from({length:r+1},(_,d)=>d===r?O:Z)}}
 if(i%9===1)q=a0[0];
 let A=a0.map(x=>x.u),E=E64(r+1),bounds=a0.map(x=>invScoreInterval(engine(q.raw,x.raw),E)),l=bounds.map(x=>x.l),h=bounds.map(x=>x.u);
 for(let j=0;j<r;j++){let z=dot(A[j],q.u);ass(rc(z,l[j])>=0&&rc(z,h[j])<=0,"actual observed score preimage excludes true cosine");stats.actualAnchorObservations++}
 let J=joint(A,U.u,l,h);ass(!!J,"actual query outside anchor slabs");checkSample(A,U.u,l,h,J,q.u);
 let a=valBracket(J.a)[1],v=valBracket(J.v)[1],L=round32(clip(su(neg(v),E),R(-1),O)),H=round32(clip(ad(a,E),R(-1),O)),s=engine(q.raw,U.raw);
 ass(rc(s,L)>=0&&rc(s,H)<=0,"actual candidate engine score outside joint outward hull");stats.actualEngineIntervals++;stats.actualScoreBanks++
}
return{stats,explicit:{upper:[explicit.a.c.map(String),explicit.a.r.map(String)],single:[explicit.sb.c.map(String),explicit.sb.r.map(String)]}}
}
console.log(JSON.stringify(main(),null,2));