'use strict';
// Independent exact angular certificate: actual hyperboloid sites from rational normalized angles.
const g=(a,b)=>b?g(b,a%b):a;
const assert=(v,s)=>{if(!v)throw Error(s)};
const mod=(x,m)=>((x%m)+m)%m;
const min=(a,b)=>a<b?a:b;
const ceil=(a,b)=>Math.floor((a+b-1)/b);
function testStock(m,q,den,C,U,T){
 const K=ceil(m,q),P=U.concat(T);
 assert(U.length===m&&new Set(P).size===P.length&&P.every(x=>0<=x&&x<C),'distinct stock');
 const dist=(a,b)=>{let d=Math.abs(a-b);return Math.min(d,C-d)};
 let pu=0,dt=0,tt=0,uu=0,ties=0,trueCount=0,falseCount=0, minMargin=den;
 let selected=[];for(let i=0;i<K;i++)selected.push(Math.floor((2*i*m+1)/(2*K)));
 for(let i=0;i<P.length;i++){
   let cu=0,ct=0,hit=false;
   for(let l=0;l<P.length;l++){
     let d=dist(P[i],P[l]);let yes=d<den;let margin=Math.abs(d-den);
     minMargin=min(minMargin,margin);if(d===den)ties++;
     if(yes){trueCount++;if(l<m)cu++;else ct++;}else falseCount++;
     if(i>=m&&l<m){
       const expect=mod(l-(i-m),m)<q;
       assert(yes===expect,'every T sees exactly indexed q U');
     }
   }
   assert(cu>=q,'primal on U');
   if(T.length)assert(ct<=q,'dual on T');
   else assert(cu===q,'regular dual on U');
   if(i<m){uu+=cu;dt+=ct;if(T.length)assert(ct===q,'each U q incident T');}
   else{pu+=cu;tt+=ct;assert(cu===q,'T primal equality');}
   hit=selected.some(l=>dist(P[i],U[l])<den);assert(hit,'explicit ceil cover');
 }
 assert(ties===0,'strict full physical bank');
 return {m,q,K,W:m+'/'+q,total:P.length,comparisons:P.length*P.length,trueCount,falseCount,ties,minMarginUnits:minMargin,primalIncidenceOnU:uu,primalIncidenceOnT:pu,dualU:dt,dualT:tt,selected};
}
function even(m,q,D,save=false){
 const GCD=g(m,q-1),l=(q-1)/GCD,h=q/2,u=(GCD-1)/2;
 assert(m%2===1&&q%2===0&&g(m,q)===1&&GCD>=3&&l%2===1,'scope');
 const den=8*D*l,ep=8*l,beta=l,small=6*l,period=8*(2*D-1),big=(period-(GCD-2)*small)/2,b=l*period,C=(m/GCD)*period;
 assert(big-small>beta&&C>6*den,'admissible epsilon and hyperbolic radius');
 assert(den===8*D*l&&b===2*den-ep&&small*4===3*ep&&beta*8===ep,'integer units');
 let gap=Array(GCD).fill(small);gap[0]=gap[u]=big;
 let U=[],pos=0;for(let i=0;i<m;i++){U.push(pos);pos+=gap[i%GCD]}
 assert(pos===C,'periodic circumference');
 let e=Array(GCD).fill(null);for(let t=1;t<=GCD;t++)e[(t*h)%GCD]=t%2?-beta:beta;
 assert(e.every(x=>x!==null),'h residue visits');
 let T=U.map((x,i)=>mod(x+b/2+e[i%GCD],C));
 const theta=i=>U[mod(i,m)]+Math.floor(i/m)*C;
 let numShort=0,numLong=0,numShortT=0;
 for(let i=0;i<m;i++){
   assert(theta(i+q-1)-theta(i)===b,'all q−1 advances');
   const hh=theta(i+h)-theta(i),hm=theta(i+h-1)-theta(i);
   assert(hm<=den-7*ep/8,'h−1 upper');
   if(i%GCD===0){assert(hh>den,'unique long residue');numLong++;}
   else{assert(hh===den-beta,'short residue exact');numShort++;}
   let hhT=hh+e[(i+h)%GCD]-e[i%GCD];
   if(hhT<den)numShortT++;
   assert(!(hhT<den&&theta(i+2*h)-theta(i+h)+e[(i+2*h)%GCD]-e[(i+h)%GCD]<den),'no adjacent short T');
   assert(hm<b/2+e[i%GCD]&&b/2+e[i%GCD]<hh,'actual interleaving');
 }
 let ans={...testStock(m,q,den,C,U,T),GCD,l,D,r:C+'/'+(2*den),numShort,numLong,numShortT};
 if(save)ans.coordinates={den,C,U,T};
 return ans;
}
function regular(Rnum,Rden,m,q,save=false){
 // normalized turn: circumference 2r, equally spaced; half-angle unit den.
 let C=2*Rnum*m,den=Rden*m,U=Array.from({length:m},(_,i)=>2*Rnum*i);
 let ans={...testStock(m,q,den,C,U,[]),r:Rnum+'/'+Rden};
 if(save)ans.coordinates={den,C,U};
 return ans;
}
const stocks=[];
for(let m=9;m<=63;m+=2)for(let q=4;q<m;q+=2){
 if(g(m,q)!==1||g(m,q-1)<3||m<=3*(q-1))continue;
 // epsilon=1/D, small enough for big gap and r>3.
 stocks.push(even(m,q,100*m*(q+1),stocks.length<3));
}
const plateau=[];
for(let R=4;R<=23;R++){
 let m=R*R,q=R+1;
 let ans;
 if(R%2===0)ans=regular(R*R-1,R,m,q,R===4);
 else ans=even(m,q,R*(R+1)/2,R===5||R===7);
 assert(R*q*R===(R+1)*m,'plateau ratio identity');
 plateau.push(ans)
}
const beyond=[];
for(let R=5;R<=29;R+=2){
 // Just left of odd-R sharp endpoint r0=R−1/(R+1).
 let n=(R*R+R-1)*100-1,d=(R+1)*100,m=R*R+R-1,q=R+2;
 let ans=regular(n,d,m,q,R===5);
 assert(ans.K===R&&ans.K*q*R>(R+1)*m,'strict greater left of plateau');
 beyond.push(ans);
}
let excluded=0,oddNone=0,arith=0;
for(let R=4;R<=47;R++){
 // independent arithmetic candidate scan at proven left plateau endpoint.
 let b=R%2?R+1:R,a=R*b-1;
 // W0=m/q=R²/(R+1), floor r=R−1; cutoff q>r/(R−r)=a
 // is conservative after comparing the other two denominator limits.
 assert(a*(R+1)-R*R*b>=R+1,'baseline below r');
 let exc=0;
 for(let q=1;q<=a;q++){
  let lo=Math.floor(a*(q-1)/b)+1, hi=Math.floor(a*(q+1)/b);
  for(let m=lo;m<=hi;m++){
   if(m<q||g(m,q)!==1)continue;arith++;
   let K=ceil(m,q);
   if(K*q*R>(R+1)*m){
    assert(R%2===0&&q===R+2&&m===R*R+R-1&&g(m,q-1)===1,'only parity candidate');
    let t=(R*m-q)/(q-1);
    assert(Number.isInteger(t)&&t>=0&&q+t*(q-1)===R*m&&(t+1)*b===a*R,'sharp modular winding endpoint');
    exc++;
   }
  }
 }
 assert(exc===(R%2===0?1:0),'plateau exclusions')
 if(exc)excluded++;else oddNone++;
}
let modular=0,cycleTally=0;
for(let m=9;m<=101;m+=2)for(let q=2;q<m;q+=2){
 if(m<=3*(q-1)||g(m,q)!==1||g(m,q-1)!==1)continue;
 let t=0;while((q+t*(q-1))%m!==0)t++;
 let w=(q+t*(q-1))/m;
 assert(t<m&&w>=1&&w<=q-1,'modular winding search');
 assert(m*w-(t+1)*(q-1)===1,'explicit positive separation from span');
 modular++;cycleTally+=t+1;
}
const all=stocks.concat(plateau,beyond);
let out={gcdConstructionBanks:stocks.length,plateauBanks:plateau.length,oddLeftGreaterBanks:beyond.length,physicalStocks:all.length,sites:all.reduce((s,x)=>s+x.total,0),comparisons:all.reduce((s,x)=>s+x.comparisons,0),true:all.reduce((s,x)=>s+x.trueCount,0),false:all.reduce((s,x)=>s+x.falseCount,0),ties:all.reduce((s,x)=>s+x.ties,0),arithCandidates:arith,excludedEvenEndpoint:excluded,oddEndpointNone:oddNone,modularBanks:modular,modularCycleArcs:cycleTally,examples:stocks.filter(x=>x.coordinates),plateauExamples:plateau.filter(x=>x.coordinates),strictLeftExample:beyond[0]};
console.log(JSON.stringify(out,null,2));