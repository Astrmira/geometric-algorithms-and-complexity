const text=x=>console.log(JSON.stringify(x));

const ks=[0,1,2], masks=[78,78,78], D=10n*(1n<<90n), E=1n<<60n, D2=D*D;
const id=(a,b,c)=>9*a+3*b+c;
const u=Array.from({length:27},(_,i)=>[Math.floor(i/9),Math.floor(i/3)%3,i%3]);
const isR=(a,b,c)=>masks[b]>>(3*a+c)&1;
const M=new Map, LP=[],RP=[], l=[],r=[];
const extremes=(F,i)=>{const c=ks.find(k=>!F.includes(k));return [ks.find(k=>k!==c),c,ks.findLast(k=>k!==c)].indexOf(i)};
const sq=x=>x*x;const ab=x=>x<0n?-x:x;
const root=x=>{if(x<2n)return x;let y=1n<<BigInt(Math.ceil(x.toString(2).length/2));while((y+x/y)/2n<y)y=(y+x/y)/2n;return y;};
for(const [a,b,c] of u){
 const z=id(a,b,c), il=ks.filter(i=>!isR(i,b,c)),ir=ks.filter(i=>isR(a,b,i));
 l[z]=BigInt(20*c+2+3*b+extremes(il,a))*D;r[z]=BigInt(20*a+2+3*b+extremes(ir,c))*D;

 M.set(z,[l[z],0n,0n]);M.set(108+z,[0n,r[z],D]);
}
for(const [a,b,c] of u){
 const z=id(a,b,c);
 if(isR(a,b,c)){const q=ks.filter(i=>i!==c).map(i=>r[id(a,b,i)]);const v=(q[0]+q[1])/2n; RP.push(v);M.set(54+z,[0n,v,D]);}
 else{const q=ks.filter(i=>i!==a).map(i=>l[id(i,b,c)]);const v=(q[0]+q[1])/2n; LP.push(v);M.set(54+z,[v,0n,0n]);}
}
const sqrtDisp=(own,far,radius)=>root((D2+sq(own)+sq(far)-sq(radius))/E-(D2+sq(far))/(E*E));
const broadRad=a=>a+D/5n;
const dist=(p,q)=>p.reduce((s,v,i)=>s+sq(v-q[i]),0n);

const W=[], want={1:0,2:0,3:0};
const record=(i,j,k,z,X=l[i],Y=r[j])=>W.push([i,j,k,z,X,Y]);
for(const [a,b,c] of u){
 const z=id(a,b,c);
 for(const k of [1,3]){
  const options=[];
  for(const b0 of ks.filter(v=>v!==b))for(const t of ks.filter(v=>k===1?v!==c:v!==a)) options.push(k===1?id(a,b0,t):id(t,b0,c));
  const g=k===1?a:c;
  const outer=g!==1;
  const selected=options;
  if(outer){
   const q=k===1?l[z]:r[z], t=BigInt(g===0?16:36)*D;
   const u=(sq(t)-D2-sq(q))/(2n*t);
   const e=(g===0?D:-D)/E;
   const lateral=(g===0?u:-u)/E;
   M.set(27*k+z,k===1?[q,lateral,e]:[lateral,q,D-e]);
  }else{
   const v=26n*D;
   const own=k===1?l[z]:r[z], neighbors=(k===1?LP:RP).filter(q=>ab(q-own)===D/2n);
   if(neighbors.length>1)throw Error("two adjacent");
   const d=(neighbors[0]>own?-1n:1n)*sqrtDisp(own,v,9n*D/2n);
   M.set(27*k+z,k===1?[own+d,v/E,D/E]:[v/E,own+d,D-D/E]);
  }
  for(const w of selected) record(k===1?z:w,k===1?w:z,k,z);
 }
}
const toward=(x,m)=>x+(m>x?D*2n/5n:-D*2n/5n);
for(const [a,b,c] of u)for(const x of ks.filter(v=>v!==a))for(const d of ks.filter(v=>v!==c)){
 const z=id(a,b,c),i=id(x,b,c),j=id(a,b,d);
 const [p,,t]=M.get(54+z),is=t===D;
 record(i,j,2,z,is?l[i]:toward(l[i],p),is?toward(r[j],M.get(54+z)[1]):r[j]);
}
if(M.size!==135||new Set(Array.from(M.values()).map(q=>q.join(','))).size!==135)throw Error("dups");
let min;
for(const [i,j,k,z,X,Y] of W) {
 want[k]++;
 const A=[0,...u[j],0], B=[0,...u[i],0];
 const all=[];for(let h=0;h<5;h++)if(A[h]===B[h])all.push(27*h+id(...A.slice(1,h+1).concat(B.slice(h+1,4))));
 const T=[i,27*k+z,108+j];
 if(all.join(',')!==T.join(','))throw Error('literal '+[all,T]);
 const Z=D/2n+(2n*l[i]*X-sq(l[i])-2n*r[j]*Y+sq(r[j]))/(2n*D), C=[X,Y,Z], radius=dist(C,M.get(i))+D2/(100n*E);
 for(const [v,q] of M){
   const slack=(radius-dist(C,q))*(T.includes(v)?1n:-1n);if(slack<=0n)throw Error('bad '+[i,j,k,z,v,slack]);if(min===undefined||slack<min)min=slack;
 }
}
if(W.length!==324||Object.values(want).some(v=>v!==108)||min!==D2/(100n*E))throw Error("unexpected summary");

