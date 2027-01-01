"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},stats={rankMatrices:0,veronese:0,nonStrictSharp:0,doublePencil:[]};
function det3(M){return M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);}
for(let z=0;z<1000;z++){let w=Array.from({length:6},(_,i)=>BigInt(1+(z*17+i*i*19+i*z)%997)),M=[[0n,w[0],w[1]],[w[2],0n,w[3]],[w[4],w[5],0n]];A(det3(M)===w[0]*w[3]*w[4]+w[1]*w[2]*w[5]&&det3(M)>0n,"strict rank");stats.rankMatrices++;}
for(let a=-10n;a<=10n;a++)for(let b=-7n;b<=7n;b++){if(!a&&!b)continue;let c=3n,x=b*2n,y=-2n*a;let f=a*a*x*x+2n*a*b*x*y+b*b*y*y+2n*a*c*x+2n*b*c*y+c*c;A(f===(a*x+b*y+c)**2n&&f===c*c,"Veronese support");stats.veronese++;}
for(let d=2;d<=20;d++){
 let r=Math.floor(d/2),T=Array.from({length:2*r},(_,i)=>BigInt(i+1));
 function prod(q,S){return S.reduce((v,a)=>v*(q[0]-a*q[1])**2n,1n)}
 for(let a of T){let q=[a,1n],f=prod(q,T.slice(0,r)),g=prod(q,T.slice(r));A((f===0n)!==(g===0n),"different exact zero directions");stats.nonStrictSharp++;}
 let poles=Array.from({length:d-1},(_,i)=>BigInt(4*i)),den=BigInt(10*d);
 function derivSign(num,dd){let Z=poles.map(a=>num-dd*a);A(Z.every(x=>x!==0n),"not a pole");let B=Z.reduce((s,z)=>s*z*z,1n),N=B*den;for(let z of Z)N-=dd*dd*(B/(z*z));return N>0n?1:N<0n?-1:0;}
 let checks=0;for(let a of poles){for(let s of [-1n,1n]){A(derivSign(a+s,1n)===1,"outer positive");A(derivSign(a*den+s,den)===-1,"inner negative");checks+=2;}}
 stats.doublePencil.push({d,rootIntervals:2*(d-1),checks});
}
console.log(JSON.stringify(stats,null,2));
