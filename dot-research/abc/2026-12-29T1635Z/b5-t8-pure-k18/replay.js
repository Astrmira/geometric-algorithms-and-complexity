"use strict";
const t=8,ck=(x,m)=>{if(!x)throw Error(m);},opt={};
for(let ell=5;ell<=10;ell++){
 let L=[];for(let O=0;O*2<=ell;O++)for(let M=0;M<=ell-2*O;M++)for(let B=0;B<=ell-2*O-M;B+=2){
  let S=ell-2*O-M-B;if(S>2*(O+M+B)||S>Math.floor(2*ell/3))continue;
  if(ell===5&&B)continue;
  let w=S+O-2*M;if(w>Math.floor(1.5*(ell-4))||ell===5&&w>1)continue;
  if(O===2&&M===0&&B===0&&S>=1)continue;
  if(O===3&&M===0&&B===0&&(S===1||S===2))continue;
  for(let Hs=Math.max(0,S-(O+M+B));Hs<=Math.min(S,4);Hs++){
   if(w>ell-4&&!(O===3&&M===0&&B===0&&(S===0||Hs>=1)))continue;
   let mod=(M+S-Hs)%2,minSame=O%2===mod?0:1;if(O<minSame)continue;
   L.push({ell,O,M,B,S,Hs,w,minSame,H:O===3&&S===0&&M===0&&B===0?1:0});
  }
 }opt[ell]=L;
}
function solve(n){
 let result=[],counts={},aggregateBeforeHomPureC=0;
 for(let D=0;D<=2;D++)for(let b=0;b<=2;b++){
  let X=3*t-4-n-D-b;if(X<1||1.5*X<n-2*t)continue;
  for(let m=0;m<=8;m++)for(let hs=0;hs<=Math.min(2,m);hs++)if(m-hs<=6)for(let hh=0;hh<=2-hs;hh++){
   let r=n-m,dm=m-hs,F=2-t+m+2*r+D+b;if(hh>r)continue;
   let rec=(rem,ell,last,L,Agg)=>{
    if(rem===0){
     let {S,M,B,O,Hs,H,minSame}=Agg;if(B!==2*b||H>2*D+3*hh||Hs>2*hs||S-Hs>2*dm||S>2*m||M>2*t)return;
     if(2*m-S!==2*t-M)return;
     let qf=F-L.length;
     for(let Cm=0;Cm<=Math.floor(dm/2);Cm++)for(let Ch=0;Ch<=(hs===2?1:0);Ch++){
      let Bm=2*dm-(S-Hs)-2*Cm,Bh=2*hs-Hs-2*Ch,C=Cm+Ch,A=qf-Bm-Bh-C;
      if(Math.min(Bm,Bh,A)<0||2*A>r+D||2*A+Bm+Bh+O!==3*r+D)continue;
      if(Bm+minSame>r+D+2*hh)continue;
      aggregateBeforeHomPureC++;
      let homPureC=Math.max(0,hh-(r+D-2*A));
      if(Bm+minSame+2*homPureC>r+D+2*hh)continue;
      result.push({n,m,hs,hh,D,b,X,r,A,Bm,Bh,Cm,Ch,L,minSame,homPureC});
      let key=[m,hs,hh,D,b,X].join(",");counts[key]=(counts[key]??0)+1;
     }
     return;
    }
    for(let e=ell;e<=Math.min(10,rem+4);e++)for(let i=(e===ell?last:0);i<opt[e].length;i++){
     let o=opt[e][i],a={};for(let k of Object.keys(Agg))a[k]=Agg[k]+o[k];
     if(a.B>2*b||a.Hs>2*hs||a.S-a.Hs>2*dm||a.M>2*t||a.O>3*r+D||a.H>2*D+3*hh)continue;
     rec(rem-(e-4),e,i,L.concat([o]),a);
    }
   };rec(2*X,5,0,[],{S:0,M:0,B:0,O:0,Hs:0,H:0,w:0,minSame:0});
  }
 }
 return {result,counts,aggregateBeforeHomPureC};
}
let R17=solve(17),R18=solve(18);ck(R18.result.length===0,"K18 face arithmetic survived");
ck(R17.result.every(p=>p.hs===2&&p.hh===0&&p.b===0&&p.D<=1),"unexpected K17 pattern");
console.log(JSON.stringify({faceTupleCounts:Object.fromEntries(Object.entries(opt).map(([e,a])=>[e,a.length])),K18:R18,K17:R17},null,2));