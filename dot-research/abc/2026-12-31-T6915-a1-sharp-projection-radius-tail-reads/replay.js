function main(){
let stats={asserts:0,boxes:0,capChecks:0,actualDirectionChecks:0,subsetBanks:0,subsets:0,tailBounds:0,midtight:0,topDerivedTight:0,scoreBanks:0,scoreRows:0,scoreIntervalChecks:0,reads:0,mandatoryOutputReads:0,loserReads:0,nearMarginLoserBudget:0,availableLosers:0,singletonScores:0,exhaustedNoRead:0,pythagoreanCases:0};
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

function signedRootLE(D,B,v){// D/sqrt(B) <= c+sqrt(r)
 if(D>=0n)return cmpVal({c:Z,r:R(D*D,B)},v)<=0;
 if(v.c[0]>=0n)return true;let a=R(D*D,B),b=v.r,g=su(sq(v.c),ad(a,b));if(g[0]<=0n)return true;return rc(mu(R(4),mu(a,b)),sq(g))>=0
}

let seed=812638;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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

function floorMag(a,N,G){
 let l=0n,h=G,v=a<0n?-a:a;while(l<h){let k=(l+h+1n)>>1n;if(k*k*N<=G*G*v*v)l=k;else h=k-1n}return l
}
function ceilTail(T,N,G){let l=0n,h=G;while(l<h){let k=(l+h)>>1n;if(k*k*N>=G*G*T)h=k;else l=k+1n}return l}
function top(b,m){return b.map((_,i)=>i).sort((i,j)=>cmp(abs(b[j]),abs(b[i]))||i-j).slice(0,m)}
function sidecar(b,S,t,tr){
 let N=b.reduce((s,x)=>s+x*x,0n);if(N===0n)return null;let G=1n<<BigInt(t),GR=1n<<BigInt(tr),z0=[],l=[],h=[],C=Z,M=Z,rawTail=N,mid=[],caps=[];
 for(let i of S){let k=floorMag(b[i],N,G),v=R(k,G),u=R(k===G?G:k+1n,G);if(b[i]<0n){l.push(neg(u));h.push(neg(v));z0.push(neg(v))}else{l.push(v);h.push(u);z0.push(v)}C=ad(C,sq(v));rawTail-=b[i]*b[i];caps.push(u)}
 for(let i=0;i<S.length;i++){mid.push(dv(ad(l[i],h[i]),R(2)));M=ad(M,sq(dv(su(h[i],l[i]),R(2))));ass(ratioCmp(R(b[S[i]]),R(N),l[i])>=0&&ratioCmp(R(b[S[i]]),R(N),h[i])<=0,"bad coordinate box")}
 let T=R(ceilTail(rawTail,N,GR),GR),r2=su(O,C),er2=ad(M,sq(T)),tailByTop=S.length?min(O,mu(R(b.length-S.length),sq(caps.reduce(min)))):O,topErr=ad(M,min(tailByTop,sq(T)));
 ass(rc(sq(T),R(rawTail,N))>=0,"bad tail cap");
 if(T[0])ass(rc(sq(su(T,R(1,GR))),R(rawTail,N))<0,"nonminimal tail cap");
 ass(rc(C,O)<=0,"actual box infeasible");
 // Lower bound of selected magnitudes and cap center distance.
 let proj=S.map(i=>R(b[i])),zDot=dot(z0,proj),mDot=dot(mid,proj);
 ass(ratioCmp(zDot,R(N),C)>=0,"center halfspace excludes actual direction");
 ass(ratioCmp(mDot,R(N),dv(su(ad(O,norm(mid)),er2),R(2)))>=0,"midpoint tail radius excludes direction");
 ass(rc(sq(T),O)<=0,"tail too large");
 stats.actualDirectionChecks++;stats.tailBounds++;if(rc(er2,r2)<0)stats.midtight++;if(rc(topErr,er2)<0)stats.topDerivedTight++;
 return{N,S,t,l,h,z0,mid,C,r2,M,T,er2,tailByTop,topErr,rawTail}
}
function capUpper(q,B){
 let Q=norm(q),Qdot=dot(B.z0,B.S.map(i=>q[i]));if(!B.C[0])return{c:Z,r:Q};
 if(Qdot[0]>=0n&&rc(sq(Qdot),mu(sq(B.C),Q))>=0)return{c:Z,r:Q};
 let tang=su(Q,dv(sq(Qdot),B.C));ass(rc(tang,Z)>=0,"negative tangential query norm");return{c:Qdot,r:mu(B.r2,tang)}
}
function checkActual(b,q,B){
 let D=q.reduce((s,x,i)=>s+x*b[i],0n),Q=q.reduce((s,x)=>s+x*x,0n),w=q.map(x=>R(x)),cu=capUpper(w,B),cl=capUpper(w.map(neg),B),center=dot(B.z0,B.S.map(i=>w[i])),ball={c:center,r:mu(R(Q),B.r2)},nball={c:neg(center),r:mu(R(Q),B.r2)};
 ass(signedRootLE(D,B.N,cu)&&signedRootLE(-D,B.N,cl),"cap bound fails actual score");
 ass(cmpVal(cu,ball)<=0&&cmpVal(cl,nball)<=0,"cap exceeds containing ball");
 stats.capChecks++;
}
function checkSubsets(b,m,t,B){
 let G=1n<<BigInt(t),r=b.map(x=>sq(R(floorMag(x,B.N,G),G))),mx=Z,ct=0;function go(i,k,sum){if(k===0){stats.subsets++;ct++;if(rc(sum,mx)>0)mx=sum;return}if(i+k>b.length)return;go(i+1,k-1,ad(sum,r[i]));go(i+1,k,sum)}
 go(0,m,Z);ass(ct>0&&rc(mx,B.C)===0,"top-coordinate budget not maximal");stats.subsetBanks++;
}
for(let i=0;i<350;i++){
 let D=3+i%9,m=1+rand()%(D-1),b=Array.from({length:D},()=>BigInt(Number(rand()%31)-15));if(b.every(x=>!x))b[0]=1n;if(i%4===0)for(let k=1;k<D;k++)if(k%3!==0)b[k]=0n;
 let q=Array.from({length:D},()=>BigInt(Number(rand()%41)-20));if(q.every(x=>!x))q[0]=1n;
 let B=sidecar(b,top(b,m),2+i%11,3+i%9);checkActual(b,q,B);checkSubsets(b,m,2+i%11,B);stats.boxes++;
}
let pyth=[];
for(let t=4;t<=40;t+=4){
 let B=sidecar([3n,4n,0n],[1,0],t,t),h=R(1n,1n<<BigInt(t)),expected=su(mu(R(2),h),sq(h));ass(rc(B.r2,expected)===0&&rc(B.T,Z)===0&&rc(B.er2,dv(sq(h),R(2)))===0,"pythagorean sqrt-grid gap");
 // q is in omitted direction; both continuous box-only extremal directions
 // attain + / - sqrt(r2). A certified zero tail removes both except true zero.
 let q=[Z,Z,O],maxCap=capUpper(q,B);ass(rc(maxCap.c,Z)===0&&rc(maxCap.r,B.r2)===0,"worst query not attained");
 pyth.push({t,boxRadius2:B.r2.map(String),midpointRadius2:B.er2.map(String),tail:B.T.map(String)});stats.pythagoreanCases++;
}
function ratioBracket(a,Q,precision=72){let H=1n<<BigInt(precision),l=-2n*H,h=2n*H;while(l<h){let k=(l+h+1n)>>1n;if(ratioCmp(a,R(Q),R(k,H))>=0)l=k;else h=k-1n}return[R(l,H),R(l+1n,H)]}
function sqrtUpper(a,precision=72){let H=1n<<BigInt(precision),l=0n,h=4n*H;ass(rc(a,R(16))<=0,"sqrt bracket range");while(l<h){let j=(l+h)>>1n;if(rc(R(j*j,H*H),a)>=0)h=j;else l=j+1n}return R(l,H)}
function rowInterval(a,b,m,t,tr){
 let A=a.map(scaled32),X=b.map(scaled32),Q=A.reduce((s,x)=>s+x*x,0n);if(!Q||X.every(x=>!x))return{l:Z,u:Z,s:Z};
 let B=sidecar(X,top(X,m),t,tr);let useMid=rc(B.topErr,B.r2)<0,center=dot(useMid?B.mid:B.z0,B.S.map(i=>R(A[i]))),[l,u]=ratioBracket(center,Q),r=sqrtUpper(useMid?B.topErr:B.r2),E=E64(a.length);r=ad(r,E);let L=round32(clip(su(l,r),R(-1),O)),U=round32(clip(ad(u,r),R(-1),O)),score=engine(a,b);
 ass(rc(L,score)<=0&&rc(score,U)<=0,"actual engine score outside minimax interval");stats.scoreIntervalChecks++;return{l:L,u:U,s:score}
}
const keyCmp=(a,b,field)=>rc(b[field],a[field])||a.id-b.id;
let replayRows=[];
for(let i=0;i<160;i++){
 let D=5+i%8,n=8+i%23,m=1+i%(D-1),k=1+i%Math.min(n,5),a=Array.from({length:D},()=>Math.fround(Number(rand()%21)-10));
 if(i%5===0)a=Array.from({length:D},(_,j)=>j===0?1:0);if(i%17===0)a.fill(0);
 let rows=[];for(let j=0;j<n;j++){
 let b=Array.from({length:D},(_,d)=>Math.fround(i%4===0&&d>=Math.min(m,2)?0:Number(rand()%41)-20));
 if(j%11===0)b.fill(0);if(i%9===0)b=Array.from({length:D},(_,d)=>d===0?1:0);
 let z=rowInterval(a,b,m,5+i%8,8);rows.push({...z,id:j});stats.scoreRows++;
 }
 let actual=rows.slice().sort((a,b)=>keyCmp(a,b,"s")),W=new Set(actual.slice(0,k).map(x=>x.id)),theta=actual[k-1],known=rows.filter(x=>rc(x.l,x.u)===0),unresolved=rows.filter(x=>rc(x.l,x.u)!==0).sort((a,b)=>keyCmp(a,b,"u")),reads=[];
 // Singletons already certify their scores; read in best optimistic key order.
 stats.singletonScores+=known.length;let readptr=0;
 function current(){return known.slice().sort((a,b)=>keyCmp(a,b,"s"))}
 for(let j=0;j<unresolved.length;j++){let row=unresolved[j],K=current();if(K.length>=k&&(rc(row.u,K[k-1].s)<0||rc(row.u,K[k-1].s)===0&&row.id>K[k-1].id))break;known.push(row);reads.push(row)}
 let out=current().slice(0,k);ass(out.every((x,j)=>x.id===actual[j].id&&rc(x.s,actual[j].s)===0),"wrong exact top k");
 let losers=reads.filter(x=>!W.has(x.id)),budget=rows.filter(x=>!W.has(x.id)&&rc(su(theta.s,x.s),su(x.u,x.l))<=0),totalWanted=rows.filter(x=>W.has(x.id)&&rc(x.l,x.u)!==0).length;
 ass(losers.every(x=>rc(x.u,theta.s)>0||rc(x.u,theta.s)===0&&x.id<theta.id),"read a loser worse than true cutoff upper key");
 ass(losers.every(x=>budget.includes(x))&&reads.length<=totalWanted+budget.length,"near-margin read upper violated");
 ass(reads.filter(x=>W.has(x.id)).length===totalWanted,"missed mandatory scored winner");
 stats.scoreBanks++;stats.reads+=reads.length;stats.mandatoryOutputReads+=totalWanted;stats.loserReads+=losers.length;stats.nearMarginLoserBudget+=budget.length;stats.availableLosers+=n-k;if(!reads.length)stats.exhaustedNoRead++;
 if(i%20===0)replayRows.push({i,n,k,m,D,reads:reads.length,losers:losers.length,budget:budget.length})
}
return{stats,pyth,replayRows}
}
console.log(JSON.stringify(main(),null,2));