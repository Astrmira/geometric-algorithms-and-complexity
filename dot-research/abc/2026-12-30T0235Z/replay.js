"use strict";
function parts(total,min=1){if(!total)return [[]];let A=[];for(let i=min;i<=total;i++)for(let L of parts(total-i,i))A.push([i,...L]);return A;}
function faceTypes(ell,b){
 let A=[];for(let O=0;O<=Math.floor(ell/2);O++)for(let M=0;M<=ell-2*O;M++)for(let B=0;B<=2*b;B+=2){let S=ell-2*O-M-B;if(S<0||S>2*(O+M+B))continue;
  if(B>0&&O+M<=1)continue; // joining bridge leaf subwalk with no old/match
  if(B===2&&(O===2&&M===0&&S<6||O===1&&M===1&&S<7||O===3&&M===0&&S<3))continue;
  if(!B&&!M){if(O<=2||O===3&&S>0)continue;}
  if(!B&&M===1&&O===1&&S!==2)continue;
  if(!B&&M===1&&O===2&&S>=5)continue;
  if(!B&&M===2&&O===1&&S>=5)continue;
  if(!B&&!O&&M===2&&S>4)continue;
  if(!B&&!O&&M===3&&S>6)continue;
  if(!B&&!M&&O===4&&S>4)continue;
  let H=O===3&&M===0&&B===0&&S===0?1:0,w=S+O-2*M;
  if(w>ell-4+H||S-M>ell-4)continue;
  A.push({ell,O,M,B,S,H,P:ell===5&&w===1?1:0,w});
 }
 return A;
}
let counts={},out=[];
for(let m=6;m<=9;m++)for(let X=1;X<=3;X++)for(let D=0;D<=3-X;D++){
 let b=3-X-D,r=17-m,F=31-m-X,types={};for(let ell=5;ell<=4+2*X;ell++)types[ell]=faceTypes(ell,b);
 for(let P of parts(2*X)){
  let L=P.length,Q=F-L,faces=[];
  function rec(i,S,M,O,B,H,pen,W,start){
   if(i===L){
    if(B!==2*b||S>2*m||M>16||O>3*r+D)return;
    if(2*m-S!==16-M)return;
    for(let a=0;a<=Math.floor((r+D)/2);a++)for(let c=0;c<=Q-a;c++){let q=Q-a-c;if(q+2*c!==2*m-S||2*a+q+O!==3*r+D)continue;
     let delta=r+D-2*a;if(W!==2+delta+2*c)throw Error("weight identity");
     if(!H&&pen)continue; // choose minimum D among all saturated maximum-m; deletion in no-H graph preserves saturation
     let Rmin=[0,3,5,6];let admiss=[];
     for(let h0=0;h0<=H;h0++){let h1=H-h0,R0=Rmin[h0]??3;if(delta<R0||pen+h1>2*D+delta-R0||!D&&(pen||h1))continue;admiss.push(h0);}
     if(!admiss.length)continue;
     let row={m,r,D,b,X,a,q,c,H,pen,delta,h0:admiss,faces:faces.slice()};out.push(row);
    }return;
   }
   let ell=4+P[i],A=types[ell];
   for(let j=start;j<A.length;j++){let f=A[j];if(S+f.S>2*m||M+f.M>16||O+f.O>3*r+D||B+f.B>2*b)continue;faces.push(f);rec(i+1,S+f.S,M+f.M,O+f.O,B+f.B,H+f.H,pen+f.P,W+f.w,P[i+1]===P[i]?j:0);faces.pop();}
  }
  rec(0,0,0,0,0,0,0,0,0);
 }
}
for(let row of out){let k=[row.m,row.D,row.b,row.X].join(",");counts[k]=(counts[k]||0)+1;}
if(out.some(x=>x.m===6||x.b!==0))throw Error('unexpected m6 or bridge profile');
console.log(JSON.stringify({counts,out},null,2));
