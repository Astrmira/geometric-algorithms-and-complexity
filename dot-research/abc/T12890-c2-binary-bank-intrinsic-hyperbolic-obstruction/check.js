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

let fullPairs=0,alternativePairs=0,altSigns=0,outsiderChecks=0,inversions=0,queriesWithPairs=0,unused=0;
for(let L=2;L<=6;L++){
 let b=bank(L),{RR,Den,R,D,B}=b;
 let parset=new Set(b.par);
 let lookup=new Map(b.par.map(idx=>{let x=b.bs[idx];return [x.i+","+x.u+","+x.w,idx]}));
 for(let z=0;z<b.Cs.length;z++){
  let C=b.Cs[z],hits=[];
  for(let i=0;i<b.Ps.length;i++)if(d2(b.Ps[i],C)<RR*RR)hits.push(i);
  ok(hits.length===L+1);
  for(let a=0;a<hits.length;a++)for(let v=a+1;v<hits.length;v++){
   let i=hits[a],j=hits[v],li=b.bs[i],lj=b.bs[j];
   ok(li.i<lj.i);
   let dist=d2(b.Ps[i],b.Ps[j]),gi=RR*RR-d2(b.Ps[i],C),gj=RR*RR-d2(b.Ps[j],C);
   ok(dist*4096n>=Den*Den*lj.U*lj.U);
   ok(RR*RR*dist>=16n*D*D*B**BigInt(2*(L-li.i))*gi*gj);
   fullPairs++;
  }
  let eligible=hits.filter(i=>parset.has(i)&&b.bs[i].i>=2);
  for(let i of eligible){
   let li=b.bs[i],nw=li.w===0?2*li.vw:0,oi=lookup.get(li.i+","+li.u+","+nw);
   ok(oi!==undefined&&d2(b.Ps[oi],C)>RR*RR);
   let ep2=sq(256n*R),epnum=sq(li.U)*Den;
   ok(d2(b.Ps[i],b.Ps[oi])*ep2<=epnum*epnum);
   outsiderChecks++;
  }
  if(eligible.length<2){unused++;continue;}
  queriesWithPairs++;
  let gap=null;
  for(let i of b.par){let x=RR*RR-d2(b.Ps[i],C);if(x<0n)x=-x;if(gap===null||x<gap)gap=x;}
  for(let v=0;v<2;v++){
   let C2=C.map((x,i)=>x+(i===v?1n:0n)),r2=RR*RR+(v===0?gap/4n:-gap/4n);
   ok(r2>0n);
   for(let i of b.par){let g0=RR*RR-d2(b.Ps[i],C),g2=r2-d2(b.Ps[i],C2);ok(g0>0n?g2>0n:g2<0n);altSigns++;}
   let pole=[5n*RR,0n,0n],Cd=C2.map((x,i)=>x-pole[i]),A=norm(Cd)-r2;ok(A>0n);
   for(let a=0;a<eligible.length;a++)for(let v=a+1;v<eligible.length;v++){
    let i=eligible[a],j=eligible[v],li=b.bs[i],lj=b.bs[j],X=b.Ps[i],Y=b.Ps[j];
    let dist=d2(X,Y),gi=r2-d2(X,C2),gj=r2-d2(Y,C2);
    ok(li.i<lj.i&&gi>0n&&gj>0n);
    ok(r2*dist>=4n*D*D*B**BigInt(2*(L-li.i))*gi*gj);
    alternativePairs++;
    if((z+a+v)%5===0){
     let xx=X.map((x,k)=>x-pole[k]),yy=Y.map((x,k)=>x-pole[k]),dx=norm(xx),dy=norm(yy);
     let gx=r2*dx*dx-norm(xx.map((x,k)=>A*x-dx*Cd[k]));
     let gy=r2*dy*dy-norm(yy.map((x,k)=>A*x-dy*Cd[k]));
     let nd=norm(xx.map((x,k)=>dy*x-dx*yy[k]));
     ok(gx===gi*A*dx&&gy===gj*A*dy&&nd===dist*dx*dy);
     ok(nd*A*A*gi*gj===dist*gx*gy);
     inversions++;
    }
   }
  }
 }
}
console.log(JSON.stringify({physical,inside,fullPairs,alternativePairs,altSigns,outsiderChecks,inversions,queriesWithPairs,unused,assertions},null,2));
