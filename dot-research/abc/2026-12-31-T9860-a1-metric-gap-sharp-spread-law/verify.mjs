
const B=x=>BigInt(x),abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,k)=>a.map(x=>x*k),norm=a=>dot(a,a),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
const sgn=x=>x>0n?1:x<0n?-1:0;
function q(a,b=1n){if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
function qa(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function qc(a,b){return sgn(a[0]*b[1]-b[0]*a[1]);}
function prim(a,sg=false){let g=a.reduce(gcd,0n);if(!g)return a;if(sg&&a.find(x=>x!==0n)<0n)g=-g;return a.map(x=>x/g);}
function uniq(A,key=x=>x.join(",")){let m=new Map;for(let x of A)m.set(key(x),x);return [...m.values()];}
const I={lines:0,circles:0,graphs:0,edges:0,maxDegree:0,lineFaces:0,circleRays:0,circleSectors:0,allQueryRows:0,positiveRows:0,strictBucketChecks:0,weakHullRows:0,weakHullTargets:0,weakHullSafe:0,weakHullFail:0,mandatoryClusterRows:0,mandatoryOtherComparisons:0,disjointUniformRows:0,spreadLowerBanks:0},records=[];let assertions=0;function chk(x,m){assertions++;if(!x)throw Error(m);}
const tau=[[1n,4n],[1n,2n],[2n,3n],[3n,4n],[9n,10n]];
function minSep2(P){let s=null;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let D=norm(sub(P[i],P[j]));if(s===null||D<s)s=D;}return s;}
function buckets(P,u,v,circle){
 let n=P.length,s=minSep2(P),out=Array.from({length:n},()=>[]);
 let a=5n*v-u,b=4n*v; // R=1+(1-tau)/4
 chk(a>b&&a*a*u<b*b*v,"R chord strict slack");
 for(let i=0;i<n;i++){
  let M=new Map;for(let j=0;j<n;j++)if(i!==j){let D=norm(sub(P[j],P[i])),num=s,den=1n,k=0;while(D*den*b*b>=num*a*a){num*=a*a;den*=b*b;k++;}
   let side=circle?(cross(P[i],P[j])>=0n?1:-1):sgn(P[j][0]-P[i][0]);let key=side+":"+k;
   if(!M.has(key))M.set(key,{min:j,max:j,lo:D,hi:D});else{let m=M.get(key);if(D<m.lo){m.lo=D;m.min=j;}if(D>m.hi){m.hi=D;m.max=j;}}
  }
  for(let m of M.values()){out[i].push(m.min);if(circle&&m.max!==m.min)out[i].push(m.max);}
  out[i]=[...new Set(out[i])];I.edges+=out[i].length;I.maxDegree=Math.max(I.maxDegree,out[i].length);
 }
 return out;
}
function lineQ(P,u,v,out,source=null){
 let n=P.length,A=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A.push(q(P[i][0]+P[j][0],2n));
 for(let p=0;p<n;p++)if(source===null||source===p)for(let t=0;t<n;t++)for(let y of out[p]){
  let x=P[p][0],z=P[t][0],w=P[y][0],a=2n*(v*(w-x)-u*(z-x)),b=v*(w*w-x*x)-u*(z*z-x*x);if(a)A.push(q(b,a));
 }
 A=uniq(A).sort(qc);let F=[...A];if(A.length){F.push(qa(A[0],q(-1n)),qa(A.at(-1),q(1n)));for(let i=1;i<A.length;i++){let m=qa(A[i-1],A[i]);F.push(q(m[0],2n*m[1]));}}else F.push(q(0n));
 I.lineFaces+=F.length;return F;
}
function circleQ(P,u,v,out,source=null){
 let n=P.length,A=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A.push(sub(P[i],P[j]));
 for(let p=0;p<n;p++)if(source===null||source===p)for(let t=0;t<n;t++)for(let y of out[p]){
  let a=sub(scale(sub(P[y],P[p]),v),scale(sub(P[t],P[p]),u));if(norm(a))A.push(a);
 }
 let rays=[];for(let a of uniq(A.map(x=>prim(x,true)))){let n=prim([-a[1],a[0]]);rays.push(n,scale(n,-1n));}
 rays=uniq(rays);const half=a=>a[1]>0n||(a[1]===0n&&a[0]>=0n)?0:1;rays.sort((a,b)=>half(a)-half(b)||-sgn(cross(a,b)));let F=[[0n,0n],...rays];
 for(let i=0;i<rays.length;i++){let a=rays[i],b=rays[(i+1)%rays.length],c=prim(add(a,b));if(!norm(c))c=[-a[1],a[0]];F.push(c);I.circleSectors++;}
 I.circleRays+=rays.length;return F;
}
function scores(P,Q,circle){return circle?P.map(x=>dot(x,Q)):P.map(x=>2n*x[0]*Q[0]-norm(x)*Q[1]);}
function verify(P,u,v,out,circle,strict=true,oneSource=null){
 let Qs=circle?circleQ(P,u,v,out,oneSource):lineQ(P,u,v,out,oneSource),bad=0;
 for(let Q of Qs){let S=scores(P,Q,circle),max=S.reduce((a,b)=>a>b?a:b);
  for(let i=0;i<P.length;i++)if(oneSource===null||oneSource===i){I.allQueryRows++;let g=max-S[i];if(!g)continue;I.positiveRows++;let best=0n;for(let j of out[i])if(S[j]-S[i]>best)best=S[j]-S[i];if(strict){chk(v*best>u*g,"all-query strict bucket gap");I.strictBucketChecks++;}else if(v*best<u*g)bad++;}
 }
 return {bad,faces:Qs.length};
}
function circle(raw){
 let P=raw.map(([a,b])=>{a=B(a);b=B(b);let D=a*a+b*b;return {v:[b*b-a*a,2n*a*b],D};});let L=P.reduce((s,p)=>s*p.D/gcd(s,p.D),1n);return P.map(p=>scale(p.v,L/p.D));
}
let seed=67349;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
let lineBanks=[],circleBanks=[];
for(let n of [4,5,6,7,8,9,10,11]){let A=new Set;while(A.size<n)A.add(rnd(100)-50);lineBanks.push([...A].sort((a,b)=>a-b).map(x=>[B(x)]));let P=[],seen=new Set;while(P.length<n){let a=rnd(41)-20,b=rnd(13)+1,k=q(B(a),B(b)).join(",");if(!seen.has(k)){seen.add(k);P.push([a,b]);}}circleBanks.push(circle(P));}
lineBanks.push(Array.from({length:12},(_,i)=>[3n**B(i)]),Array.from({length:10},(_,i)=>[B(i)]));
circleBanks.push(circle([[0,1],[1,1],[1,0],[-1,1],[-2,1],[2,1],[1,5],[-1,5]]),circle(Array.from({length:10},(_,i)=>[3n**B(i),3n**10n])));
for(let circleFlag of [false,true])for(let P of circleFlag?circleBanks:lineBanks){
 I[circleFlag?"circles":"lines"]++;let rec={circle:circleFlag,n:P.length,params:[]};
 for(let [u,v] of tau){let out=buckets(P,u,v,circleFlag),R=verify(P,u,v,out,circleFlag);I.graphs++;rec.params.push({tau:String(u)+"/"+String(v),edges:out.reduce((s,a)=>s+a.length,0),faces:R.faces});}records.push(rec);
}
// Independent weak homothetic hull containment for circle: rational scaled target in triangle/segment of chosen actual sites.
function inside2(X,N,D){
 let V=X.map(p=>sub(scale(p,D),N));if(V.some(a=>!norm(a)))return true;
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(cross(V[i],V[j])===0n&&dot(V[i],V[j])<=0n)return true;
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){
  let a=V[i],b=V[j],c=V[k];if(!cross(sub(b,a),sub(c,a)))continue;let z=[cross(a,b),cross(b,c),cross(c,a)];if(z.every(x=>x>=0n)||z.every(x=>x<=0n))return true;
 }return false;
}
function lowerLift1(X,N,H,D){
 let L=null,R=null;for(let p of X){let x=p[0];if(x*D<=N&&(L===null||x>L))L=x;if(x*D>=N&&(R===null||x<R))R=x;}
 if(L===null||R===null)return false;
 if(L===R)return L*L*D<=H;
 return ((L+R)*N-L*R*D)<=H;
}
for(let circleFlag of [false,true])for(let P0 of (circleFlag?circleBanks:lineBanks).slice(0,6)){
 let P=P0.slice(0,6),n=P.length;
 for(let b=0;b<30;b++){
  let p=rnd(n),[u,v]=tau[rnd(tau.length)],S=[];for(let y=0;y<n;y++)if(y!==p&&rnd(3))S.push(y);let X=[P[p],...S.map(y=>P[y])],ok=true;
  for(let t=0;t<n;t++){
   let N=add(scale(P[p],v-u),scale(P[t],u)),H=(v-u)*norm(P[p])+u*norm(P[t]);
   let yes=circleFlag?inside2(X,N,v):lowerLift1(X,N[0],H,v);if(!yes)ok=false;I.weakHullTargets++;
  }
  let out=Array.from({length:n},()=>[]);out[p]=S;let oracle=verify(P,u,v,out,circleFlag,false,p).bad===0;chk(ok===oracle,"independent homothetic support iff exact rows");I.weakHullRows++;I[ok?"weakHullSafe":"weakHullFail"]++;
 }
}
// Exponential cluster/target mandatory arcs: include actual circle embeddings of separated line positions.
for(let [u,v] of tau){
 let beta2=v-u;let R=2n;while((R-1n)*(R-1n)*v<=beta2*R*R)R++;
 R*=2n; // extra room for rational circle chord factor
 for(let [a,m] of [[12,7],[20,10]]){
  let T=Array.from({length:m},(_,j)=>R*B(a)*R**B(j)),L=[...Array.from({length:a},(_,i)=>B(i)),...T];
  for(let C of [L.map(x=>[x]),circle(L.map(x=>[x,100n*T.at(-1)]))]){
   for(let p=0;p<a;p++)for(let t=a;t<C.length;t++){
    let dist=norm(sub(C[p],C[t]));for(let y=0;y<C.length;y++)if(y!==t){chk(v*norm(sub(C[y],C[t]))>beta2*dist,"actual unique forward target");I.mandatoryOtherComparisons++;}I.mandatoryClusterRows++;
   }I.spreadLowerBanks++;
  }
 }
}
// Uniform line and exact rational equal-angle circle: disjoint acceptance ranges per early source.
for(let n of [32,96,256])for(let [u,v] of tau){
 let beta2=v-u,R=2;while(BigInt(R-1)*BigInt(R-1)*v<=beta2*BigInt(R+1)*BigInt(R+1))R++;R*=2;
 let m=B(10*n),D=m*m+1n,a=m*m-1n,b=2n*m,x=1n,y=0n,C=[];
 for(let i=0;i<n;i++){C.push(scale([x,y],D**B(n-1-i)));[x,y]=[a*x-b*y,b*x+a*y];}
 for(let P of [Array.from({length:n},(_,i)=>[B(i)]),C]){let Dtab=P.map(z=>norm(sub(P[0],z)));for(let p=0;p<Math.floor(n/2);p++){
  let seen=new Set;for(let t=1;t<=Math.floor(n/4);t*=R){
   let q=p+t,dist=Dtab[t];chk(norm(sub(P[p],P[q]))===dist,"equal-angle distance table");for(let z=0;z<n;z++)if(v*Dtab[Math.abs(z-q)]<=beta2*dist){chk(!seen.has(z),"actual disjoint uniform accepted target choices");seen.add(z);}I.disjointUniformRows++;
  }
 }}
}
console.log(JSON.stringify({I,assertions,records},null,2));
