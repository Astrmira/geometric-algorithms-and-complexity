'use strict';
const C={"k":28,"m":16,"a":60,"b":44,"labels":[{"i":2,"u":"1131101582603130308","w":"79889"},{"i":2,"u":"1131101582581121476","w":"79889"},{"i":28,"u":"1131101582536998912","w":"16901291456529"},{"i":8,"u":"1131101582639665408","w":"13187089"},{"i":26,"u":"1131101582637662208","w":"4052628355089"},{"i":20,"u":"1131101582665449472","w":"25542866961"},{"i":18,"u":"1131101582715256832","w":"12775405585"}],"queries":[{"mask":0,"j":0,"s":"753037228532347460","t":"22434694"},{"mask":1,"j":0,"s":"1131101582603130308","t":"796705"},{"mask":2,"j":0,"s":"1131101582581121476","t":"7147361"},{"mask":3,"j":12,"s":"1131101582570553344","t":"197116147729"},{"mask":4,"j":0,"s":"1131101582550377136","t":"58275857"},{"mask":5,"j":0,"s":"1131101582603130308","t":"58275857"},{"mask":6,"j":0,"s":"1131101582581121476","t":"58275857"},{"mask":7,"j":16,"s":"1131101576094547968","t":"16901291456529"},{"mask":8,"j":0,"s":"1131101582639665522","t":"197973521"},{"mask":9,"j":10,"s":"1131101582602010624","t":"154018854929"},{"mask":10,"j":10,"s":"1131101582581039104","t":"158059542545"},{"mask":11,"j":12,"s":"1131101582570553344","t":"812670072849"},{"mask":12,"j":10,"s":"1131101582557970432","t":"133739132945"},{"mask":13,"j":10,"s":"1131101582602010624","t":"133739132945"},{"mask":14,"j":10,"s":"1131101582581039104","t":"133739132945"},{"mask":15,"j":12,"s":"1131101582570553344","t":"408617039889"},{"mask":16,"j":0,"s":"1131101582664242220","t":"125384721"},{"mask":17,"j":2,"s":"1131101582603130304","t":"58275857"},{"mask":18,"j":2,"s":"1131101582581121472","t":"326711313"},{"mask":19,"j":16,"s":"1131101576094547968","t":"8450674866193"},{"mask":20,"j":0,"s":"1131101582659901682","t":"58275857"},{"mask":21,"j":2,"s":"1131101582603130304","t":"595146769"},{"mask":22,"j":2,"s":"1131101582581121472","t":"595146769"},{"mask":104,"j":6,"s":"1131101582639742976","t":"8430106641"},{"mask":24,"j":0,"s":"1131101582639665530","t":"192493585"},{"mask":25,"j":10,"s":"1131101582602010624","t":"273057134609"},{"mask":26,"j":10,"s":"1131101582581039104","t":"273057134609"},{"mask":27,"j":12,"s":"1131101582570553344","t":"1028971378705"},{"mask":28,"j":0,"s":"1131101582639665470","t":"58275857"},{"mask":98,"j":6,"s":"1131101582581121024","t":"13060618257"},{"mask":97,"j":6,"s":"1131101582603124736","t":"5074663441"},{"mask":96,"j":6,"s":"1131101583053930496","t":"1786329105"},{"mask":32,"j":0,"s":"1131101582665797540","t":"129579025"},{"mask":33,"j":4,"s":"1131101582603129856","t":"3866703889"},{"mask":34,"j":4,"s":"1131101582581121024","t":"1182349329"},{"mask":35,"j":16,"s":"1131101576094547968","t":"13906877167633"},{"mask":36,"j":4,"s":"1131101582662965248","t":"595146769"},{"mask":37,"j":4,"s":"1131101582603129856","t":"595146769"},{"mask":38,"j":4,"s":"1131101582581121024","t":"595146769"},{"mask":88,"j":6,"s":"1131101582639300608","t":"2474194961"},{"mask":40,"j":4,"s":"1131101582639681024","t":"779696145"},{"mask":41,"j":10,"s":"1131101582602010624","t":"193046591505"},{"mask":42,"j":10,"s":"1131101582581039104","t":"74934990865"},{"mask":84,"j":2,"s":"1131101582715917888","t":"595146769"},{"mask":44,"j":4,"s":"1131101582639675904","t":"595146769"},{"mask":82,"j":6,"s":"1131101582581121024","t":"11064129553"},{"mask":81,"j":6,"s":"1131101582603124736","t":"11064129553"},{"mask":80,"j":2,"s":"1131101582717000416","t":"58275857"},{"mask":48,"j":0,"s":"1131101582665911630","t":"192493585"},{"mask":49,"j":4,"s":"1131101582603129856","t":"1400453137"},{"mask":50,"j":4,"s":"1131101582581121024","t":"1400453137"},{"mask":76,"j":6,"s":"1131101582639415296","t":"13480048657"},{"mask":52,"j":0,"s":"1131101582665778186","t":"58275857"},{"mask":74,"j":10,"s":"1131101582581039104","t":"13043841041"},{"mask":73,"j":10,"s":"1131101582602010624","t":"103238154257"},{"mask":72,"j":6,"s":"1131101582639357952","t":"7322810385"},{"mask":56,"j":4,"s":"1131101582639677440","t":"1400453137"},{"mask":70,"j":6,"s":"1131101582581121024","t":"13480048657"},{"mask":69,"j":6,"s":"1131101582603124736","t":"13480048657"},{"mask":68,"j":4,"s":"1131101582720664576","t":"595146769"},{"mask":67,"j":16,"s":"1131101576094547968","t":"8997846988817"},{"mask":66,"j":6,"s":"1131101582581121024","t":"4655233041"},{"mask":65,"j":6,"s":"1131101582603124736","t":"6853048337"},{"mask":64,"j":0,"s":"1131101582715366856","t":"254883857"}]};
const assert=(b,m)=>{if(!b)throw Error(m||"assertion")};
const bit=(x,r)=>Number(BigInt(x)>>BigInt(r-1)&1n),ones=n=>(1n<<BigInt(n))-1n;
class UF{
 constructor(){this.I=new Map();this.p=[];this.pot=[];this.sz=[];this.cycle=0;this.nonzero=[];}
 id(s){if(!this.I.has(s)){this.I.set(s,this.I.size);this.p.push(this.p.length);this.pot.push(0n);this.sz.push(1);}return this.I.get(s);}
 find(x){if(this.p[x]===x)return[x,0n];let[r,v]=this.find(this.p[x]);this.pot[x]^=v;this.p[x]=r;return[r,this.pot[x]];}
 add(s,t,w){let x=this.id(s),y=this.id(t),[a,u]=this.find(x),[b,v]=this.find(y);if(a===b){this.cycle++;let z=u^v^w;if(z)this.nonzero.push(z);return;}if(this.sz[a]>this.sz[b]){[a,b]=[b,a];[u,v]=[v,u];}this.p[a]=b;this.pot[a]=u^v^w;this.sz[b]+=this.sz[a];}
 value(s,anchor){if(!this.I.has(s))return 0n;let[a,v]=this.find(this.I.get(s)),[b,w]=this.find(this.id(anchor));return a===b?v^w:v;}
 bits(pref,n,anchor){let z=0n;for(let r=1;r<=n;r++)if(this.value(pref+":"+r,anchor))z|=1n<<BigInt(r-1);return z;}
}
function check(C,parity){
 const {k,m,a,b,labels,queries}=C;assert(a===k+2*m&&b===k+m);
 let pair=0,signs=0,keys=new Set();
 for(const x of labels){let U=BigInt(x.u),W=BigInt(x.w);assert(x.i>=1&&x.i<=k&&U<1n<<BigInt(a)&&W<1n<<BigInt(b));assert((U&ones(x.i-1))===0n&&W>>BigInt(x.i+m)===0n,'missing bits');for(let h=0;h<=m;h++){assert((bit(U,x.i+2*h)^bit(W,x.i+h))===parity(x.i,h),'pair');pair++;}}
 for(const q of queries){let S=BigInt(q.s),T=BigInt(q.t),mask=0;assert(q.j>=0&&q.j<=m&&S<1n<<BigInt(a)&&T<1n<<BigInt(b));for(let l=0;l<labels.length;l++){let {i,u,w}=labels[l],U=BigInt(u),W=BigInt(w);if((U>>BigInt(i+2*q.j-1))===(S>>BigInt(i+2*q.j-1))&&(W&ones(i+q.j))===(T&ones(i+q.j)))mask|=1<<l;signs++;}assert(mask===q.mask,'read mask');keys.add(Math.min(mask,127-mask));}
 assert(keys.size===64&&Array.from({length:64},(_,i)=>keys.has(i)).every(Boolean),'antipodal classes');return{pair,signs,classes:keys.size};
}
function residualType(){
 // q=4 local layer and query indices, the only nonzero paired horizontal
 // residue is U==2 mod 4 with corresponding W==1 or 3 mod 4.
 const U=new UF(),L=C.labels.map(x=>x.i*2),Q=C.queries.map(q=>({...q,j:q.j*2})),k=56,m=32,a=120;
 let Ei=new Map(),pairs=0,reads=0;
 for(let l=0;l<L.length;l++)for(let h=0;h<=m;h++){let r=L[l]+2*h,s=L[l]+h;if(r%4!==2)continue;assert(s%2===1);let key=L[l]+":"+h;if(!Ei.has(key))Ei.set(key,Ei.size);U.add("U"+l+":"+r,"W"+l+":"+s,1n<<BigInt(Ei.get(key)));pairs++;}
 for(let q=0;q<Q.length;q++)for(let l=0;l<L.length;l++)if(Q[q].mask&(1<<l)){for(let r=L[l]+2*Q[q].j;r<=a;r++)if(r%4===2){U.add("U"+l+":"+r,"S"+q+":"+r,0n);reads++;}for(let r=1;r<=L[l]+Q[q].j;r++)if(r%2===1){U.add("W"+l+":"+r,"T"+q+":"+r,0n);reads++;}}
 assert(U.nonzero.length===0,'symbolic cycle contradiction in residual type');return{vars:U.I.size,pairs,reads,distinctSymbols:Ei.size,cycles:U.cycle,nonzero:U.nonzero.length};
}
function embed(q,c,j0,extra,mono,kind,seed){
 assert(q%2===0);const d=q/2,k=c+14*q+extra,m=j0+8*q+extra,a=k+2*m,b=k+m,uo=c+2*j0,wo=c+j0,L=C.labels.map(x=>c+d*x.i),Q=C.queries.map(x=>({...x,j:j0+d*x.j}));
 const G=new UF(),P=new Map(),rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>20)&1;};
 function parity(i,h){let key=i+":"+h;if(!P.has(key)){let v;if(h>=j0&&h<=j0+8*q&&(h-j0)%d===0)v=mono;else if(kind===0)v=rand();else if(kind===1)v=((i+h)&1)&&((h>>1)&1);else v=1;P.set(key,v);}return P.get(key);}
 for(let l=0;l<L.length;l++)for(let h=0;h<=m;h++)G.add("U"+l+":"+(L[l]+2*h),"W"+l+":"+(L[l]+h),BigInt(parity(L[l],h)));
 for(let r=0;r<Q.length;r++)for(let l=0;l<L.length;l++)if(Q[r].mask&(1<<l)){for(let p=L[l]+2*Q[r].j;p<=a;p++)G.add("U"+l+":"+p,"S"+r+":"+p,0n);for(let p=1;p<=L[l]+Q[r].j;p++)G.add("W"+l+":"+p,"T"+r+":"+p,0n);}
 const MU=r=>uo+q*Math.floor(r/2)+(r%2),MW=r=>wo+d*r;
 for(let l=0;l<L.length;l++){
  for(let r=C.labels[l].i;r<=C.a;r++)G.add("U"+l+":"+MU(r),"ANCHOR",BigInt(bit(C.labels[l].u,r)));
  for(let r=1;r<=C.labels[l].i+C.m;r++)G.add("W"+l+":"+MW(r),"ANCHOR",BigInt(bit(C.labels[l].w,r)^mono));
 }
 for(let r=0;r<Q.length;r++){
  for(let p=1;p<=C.a;p++)G.add("S"+r+":"+MU(p),"ANCHOR",BigInt(bit(C.queries[r].s,p)));
  for(let p=1;p<=C.b;p++)G.add("T"+r+":"+MW(p),"ANCHOR",BigInt(bit(C.queries[r].t,p)^mono));
 }
 assert(!G.nonzero.length,'actual signed positive/anchor system');
 const labels=L.map((i,l)=>({i,u:String(G.bits("U"+l,a,"ANCHOR")),w:String(G.bits("W"+l,b,"ANCHOR"))}));
 const queries=Q.map((x,r)=>({j:x.j,mask:x.mask,s:String(G.bits("S"+r,a,"ANCHOR")),t:String(G.bits("T"+r,b,"ANCHOR"))}));
 const bank={k,m,a,b,labels,queries};
 return{bank,control:{q,c,j0,extra,mono,kind,variables:G.I.size,cycles:G.cycle,nonzero:G.nonzero.length,...check(bank,parity)}};
}
function physical(C){
 // Exact scaled open-ball power from explicit 5D point, center, and radius.
 const {k,m,a,b,labels,queries}=C,L=Math.max(4*k,k+m,1),pow=e=>8n**BigInt(e),D=4n*pow(4*L+4*b),Yden=pow(b);
 function digits(z,n,vertical){let x=0n;for(let r=1;r<=n;r++)if(bit(z,r))x+=pow(vertical?n-r:r);return x;}
 let count=0;
 const P=labels.map(p=>({...p,X:digits(p.u,a,false),Y:digits(p.w,b,true)}));
 for(const q of queries){let X=digits(q.s,a,false),Y=digits(q.t,b,true);
 for(let l=0;l<P.length;l++){let p=P[l],i=p.i,A=pow(i+2*q.j),B=pow(b-i-q.j),Ydiff=Y-p.Y,Xdiff=X-p.X,H=pow(8*i);
 let sc=A*A*(D/4n)-Xdiff*Xdiff*D-A*A*Ydiff*Ydiff*(D/(B*B))-(pow(4*i)+H)*(D/pow(4*L))-H*p.Y*p.Y*(D/pow(4*L+2*b))-H*p.Y**4n*(D/pow(4*L+4*b));
 assert((sc>0n)===!!(q.mask&(1<<l))&& (sc>D||sc< -D),'strict 5D power gap');count++;}
 }
 return count;
}
const base=check(C,()=>0),type=residualType(),controls=[];
for(const [q,c,j0,extra,mono,kind,seed] of [[2,0,0,0,0,0,19],[2,3,5,3,1,0,91],[4,0,0,0,0,1,3],[4,7,8,2,1,0,19],[6,1,2,0,1,1,11],[8,9,1,4,0,0,831],[10,4,7,1,1,2,28],[14,3,4,5,0,0,301],[20,1,9,5,1,0,1901]]){
 const {bank,control}=embed(q,c,j0,extra,mono,kind,seed);
 control.physical=physical(bank);controls.push(control);
}
const result={base,basePhysical:physical(C),residualType:type,controls,signedSigns:controls.reduce((s,b)=>s+b.signs,0),pairedBits:controls.reduce((s,b)=>s+b.pair,0),physicalPowers:controls.reduce((s,b)=>s+b.physical,0)};
console.log(JSON.stringify(result,null,2));