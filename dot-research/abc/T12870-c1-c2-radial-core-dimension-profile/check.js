let assertions=0,physical=0,inside=0,parityQueries=0,paritySelections=0,cloneSigns=0,copySigns=0,bookkeeping=0;
function ok(v){assertions++;if(!v)throw Error("check "+assertions);}
function sq(x){return x*x;}
function norm(v){return v.reduce((s,x)=>s+x*x,0n);}
function d2(a,b){return norm(a.map((x,i)=>x-b[i]));}
function pop(x){let n=0;while(x){x&=x-1n;n++;}return n;}
let seed=0xc21e7b38>>>0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function bank(L){
 let Q=2**L,D=8n**BigInt(L),B=4096n*D*D,R=D*B**BigInt(L);
 let H=1n,rots=[];
 for(let j=1;j<=L;j++){let u=8n**BigInt(j),den=u*u+1n;H*=den;rots.push([u*u-1n,2n*u,den]);}
 let A=[],V=[];
 for(let t=0;t<Q;t++){
  let val=0n,x=1n,y=0n;
  for(let j=0;j<L;j++){
   let bit=(t>>(L-j-1))&1;val=val*B+BigInt(bit);
   let [a,b,den]=rots[j];
   if(bit){[x,y]=[x*a-y*b,x*b+y*a];}else{x*=den;y*=den;}
  }
  ok(x*x+y*y===H*H);A.push(val);V.push([x,y]);
 }
 let Den=512n*R*D*D*H,RR=R*Den,Ps=[],bs=[],par=[];
 for(let i=0;i<=L;i++){
  let uw=2**i,vw=2**(L-i),U=B**BigInt(i),Hh=8n**BigInt(i);
  let dx=U*(4n*Hh*Hh-1n)*(Den/(64n*Hh*Hh));
  for(let u=0;u<Q;u+=uw)for(let w=0;w<Q;w+=vw){
   let P=[A[u]*Den+dx,U*U*V[w][0]*D*D,U*U*V[w][1]*D*D];
   let idx=Ps.length;Ps.push(P);bs.push({i,u,w,uw,vw,U,Hh});if((u/uw)%2===0&&(w/vw)%2===0)par.push(idx);
  }
 }
 ok(Ps.length===(L+1)*Q);ok(par.length===(L+3)*Q/4);
 let Cs=[],masks=[],J=1n<<BigInt(20*(L+2)**2);
 for(let s=0;s<Q;s++)for(let t=0;t<Q;t++){
  let C=[A[s]*Den,R*V[t][0]*(Den/H),R*V[t][1]*(Den/H)];
  Cs.push(C);let mask=0n;
  for(let j=0;j<Ps.length;j++){
   let b=bs[j],hit=s>=b.u&&s<b.u+b.uw&&t>=b.w&&t<b.w+b.vw,g=RR*RR-d2(Ps[j],C);
   physical++;ok(hit?g>0n:g<0n);
   if(hit){inside++;
    ok(g*768n*b.Hh*b.Hh>Den*Den*b.U*b.U);
    ok(g*256n*b.Hh*b.Hh<=Den*Den*b.U*b.U);
    ok(g*J>4n*RR*RR); // actual clearance >2 eta_L
   }
  }
  for(let a=0;a<par.length;a++)if(d2(Ps[par[a]],C)<RR*RR)mask|=1n<<BigInt(a);
  masks.push(mask);parityQueries++;
 }
 return {L,Q,D,B,R,Den,RR,Ps,bs,par,Cs,masks,J};
}
for(let L=1;L<=5;L++){
 let b=bank(L),m=b.par.length,k0=Math.floor((L+3)/4);
 let test=(mask)=>{
  if(pop(mask)>=m/2)return;
  paritySelections++;
  ok(b.masks.some(q=>(q&mask)===0n&&pop(q)>=k0));
 };
 if(L<=3){for(let mask=0n;mask<(1n<<BigInt(m));mask++)test(mask);}
 else for(let t=0;t<500;t++){let mask=0n;for(let i=0;i<m;i++)if(rng()%100<30)mask|=1n<<BigInt(i);test(mask);}
 if(L<=3){
  let t=3n,Sc=20n*b.RR*(t+1n)*b.J,Rr=b.RR*Sc;
  let P=[];
  for(let id of b.par)for(let a=0n;a<t;a++)P.push({p:b.Ps[id].map((x,i)=>x*Sc+(i===0?a:0n)),id});
  let maxAbs=0n;for(let z of [...b.Ps,...b.Cs])for(let x of z){let a=x<0n?-x:x;if(a>maxAbs)maxAbs=a;}
  let Shift=10n*(maxAbs*Sc+Rr+t);
  for(let C0 of b.Cs){
   let C=C0.map(x=>x*Sc);
   for(let {p,id}of P){let inside0=d2(b.Ps[id],C0)<b.RR*b.RR,g=Rr*Rr-d2(p,C);
    ok(inside0?g>0n:g<0n);cloneSigns++;
    if(inside0)ok(g*b.J>=2n*Rr*Rr);
    let Other=p.map((x,i)=>x+(i===0?Shift:0n));ok(d2(Other,C)>Rr*Rr);copySigns++;
    let Cout=C.map((x,i)=>x+(i===0?Shift:0n));ok(d2(p,Cout)>Rr*Rr);copySigns++;
   }
  }
 }
}
for(let z=0;z<10000;z++){
 let N=1+Number(rng()%100000000),k=1+Number(rng()%N),etaExp=1+Number(rng()%100000);
 for(let d of [3,4]){
  let L=0;for(let j=1;j<=k&&8*2**j*k<=N&&((d===3?20*(j+2)**2:100*(j+1))<=etaExp);j++)L=j;
  if(!L)continue;
  let Q=2**L,k0=d===3?Math.floor((L+3)/4):L,M=d===3?(L+3)*Q/4:L*Q;
  let t=Math.ceil(k/k0),J=Math.floor(N/(t*M)),remainder=N-J*t*M;
  ok(k0<=k&&t*k0>=k&&t<=2*k/k0);
  ok(M<=2*Q*k0&&t*M<=N/2);
  ok(J>=N/(2*t*M)&&remainder>=0&&remainder<t*M);
  ok(J*M>=N*k0/(4*k));bookkeeping++;
 }
}
console.log(JSON.stringify({physical,inside,parityQueries,paritySelections,cloneSigns,copySigns,bookkeeping,assertions},null,2));
