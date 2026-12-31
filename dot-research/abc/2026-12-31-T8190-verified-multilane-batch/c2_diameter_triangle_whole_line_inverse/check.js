"use strict";
const A=(v,m)=>{if(!v)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,k)=>a.map(x=>x*k),add=(a,b)=>a.map((x,i)=>x+b[i]),norm=a=>dot(a,a);
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
let stats={triangularBanks:0,actualDiameterChecks:0,actualAltitudeChecks:0,radialWitnesses:0,chordAngleChecks:0,realSphereSigns:0,thinEndpointBanks:0,actualThinCloudPoints:0,longIntermediateChords:0,endpointPartitionChecks:0};
for(let M of [1000n,10n**10n,10n**60n]){
 // Several real triangles with off-diameter heights ranging from constant fraction
 // down to extremely small; scale rational altitude using integer stock.
 for(let kind=0;kind<4;kind++){let D=8n*M,A0=[0n,0n,0n],B=[D,0n,0n],C=kind===0?[4n*M,3n*M,0n]:kind===1?[4n*M,1n,0n]:kind===2?[M,M,1n]:[7n*M,1n,1n];
 let u=sub(C,A0),v=sub(C,B),ellA=norm(u),ellB=norm(v),D2=D*D,h2=C[1]*C[1]+C[2]*C[2];A(ellA<=D2&&ellB<=D2,"true diameter");stats.actualDiameterChecks++;
 A(norm(cross(sub(B,A0),sub(C,A0)))===D2*h2,"actual diameter altitude");stats.actualAltitudeChecks++;
 A(norm(cross(u,v))*ellA*ellB===D2*h2*ellA*ellB&&norm(cross(u,v))>=h2*D2&&ellA*ellB<=D2*D2,"true chord angle denominator");stats.chordAngleChecks++;
 for(let [P,Q,W] of [[A0,C,B],[B,C,A0]]){let fourR=norm(sub(scale(W,2n),add(P,Q))),fourEll=norm(sub(P,Q)),other=norm(sub(W,Q));A(fourR-fourEll===2n*(D2+other-fourEll)&&fourR-fourEll>=2n*other,"true radial contrast identity and lower");A(fourR<=4n*D2&&other>=h2,"true bounded witness radius");A((fourR-fourEll)*2n*D2>=h2*fourR,"radial fractional contrast >=height^2/(2D^2)");stats.radialWitnesses++}
 // actual ordinary exclusive balls on these stock points, to check physical anchor labels.
 for(let i=0;i<3;i++){let P=[A0,B,C],center=P[i];for(let j=0;j<3;j++){A((norm(sub(P[j],center))<1n)===(i===j),"actual strict exclusive ball");stats.realSphereSigns++}}
 stats.triangularBanks++;}
 // Near-line physical cloud with balanced interior point or endpoint-cluster-only.
 for(let balanced of [false,true]){let D=10n*M,A0=[0n,0n,0n],B=[D,0n,0n],P=[A0,B,[1n,1n,0n],[D-1n,0n,1n]];if(balanced)P.push([4n*M,1n,1n]);
 A(P.every(p=>p[1]*p[1]+p[2]*p[2]<=2n),"actual whole cloud near diameter line");stats.actualThinCloudPoints+=P.length;stats.thinEndpointBanks++;
 let C=P[P.length-1],dA=norm(sub(C,A0)),dB=norm(sub(C,B));
 if(!balanced){for(let p of P){A(norm(sub(p,A0))<=2n||norm(sub(p,B))<=2n,"actual two endpoint groups");stats.endpointPartitionChecks++;}}
 else{A(dA>=M*M&&dB>=M*M,"true balanced point");
 let p=dA>=dB?A0:B,W=dA>=dB?B:A0,U=sub(C,p),fourR=norm(sub(scale(W,2n),add(p,C))),fourEll=norm(U),other=norm(sub(C,W));
 A(4n*fourEll>=D*D&&fourR-fourEll>=2n*other&&(fourR-fourEll)*2n*D*D>=M*M*fourR,"usable long chord with actual radial witness");
 A(norm(cross(U,[1n,0n,0n]))<=2n&&norm(U)>=D*D/4n,"actual long chord near diameter axis");stats.longIntermediateChords++;}
 }
}
console.log({complete:true,physical:stats});
