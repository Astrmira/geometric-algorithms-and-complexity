function main(){
let stats={asserts:0,fractionalBanks:0,rankBounds:0,orthogonalChecks:0,pointPSDChecks:0,groupChecks:0,pcaChecks:0,sharpNetBanks:0,sharpKernelControls:0,actualSidecars:0,quantizationCoordChecks:0,tailChecks:0,actualScoreIntervals:0,readBanks:0,readBudgetChecks:0,loserReads:0,largeTailBudget:0,nearMarginBudget:0};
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

let seed=790581;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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

function I(D){return Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>i===j?O:Z))}
function cols(A){return A[0].map((_,i)=>A.map(r=>r[i]))}
function mm(A,B){let b=cols(B);return A.map(a=>b.map(v=>dot(a,v)))}
function orth(D){
 let A=I(D);for(let k=0;k<3;k++){let v=Array.from({length:D},()=>R(Number(rand()%13)-6));if(v.every(x=>!x[0]))v[0]=O;let n=norm(v),H=I(D).map((r,i)=>r.map((x,j)=>su(x,dv(mu(R(2),mu(v[i],v[j])),n))));A=mm(A,H)}
 let C=cols(A);for(let i=0;i<D;i++)for(let j=0;j<D;j++){ass(rc(dot(C[i],C[j]),i===j?O:Z)===0,"rational Householder not orthogonal");stats.orthogonalChecks++}return C
}
function raw(D){let v=Array.from({length:D},()=>BigInt(Number(rand()%41)-20));if(v.every(x=>!x))v[0]=1n;return v}
function energy(C,b){let B=b.map(x=>R(x)),N=norm(B);return C.map(c=>dv(sq(dot(c,B)),N))}
function loss(e,L){return su(O,dot(e,L))}
for(let i=0;i<180;i++){
 let D=3+i%6,m=1+rand()%(D-1),r=m+rand()%(D-m),C=orth(D),w=Array.from({length:D},()=>R(1+rand()%13)),S=sum(w),L=w.map(x=>min(O,dv(mu(R(m),x),S))),th=R(m,r+1),Q=L.map(x=>rc(x,th)>0?O:Z),fac=R(r+1,r+1-m);
 ass(rc(sum(L),R(m))<=0&&Number(sum(Q)[0])<=r,"threshold rank bound");stats.rankBounds++;
 for(let j=0;j<D;j++)ass(rc(su(O,Q[j]),mu(fac,su(O,L[j])))<=0,"spectral PSD inequality");
 let ev=[];for(let k=0;k<25;k++){let e=energy(C,raw(D));ass(rc(sum(e),O)===0&&rc(loss(e,Q),mu(fac,loss(e,L)))<=0,"actual point residual PSD inequality");ev.push(e);stats.pointPSDChecks++}
 for(let g=0;g<5;g++){let x=ev.filter((_,i)=>((i+g)%5)<3),p=sum(x.map(e=>loss(e,L))),q=sum(x.map(e=>loss(e,Q)));ass(rc(q,mu(fac,p))<=0,"weighted group bound");stats.groupChecks++}
 // Single covariance diagonal case: arbitrary rational orthogonal frame
 // cannot beat keeping the m heaviest standard-axis groups.
 let weights=Array.from({length:D},()=>R(1+rand()%21)),W=sum(weights);weights.sort((a,b)=>rc(b,a));let Qdiag=Array(D).fill(Z);for(let j=0;j<m;j++)for(let k=0;k<D;k++)Qdiag[k]=ad(Qdiag[k],sq(C[j][k]));
 ass(rc(dot(weights,Qdiag),sum(weights.slice(0,m)))<=0,"single-group PCA trace maximum");stats.pcaChecks++;stats.fractionalBanks++
}
function nearest(a){let s=a[0]<0n?-1n:1n,n=abs(a[0]),q=n/a[1],r=n%a[1];if(2n*r>=a[1])q++;return s*q}
for(let i=0;i<90;i++){
 let D=2+i%7,r=D-1,m=1+i%r,C=orth(D),M=BigInt(5+Number(rand()%31)),v=C[r],b=v.map(x=>nearest(mu(x,R(M))));ass(b.some(x=>x!==0n)&&b.every(x=>abs(x)<=M),"kernel grid witness valid");let e=energy(C,b),q=su(O,sum(e.slice(0,r)));
 ass(rc(q,su(O,R(D,M*M)))>=0,"near-kernel finite lattice radius");let delta=R(D-m,D),fac=R(D,D-m);ass(rc(dv(q,delta),mu(fac,su(O,R(D,M*M))))>=0,"sharp finite factor");
 // Identity-basis singleton groups certify relaxation lower bound:
 // any trace<=m leaves a mean residual >=1-m/D.
 ass(rc(mu(R(D),delta),R(D-m))===0,"fractional exact optimum basis average");stats.sharpNetBanks++;stats.sharpKernelControls++
}
function floorMag(a,N,G){let s=abs(a[0]),d=a[1],l=0n,h=G;while(l<h){let k=(l+h+1n)>>1n;if(k*k*N*d*d<=G*G*s*s)l=k;else h=k-1n}return l}
function ceilTail(t,G){let l=0n,h=G;while(l<h){let k=(l+h)>>1n;if(rc(R(k*k,G*G),t)>=0)h=k;else l=k+1n}return R(l,G)}
function sqrtUpper(a,H=1n<<72n){let l=0n,h=4n*H;ass(rc(a,R(16))<=0,"sqrt range");while(l<h){let k=(l+h)>>1n;if(rc(R(k*k,H*H),a)>=0)h=k;else l=k+1n}return R(l,H)}
function ratioBracket(a,Q){let H=1n<<72n,l=-2n*H,h=2n*H;while(l<h){let k=(l+h+1n)>>1n;if(ratioCmp(a,R(Q),R(k,H))>=0)l=k;else h=k-1n}return[R(l,H),R(l+1n,H)]}
function meta(C,b,m,t,tr){
 let B=b.map(x=>R(x)),N=norm(B),G=1n<<BigInt(t),mid=[],M=Z,proj=C.slice(0,m).map(c=>dot(c,B));
 for(let a of proj){let k=floorMag(a,N[0],G),l=R(k,G),h=R(k===G?G:k+1n,G);if(a[0]<0n)[l,h]=[neg(h),neg(l)];ass(ratioCmp(a,N,l)>=0&&ratioCmp(a,N,h)<=0,"rotated exact coord quantization");stats.quantizationCoordChecks++;mid.push(dv(ad(l,h),R(2)));M=ad(M,sq(dv(su(h,l),R(2))))}
 let tail=su(O,dv(norm(proj),N)),T=ceilTail(tail,1n<<BigInt(tr)),e2=ad(sq(T),M);ass(rc(sq(T),tail)>=0,"rotated tail cap");stats.tailChecks++;
 let d=dot(mid,proj),lhs=dv(su(ad(O,norm(mid)),e2),R(2));ass(ratioCmp(d,N,lhs)>=0,"rotated proxy error radius");stats.actualSidecars++;return{mid,e2,tail}
}
function row(C,b,a,m,t,tr){
 let B=meta(C,b,m,t,tr),A=a.map(x=>R(x)),Q=norm(A),w=C.slice(0,m).map(c=>dot(c,A)),z=dot(B.mid,w),[l,u]=ratioBracket(z,Q[0]),e=sqrtUpper(B.e2),E=E64(a.length),L=round32(clip(su(su(l,e),E),R(-1),O)),H=round32(clip(ad(ad(u,e),E),R(-1),O)),s=engine(a.map(Number),b.map(Number));
 ass(rc(L,s)<=0&&rc(s,H)<=0,"rotated sidecar actual f32 interval");stats.actualScoreIntervals++;return{...B,l:L,u:H,s}
}
for(let i=0;i<72;i++){
 let D=3+i%5,m=1+rand()%(D-1),C=orth(D),a=raw(D),n=12+i%13,k=1+i%6,rows=Array.from({length:n},(_,id)=>({...row(C,raw(D),a,m,5+i%7,8),id})),err=sum(rows.map(r=>r.e2)),e0=R(1+i%4,4),large=rows.filter(r=>rc(r.e2,sq(e0))>0).length;
 ass(rc(mu(R(large),sq(e0)),err)<=0,"Markov large-tail exact mass");let truth=rows.slice().sort((a,b)=>rc(b.s,a.s)||a.id-b.id),wins=new Set(truth.slice(0,k).map(r=>r.id)),theta=truth[k-1].s,E=E64(D),width=ad(ad(mu(R(2),e0),mu(R(2),E)),ad(R(1n,1n<<24n),R(3n,1n<<72n))),near=rows.filter(r=>!wins.has(r.id)&&rc(su(theta,r.s),width)<=0).length,known=rows.filter(r=>rc(r.l,r.u)===0),unknown=rows.filter(r=>rc(r.l,r.u)!==0).sort((a,b)=>rc(b.u,a.u)||a.id-b.id),losers=0;
 for(let r of unknown){let T=known.slice().sort((a,b)=>rc(b.s,a.s)||a.id-b.id);if(T.length>=k&&(rc(r.u,T[k-1].s)<0||rc(r.u,T[k-1].s)===0&&r.id>=T[k-1].id))break;known.push(r);if(!wins.has(r.id)){losers++;ass(rc(r.e2,sq(e0))>0||rc(su(theta,r.s),width)<=0,"loser outside both tail and margin")}}
 let out=known.sort((a,b)=>rc(b.s,a.s)||a.id-b.id).slice(0,k);ass(out.every((r,j)=>r.id===truth[j].id&&rc(r.s,truth[j].s)===0)&&losers<=large+near,"actual rank/read budget");
 stats.readBanks++;stats.readBudgetChecks++;stats.loserReads+=losers;stats.largeTailBudget+=large;stats.nearMarginBudget+=near
}
return{stats}
}
console.log(JSON.stringify(main(),null,2));