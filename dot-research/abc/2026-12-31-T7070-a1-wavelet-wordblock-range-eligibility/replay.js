function main(){
let stats={asserts:0,banks:0,labels:0,waveletNodes:0,staticBitWords:0,activeBlocks:0,permutationBits:0,sequenceOccurrences:0,rankCalls:0,selectCalls:0,globalIDLookupsA:0,globalIDLookupsB:0,partialScansA:0,partialScansB:0,persistentSummaryCopiesA:0,persistentSummaryCopiesB:0,pointUpdates:0,rectChecks:0,rankChecks:0,eligibleSelectChecks:0,oldVersionChecks:0,physicalQueries:0,physicalRanks:0,physicalUppers:0};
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

let seed=514716;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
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
function sqrtUpper(x){let H=1n<<40n,l=0n,h=2n*H;while(l<h){let m=(l+h)>>1n;if(rc(R(m*m,H*H),x)>=0)h=m;else l=m+1n}return R(l,H)}
const nil=()=>({c:0,min:Infinity}),merge=(a,b)=>({c:a.c+b.c,min:Math.min(a.min,b.min)}),bit=(x,i)=>Number((x>>BigInt(i))&1n);
function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
function mkBits(seq,mid,b){
 let words=[],pref=[0];for(let i=0;i<seq.length;i+=b){let w=0n;for(let j=0;j<b&&i+j<seq.length;j++)if(seq[i+j].ar>=mid)w|=1n<<BigInt(j);words.push(w);pref.push(pref.at(-1)+pc(w));stats.staticBitWords+=2}
 return{words,pref}
}
function rank1(t,p){stats.rankCalls++;let j=Math.floor(p/t.b),r=p%t.b;if(j===t.words.length)return t.pref[j];return t.pref[j]+pc(t.words[j]&((1n<<BigInt(r))-1n))}
function rankb(t,p,v){let x=rank1(t,p);return v?x:p-x}
function selectb(t,j,v){
 stats.selectCalls++;let l=0,h=t.words.length;
 function before(k){return v?t.pref[k]:Math.min(t.n,k*t.b)-t.pref[k]}
 while(l<h){let m=(l+h)>>1;if(before(m+1)<=j)l=m+1;else h=m}
 ass(l<t.words.length,"select bit out of range");let k=j-before(l),w=t.words[l];for(let a=0;a<t.b&&l*t.b+a<t.n;a++)if(bit(w,a)===v){if(k===0)return l*t.b+a;k--}throw Error("select failed")
}
function gid(t,p,variant){if(variant==="A")stats.globalIDLookupsA++;else stats.globalIDLookupsB++;let R=t.root;while(t.parent){p=selectb(t.parent,p,t.branch);t=t.parent}return R.labels[p].id}
function segBuild(A,l,h){if(h-l===1)return{l,h,...A[l]};let m=(l+h)>>1,a=segBuild(A,l,m),b=segBuild(A,m,h);return{l,h,a,b,...merge(a,b)}}
function segGet(S,p){while(S.h-S.l>1)S=p<S.a.h?S.a:S.b;return S}
function segUpdate(S,k,entry,v){if(v==="A")stats.persistentSummaryCopiesA++;else stats.persistentSummaryCopiesB++;if(S.h-S.l===1)return{l:S.l,h:S.h,...entry};let a=S.a,b=S.b;if(k<a.h)a=segUpdate(a,k,entry,v);else b=segUpdate(b,k,entry,v);return{l:S.l,h:S.h,a,b,...merge(a,b)}}
function segQuery(S,l,h){if(!S||S.h<=l||S.l>=h)return nil();if(l<=S.l&&S.h<=h)return S;return merge(segQuery(S.a,l,h),segQuery(S.b,l,h))}
function make(seq,lo,hi,b,parent,branch,root,live){
 let t={n:seq.length,lo,hi,b,parent,branch,root,blocks:[],child:[]};stats.waveletNodes++;stats.sequenceOccurrences+=seq.length;let A=[];
 let width=Math.max(1,Math.ceil(Math.log2(b))),field=(1n<<BigInt(width))-1n;
 for(let i=0;i<seq.length;i+=b){
  let L=seq.slice(i,i+b),perm=L.map((r,j)=>({id:r.id,j})).sort((a,b)=>a.id-b.id),rank=Array(L.length);
  perm.forEach((v,j)=>rank[v.j]=j);let packed=0n,mask=0n,mini=Infinity,c=0;
  for(let j=0;j<L.length;j++){packed|=BigInt(rank[j])<<BigInt(j*width);if(live.has(L[j].serial)){mask|=1n<<BigInt(j);mini=Math.min(mini,L[j].id);c++}}
  t.blocks.push({start:i,len:L.length,packed,width,field});A.push({c,min:mini,mask});stats.activeBlocks++;stats.permutationBits+=width*L.length
 }
 let S0=segBuild(A,0,A.length),SA={t,S:S0,children:[]},SB={t,S:S0,children:[]};
 if(hi-lo>1){let mid=(lo+hi)>>1;Object.assign(t,mkBits(seq,mid,b));for(let v of [0,1]){let a=seq.filter(r=>Number(r.ar>=mid)===v);ass(a.length>0,"compressed unique ranks should have nonempty children");let [x,y]=make(a,v?mid:lo,v?hi:mid,b,t,v,root,live);t.child.push(x.t);SA.children.push(x);SB.children.push(y)}}
 // Static node keeps no sequence array after building.
 return[SA,SB]
}
function localScan(t,block,mask,l,h,v,countOnly=false){
 let c=0,m=Infinity,pos=-1,best=Infinity;
 for(let j=l;j<h;j++)if(bit(mask,j)){c++;if(v==="A")stats.partialScansA++;else stats.partialScansB++;if(!countOnly){if(v==="A")m=Math.min(m,gid(t,block.start+j,v));else{let rank=Number((block.packed>>BigInt(j*block.width))&block.field);if(rank<best){best=rank;pos=j}}}}
 if(v==="B"&&pos>=0&&!countOnly)m=gid(t,block.start+pos,v);return{c,min:m}
}
function localQ(S,l,h,v,countOnly=false){
 if(l>=h)return nil();let t=S.t,p=Math.floor(l/t.b),q=Math.floor((h-1)/t.b),out=nil();
 if(p===q){let B=t.blocks[p],s=segGet(S.S,p);return localScan(t,B,s.mask,l-B.start,h-B.start,v,countOnly)}
 let left=t.blocks[p],right=t.blocks[q];out=merge(out,localScan(t,left,segGet(S.S,p).mask,l-left.start,left.len,v,countOnly));out=merge(out,localScan(t,right,segGet(S.S,q).mask,0,h-right.start,v,countOnly));if(p+1<q)out=merge(out,segQuery(S.S,p+1,q));return out
}
function query(S,l,h,a,b,v,countOnly=false){
 let t=S.t;if(l>=h||t.hi<=a||t.lo>=b)return nil();if(a<=t.lo&&t.hi<=b)return localQ(S,l,h,v,countOnly);
 ass(S.children.length===2,"partial attribute rank at leaf");let l1=rank1(t,l),h1=rank1(t,h);return merge(query(S.children[0],l-l1,h-h1,a,b,v,countOnly),query(S.children[1],l1,h1,a,b,v,countOnly))
}
function upd(S,p,lr,live,v){
 let t=S.t,b=Math.floor(p/t.b),B=t.blocks[b],old=segGet(S.S,b),j=p-B.start,mask=live?old.mask|(1n<<BigInt(j)):old.mask&~(1n<<BigInt(j)),z=localScan(t,B,mask,0,B.len,v),ss=segUpdate(S.S,b,{...z,mask},v),ch=S.children.slice();
 if(ch.length){let mid=(t.lo+t.hi)>>1,a=lr>=mid?1:0,pp=rankb(t,p,a);ch[a]=upd(ch[a],pp,lr,live,v)}
 return{t,S:ss,children:ch}
}
function eligibleSelect(S,k,a,b,v){let n=S.t.n,total=query(S,0,n,a,b,v,true).c;if(k<0||k>=total)return null;let l=0,h=n-1;while(l<h){let m=(l+h)>>1;if(query(S,0,m+1,a,b,v,true).c>k)h=m;else l=m+1}return S.t.root.labels[l]}
function point(t,C){let a=2*t*C,b=C*C-t*t,N=C*C+t*t;return{raw:[Math.fround(a),Math.fround(b),0],u:[R(a,N),R(b,N),Z]}}
function geo(labels,l,h){let C=labels[l],rad=sqrtUpper(labels.slice(l,h).map(r=>dist(C.u,r.u)).reduce(max)),t={C,rad,l,h,leaf:h-l===1?C:null,child:[]};if(h-l>1){let m=(l+h)>>1;t.child=[geo(labels,l,m),geo(labels,m,h)]}return t}
function makeBank(n,i){
 let attrs=Array.from({length:n},(_,j)=>({attr:i%4===0?j:Number(rand()%(2+i%17)),id:j,e:j,serial:j,...point(Number(rand()%71)-35,50)})),ids=attrs.map(x=>x.id);
 for(let j=n-1;j>0;j--){let p=rand()%(j+1);[ids[j],ids[p]]=[ids[p],ids[j]]}attrs.forEach((r,j)=>r.id=ids[j]);
 let ar=[...new Set(attrs.map(x=>x.attr))].sort((a,b)=>a-b),map=new Map(ar.map((x,j)=>[x,j]));attrs.forEach(r=>r.ar=map.get(r.attr));let live=new Set(attrs.filter(()=>rand()%100<80).map(r=>r.serial)),b=Math.max(1,Math.ceil(Math.log2(n+1))),root={labels:attrs},[A,B]=make(attrs,0,ar.length,b,null,null,root,live);
 stats.labels+=n;stats.banks++;return{attrs,ar,A,B,live,G:geo(attrs,0,n),root,b}
}
function check(S,A,B,live,l,h,a,b,old=false){
 let actual=S.attrs.filter(r=>l<=r.e&&r.e<h&&a<=r.ar&&r.ar<b&&live.has(r.serial)),z=actual.length?Math.min(...actual.map(r=>r.id)):Infinity;
 for(let [v,T] of [["A",A],["B",B]]){let r=query(T,l,h,a,b,v);ass(r.c===actual.length&&r.min===z,"wavelet exact count/min mismatch")}
 stats.rectChecks++;let all=S.attrs.filter(r=>a<=r.ar&&r.ar<b&&live.has(r.serial)),p=rand()%(S.attrs.length+1),rank=query(A,0,p,a,b,"A",true).c;ass(rank===all.filter(r=>r.e<p).length,"wavelet prefix rank");stats.rankChecks++;
 let j=Number(rand()%(all.length+2))-1;for(let [v,T] of [["A",A],["B",B]])ass(eligibleSelect(T,j,a,b,v)===(j>=0&&j<all.length?all[j]:null),"wavelet eligible select");stats.eligibleSelectChecks+=2;if(old)stats.oldVersionChecks++
}
function phys(S,a,b,q,k){
 let E=E64(3),actual=S.attrs.filter(r=>S.live.has(r.serial)&&a<=r.ar&&r.ar<b),truth=actual.map(r=>({r,s:engine(q.raw,r.raw)})).sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id),k0=Math.min(k,truth.length),open=[],known=[],T=S.B;
 function add(N){let z=query(T,N.l,N.h,a,b,"B");if(!z.c)return;let u=round32(clip(ad(min(O,ad(dot(q.u,N.C.u),N.rad)),E),R(-1),O));for(let r of actual.filter(r=>N.l<=r.e&&r.e<N.h)){ass(rc(engine(q.raw,r.raw),u)<=0,"physical wavelet filtered upper");stats.physicalUppers++}open.push({N,u,mi:z.min})}
 if(k0)add(S.G);
 while(open.length&&k0){open.sort((a,b)=>rc(b.u,a.u)||a.mi-b.mi);let x=open[0],K=known.slice().sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id);if(K.length>=k0&&(rc(x.u,K[k0-1].s)<0||rc(x.u,K[k0-1].s)===0&&x.mi>=K[k0-1].r.id))break;open.shift();if(x.N.leaf){let r=x.N.leaf;known.push({r,s:engine(q.raw,r.raw)});T=upd(T,r.e,r.ar,false,"B")}else x.N.child.forEach(add)}
 let out=known.sort((a,b)=>rc(b.s,a.s)||a.r.id-b.r.id).slice(0,k0);ass(out.length===k0&&out.every((r,j)=>r.r===truth[j].r&&rc(r.s,truth[j].s)===0),"wavelet filtered actual score rank");stats.physicalQueries++;stats.physicalRanks+=k0
}
for(let i=0;i<90;i++){let n=5+(i*17)%110,S=makeBank(n,i),old={A:S.A,B:S.B,live:new Set(S.live)};
 for(let z=0;z<25;z++){let r=S.attrs[rand()%n],on=!S.live.has(r.serial);S.A=upd(S.A,r.e,r.ar,on,"A");S.B=upd(S.B,r.e,r.ar,on,"B");if(on)S.live.add(r.serial);else S.live.delete(r.serial);stats.pointUpdates++;
  let l=rand()%(n+1),h=rand()%(n+1),a=rand()%(S.ar.length+1),b=rand()%(S.ar.length+1);check(S,S.A,S.B,S.live,Math.min(l,h),Math.max(l,h),Math.min(a,b),Math.max(a,b));if(z%7===0)check(S,old.A,old.B,old.live,0,n,Math.min(a,b),Math.max(a,b),true)
 }
 phys(S,rand()%S.ar.length,S.ar.length,point(Number(rand()%71)-35,50),6)
}
return{stats}
}
console.log(JSON.stringify(main(),null,2));