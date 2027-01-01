let seed=0x617293ad>>>0,ass=0,phys=0,inside=0,boundary=0,local=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function ri(a,b){return BigInt(a+rng()%(b-a+1));}
function abs(a){return a<0n?-a:a;}
function sum(a){return a.reduce((s,x)=>s+x,0n);}
function norm(a){return sum(a.map(x=>x*x));}
function ok(v){ass++;if(!v)throw Error("check "+ass);}
for(let d=1;d<=6;d++)for(let t=0;t<6000;t++){
 // Rational frame coordinates x=P/L, c=C/L, r=R/L.
 let L=ri(8,10000),P=Array.from({length:d},()=>ri(-20,20)),C=Array.from({length:d},()=>ri(-100,100)),R=ri(1,100);
 if(t%2===0){P=P.map(x=>x*L/BigInt(40*d));C=C.map(x=>x*L/20n);R=R*L/20n+1n;}
 if(t%17===0){C=P.slice();R=1n;}
 if(t%19===0){C=P.slice();C[0]+=R;}
 let pp=norm(P),cc=norm(C),D=L*L+pp,g=R*R-norm(P.map((x,i)=>x-C[i]));
 let phi=[...P.map(x=>2n*x*L),pp-L*L];
 ok(norm(phi)===D*D);
 let a=R*R-cc, B=a-L*L,W=[...C.map(x=>2n*x*L),-a-L*L],WW=norm(W);
 ok(WW-B*B===4n*L*L*R*R);
 let f=B*D+sum(W.map((w,i)=>w*phi[i]));
 ok(f===2n*L*L*g);phys++;
 let vs=[D,...phi.map(x=>2n*D+x)],cos=[B-2n*sum(W),...W];
 ok(vs.every(v=>v>=D&&v<=3n*D));
 ok(sum(cos.map((x,i)=>x*vs[i]))===f);
 let S=sum(cos.map((x,i)=>abs(x)*vs[i]));
 ok(S>=D*sum(W.map(abs)));
 ok(S*S<=BigInt((1+5*(d+1))**2)*D*D*WW); // loose exact upper vs sqrt(d+1)
 if(g===0n)boundary++;
 if(g>0n){
  inside++;
  ok(f>0n&&S>0n);
  if(pp<=L*L){
   // delta >= g_norm/(g_norm+4r+6)
   let lhs=f*f*(g+4n*R*L+6n*L*L)**2n;
   let rhs=g*g*D*D*WW;
   ok(lhs>=rhs);
   // A signed rational lower H0 <= true inside clearance, choose dyadic q/L.
   let H=BigInt(Math.floor(Number(R)*0.01));
   if(H<1n)H=1n;
   if(H<=R&&norm(P.map((x,i)=>x-C[i]))<=(R-H)**2n){
    // z=H*min(R,L)/L². delta >= z/(z+12)
    let znum=H*(R<L?R:L),zden=L*L;
    ok(f*f*(znum+12n*zden)**2n>=znum*znum*WW*D*D);
    local++;
   }
  }
 }
}
console.log(JSON.stringify({phys,inside,boundary,local,assertions:ass},null,2));