const derive=(i,j,p=0,q=0)=>{
 const A=[0,...u[j],q],B=[p,...u[i],0];
 const out=[];for(let h=0;h<5;h++)if(A[h]===B[h])out.push(27*h+id(...A.slice(1,h+1).concat(B.slice(h+1,4))));
 return out;
};
const extra=[];
const e=D/E;
for(const [a,b,c] of u){
 const z=id(a,b,c);
 for(const d of ks.filter(v=>v!==b)){
  const j=id(a,d,c);
  extra.push([z,j,l[z],r[j],0,1,-1,0,derive(z,j,0,1)]);
  extra.push([z,j,l[z],r[j],1,0,1,4,derive(z,j,1,0)]);
 }
 if(isR(a,b,c)){
  for(const d of ks.filter(v=>v!==c)){
   const j=id(a,b,d),t=M.get(54+z)[1];
   extra.push([z,j,l[z],toward(r[j],t),1,0,1,4,derive(z,j,1,0)]);
  }
  const j=id(a,b,ks.find(v=>v!==c)),t=M.get(54+z)[1];
  extra.push([z,j,l[z],t,0,1,-1,0,derive(z,j,0,1)]);
 }else{
  for(const x of ks.filter(v=>v!==a)){
   const i=id(x,b,c),t=M.get(54+z)[0];
   extra.push([i,z,toward(l[i],t),r[z],0,1,-1,0,derive(i,z,0,1)]);
  }
  const i=id(ks.find(v=>v!==a),b,c),t=M.get(54+z)[0];
  extra.push([i,z,t,r[z],1,0,1,4,derive(i,z,1,0)]);
 }
}
const full=new Set();
for(let i=0;i<27;i++)for(let j=0;j<27;j++)for(let p=0;p<2;p++)for(let q=0;q<2;q++){
 const T=derive(i,j,p,q);if(T.length===3)full.add(T.join(','));
}
const distinct=new Set(W.map(([i,j,k,z])=>[i,27*k+z,108+j].join(',')));
const counts={};
for(const [i,j,X,Y,p,q,s,anchor,T] of extra){
 if(T.length!==3||distinct.has(T.join(','))||!full.has(T.join(',')))throw Error("incorrect or duplicated optional label triple "+T);
 distinct.add(T.join(','));
 const label=T.map(k=>Math.floor(k/27)).join('');
 counts[label]=(counts[label]??0)+1;
 const Z=D/2n+(2n*l[i]*X-sq(l[i])-2n*r[j]*Y+sq(r[j]))/(2n*D)+BigInt(s)*e/40n;
 const C=[X,Y,Z], radius=dist(C,M.get(anchor===0?i:108+j))+D2/(100n*E);
 for(const [v,P] of M){
  const slack=(radius-dist(C,P))*(T.includes(v)?1n:-1n);
  if(slack<=0n)throw Error("bad extra "+[i,j,p,q,T.join('.'),v,slack.toString()]);
  if(slack<min)min=slack;
 }
}
if(full.size!==621||distinct.size!==513||extra.length!==189||min!==D2/(100n*E))throw Error('final counts');
text({masks,full:full.size,realized:distinct.size,endpoint:W.length,counts,signs:distinct.size*M.size,minSlackIsEOver100:true});
