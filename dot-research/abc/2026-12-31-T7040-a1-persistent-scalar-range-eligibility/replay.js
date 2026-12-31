function main(){
let stats={asserts:0,blocks:0,labels:0,primaryNodes:0,secondaryNodes:0,topologyPairs:0,rectangleQueries:0,primaryQueryVisits:0,secondaryQueryVisits:0,binarySearchComparisons:0,rankChecks:0,selectChecks:0,pointUpdates:0,primaryPathCopies:0,secondaryPathCopies:0,oldVersionsPinned:0,oldRectangleChecks:0,exactQueries:0,oldExactQueries:0,exactRanks:0,actualScoreUppers:0,generatedGroups:0,rawScoreReads:0,emptyQueries:0,rangeEarlyEmptyGroups:0};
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

let seed=415917;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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

const dist=(a,b)=>norm(a.map((x,i)=>su(x,b[i])));
function point(t,C){let a=2*t*C,b=C*C-t*t,N=C*C+t*t;return{raw:[Math.fround(a),Math.fround(b),0],u:[R(a,N),R(b,N),Z]}}
function sqrtUpper(x){let H=1n<<40n,l=0n,h=2n*H;while(l<h){let m=(l+h)>>1n;if(rc(R(m*m,H*H),x)>=0)h=m;else l=m+1n}return R(l,H)}
const nil=()=>({c:0,min:Infinity}),merge=(a,b)=>({c:a.c+b.c,min:Math.min(a.min,b.min)});
function cmpItem(a,b){return a.attr-b.attr||a.e-b.e}
function lower(A,key){let l=0,h=A.length;while(l<h){let m=(l+h)>>1;stats.binarySearchComparisons++;if(cmpItem(A[m],key)<0)l=m+1;else h=m}return l}
function secondaryBuild(A,M,l,h){
 if(l===h)return null;stats.secondaryNodes++;
 if(h-l===1){let live=M.has(A[l].serial);return{l,h,c:live?1:0,min:live?A[l].id:Infinity}}
 let m=(l+h)>>1,a=secondaryBuild(A,M,l,m),b=secondaryBuild(A,M,m,h);return{l,h,a,b,...merge(a,b)}
}
function secUpdate(S,p,live,id){stats.secondaryPathCopies++;if(S.h-S.l===1)return{l:S.l,h:S.h,c:live?1:0,min:live?id:Infinity};let a=S.a,b=S.b;if(p<a.h)a=secUpdate(a,p,live,id);else b=secUpdate(b,p,live,id);return{l:S.l,h:S.h,a,b,...merge(a,b)}}
function secQuery(S,l,h){stats.secondaryQueryVisits++;if(!S||S.h<=l||S.l>=h)return nil();if(l<=S.l&&S.h<=h)return S;return merge(secQuery(S.a,l,h),secQuery(S.b,l,h))}
function mergeSorted(a,b){let out=[],i=0,j=0;while(i<a.length||j<b.length){if(j===b.length||i<a.length&&cmpItem(a[i],b[j])<=0)out.push(a[i++]);else out.push(b[j++])}return out}
function build(labels,mask,l,h){
 stats.primaryNodes++;let a,b,items;if(h-l===1)items=[labels[l]];else{let m=(l+h)>>1;a=build(labels,mask,l,m);b=build(labels,mask,m,h);items=mergeSorted(a.items,b.items)}
 let S=secondaryBuild(items,mask,0,items.length);stats.topologyPairs+=items.length;return{l,h,a,b,items,S}
}
function update(P,r,live){stats.primaryPathCopies++;let k=lower(P.items,r);ass(k<P.items.length&&P.items[k].serial===r.serial,"secondary point mapping failure");let S=secUpdate(P.S,k,live,r.id),a=P.a,b=P.b;if(a){if(r.e<a.h)a=update(a,r,live);else b=update(b,r,live)}return{...P,S,a,b}}
function sub(P,ranges){
 let out=nil();for(let [lo,hi] of ranges){let a=lower(P.items,{attr:lo,e:-Infinity}),b=lower(P.items,{attr:hi,e:Infinity});out=merge(out,secQuery(P.S,a,b))}return out
}
function rect(P,l,h,ranges){stats.primaryQueryVisits++;if(!P||P.h<=l||P.l>=h)return nil();if(l<=P.l&&P.h<=h)return sub(P,ranges);return merge(rect(P.a,l,h,ranges),rect(P.b,l,h,ranges))}
function ask(P,l,h,r){stats.rectangleQueries++;return rect(P,l,h,r)}
function select(P,j,ranges){let n=sub(P,ranges).c;if(j<0||j>=n)return null;while(P.a){let c=sub(P.a,ranges).c;if(j<c)P=P.a;else{P=P.b;j-=c}}return P.items[0]}
function normalizedRanges(raw){raw=raw.slice().sort((a,b)=>a[0]-b[0]);let out=[];for(let [l,h] of raw){if(!out.length||l>out[out.length-1][1])out.push([l,h]);else out[out.length-1][1]=Math.max(h,out[out.length-1][1])}return out}
function match(r,ranges){return ranges.some(([l,h])=>l<=r.attr&&r.attr<=h)}
function geo(labels,l,h){let C=labels[l],rad=sqrtUpper(labels.slice(l,h).map(r=>dist(C.u,r.u)).reduce(max)),N={C,rad,l,h,leaf:h-l===1?C:null,child:[]};if(h-l>1){let m=(l+h)>>1;N.child=[geo(labels,l,m),geo(labels,m,h)]}return N}
let blocks=[],serial=0;
for(let b=0;b<13;b++){
 let n=6+(b*7)%35,labels=[];for(let i=0;i<n;i++){let p=point(Number(rand()%71)-35,50);labels.push({id:serial*17%997,serial:serial++,e:i,attr:Number(rand()%19)-9,...p})}
 let mask=new Set(labels.filter(r=>rand()%100<85).map(r=>r.serial)),P=build(labels,mask,0,n),G=geo(labels,0,n);blocks.push({labels,mask,P,G});stats.blocks++;stats.labels+=n
}
// All IDs distinct within this total stock because serial count <997.
function compareRect(B,P,mask,ranges,lo,hi,old){
 let z=ask(P,lo,hi,ranges),v=B.labels.filter(r=>lo<=r.e&&r.e<hi&&mask.has(r.serial)&&match(r,ranges)),m=v.length?Math.min(...v.map(r=>r.id)):Infinity;ass(z.c===v.length&&z.min===m,"actual rectangle count/min");
 let all=B.labels.filter(r=>mask.has(r.serial)&&match(r,ranges)),p=Number(rand()%(B.labels.length+1)),rank=ask(P,0,p,ranges).c;ass(rank===all.filter(r=>r.e<p).length,"rank mismatch");stats.rankChecks++;
 let j=Number(rand()%(all.length+2))-1,sel=select(P,j,ranges);ass(sel===(j>=0&&j<all.length?all[j]:null),"select mismatch");stats.selectChecks++;if(old)stats.oldRectangleChecks++;
}
let saved=[];
function pin(){let v=blocks.map(B=>({B,P:B.P,mask:new Set(B.mask)}));saved.push(v);if(saved.length>4)saved.shift();stats.oldVersionsPinned++}
function rangesGen(i){if(i%13===0)return[[100,101]];if(i%11===0)return[[-100,100]];let A=[];for(let j=0;j<1+i%3;j++){let a=Number(rand()%23)-11,b=Number(rand()%23)-11;A.push([Math.min(a,b),Math.max(a,b)])}return normalizedRanges(A)}
function exactForest(V,ranges,q,k,old=false){
 let states=V.map(v=>v.P),E=E64(3),eligible=V.flatMap(v=>v.B.labels.filter(r=>v.mask.has(r.serial)&&match(r,ranges))),oracle=eligible.map(r=>({r,s:engine(q.raw,r.raw)})).sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id),n=V.reduce((s,v,i)=>s+ask(states[i],0,v.B.labels.length,ranges).c,0);ass(n===eligible.length,"exact range total mismatch");
 let want=Math.min(k,n),open=[],known=[];
 function add(i,N){let z=ask(states[i],N.l,N.h,ranges);if(!z.c){stats.rangeEarlyEmptyGroups++;return}let u=round32(clip(ad(min(O,ad(dot(q.u,N.C.u),N.rad)),E),R(-1),O));
  // Independent audit only; heap uses range-tree count/min and score upper.
  for(let r of V[i].B.labels.slice(N.l,N.h))if(V[i].mask.has(r.serial)&&match(r,ranges)){ass(rc(engine(q.raw,r.raw),u)<=0,"physical cluster upper excludes eligible");stats.actualScoreUppers++}
  open.push({i,N,u,min:z.min});stats.generatedGroups++
 }
 if(want)for(let i=0;i<V.length;i++)add(i,V[i].B.G);
 while(open.length&&want){open.sort((a,b)=>rc(b.u,a.u)||a.min-b.min);let x=open[0],K=known.slice().sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id);if(K.length>=want&&(rc(x.u,K[want-1].s)<0||rc(x.u,K[want-1].s)===0&&x.min>=K[want-1].r.id))break;open.shift();
  if(x.N.leaf){let r=x.N.leaf;known.push({r,s:engine(q.raw,r.raw)});stats.rawScoreReads++;states[x.i]=update(states[x.i],r,false)}else x.N.child.forEach(N=>add(x.i,N))
 }
 let out=known.sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,want);ass(out.length===want&&out.every((x,j)=>x.r.serial===oracle[j].r.serial&&rc(x.s,oracle[j].s)===0),"range-filtered exact forest rank");stats.exactRanks+=want;if(old)stats.oldExactQueries++;else stats.exactQueries++;if(!want)stats.emptyQueries++;
}
for(let i=0;i<600;i++){
 let B=blocks[rand()%blocks.length],r=B.labels[rand()%B.labels.length],live=!B.mask.has(r.serial);B.P=update(B.P,r,live);if(live)B.mask.add(r.serial);else B.mask.delete(r.serial);stats.pointUpdates++;
 let ranges=rangesGen(i),a=rand()%(B.labels.length+1),b=rand()%(B.labels.length+1);compareRect(B,B.P,B.mask,ranges,Math.min(a,b),Math.max(a,b),false);
 if(i%23===0){pin();for(let S of saved){let v=S[rand()%S.length];compareRect(v.B,v.P,v.mask,ranges,0,v.B.labels.length,true)}}
 if(i%11===0)exactForest(blocks.map(B=>({B,P:B.P,mask:B.mask})),ranges,point(Number(rand()%81)-40,50),Number(rand()%11),false)
 if(i%47===0&&saved.length)exactForest(saved[0],ranges,point(Number(rand()%81)-40,50),1+Number(rand()%8),true)
}
return{stats}
}
console.log(JSON.stringify(main(),null,2));