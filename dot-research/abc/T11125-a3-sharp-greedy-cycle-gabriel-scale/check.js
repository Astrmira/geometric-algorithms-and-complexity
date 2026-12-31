const A=q=>{if(!q)throw Error("control")};
function check(P,S,name){
 let n=P.length,d=(a,b)=>(P[a][0]-P[b][0])**2n+(P[a][1]-P[b][1])**2n,o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)A(o(a,b,c)!==0n);
 let cy=[0,3,2,4,1],all=0;for(let i=0;i<n;i++)for(let t=0;t<n;t++)if(cy[i]!==t){let s=cy[i],x=cy[(i+1)%n],y=cy[(i+n-1)%n];A(d(x,t)<d(s,t)||d(y,t)<d(s,t));all++;}
 A(d(2,0)+d(2,1)<=d(0,1)&&d(0,2)<=d(1,2));
 let D=0n,diam;for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(d(a,b)>D){D=d(a,b);diam=[a,b];}
 return{name,points:P.map(p=>p.map(String)),S:String(S),diam,diamSq:String(D),edgeSq:String(d(0,1)),witnessSqSum:String(d(2,0)+d(2,1)),ratioApprox:Math.sqrt(Number(D)/Number(d(0,1))),rows:all};
}
let out=[check([[0n,0n],[1000n,0n],[200n,390n],[-220n,350n],[1840n,-250n]],1000n,"explicit-over-2")];
let tstar=.22396532780873044; // proposed rational approximations to r_*/(1+q_*)
for(let K of [100,1000,10000,100000,1000000]){
 let T=Math.round(tstar*K),bb=BigInt(K),cc=BigInt(T),den=bb*bb+cc*cc,rn=2n*bb*cc,qn=bb*bb-cc*cc,den2=den*den,M=1000000000000n,S=den2*M;
 let r=Number(rn)/Number(den),q=Number(qn)/Number(den),ax=r*r,ay=r*q,px=ax/2-Math.sqrt(3)*ay/2,py=ay/2+Math.sqrt(3)*ax/2;
 let A0=Math.hypot(1-px,py),yx=1+q*(1-px)/A0,yy=-q*py/A0,eps=1/K;
 px=(1-eps)*px+eps*ax/2;py=(1-eps)*py+eps*ay/2;yx=(1-eps)*yx+eps;yy=(1-eps)*yy+eps*eps;
 let approx=(x)=>BigInt(Math.round(x*Number(M)))*den2;
 let P=[[0n,0n],[S,0n],[rn*rn*M,rn*qn*M],[approx(px),approx(py)],[approx(yx),approx(yy)]];
 out.push({...check(P,S,"K="+K),K,T});
}
const D=10000000000n,lo=1819324801n,hi=1819324803n;
function pol(n){return 192n*n**4n-432n*n**3n*D+328n*n*n*D*D-96n*n*D**3n+9n*D**4n;}
A(pol(lo)*pol(hi)<0n);A(12n*hi*hi-16n*hi*D+3n*D*D>0n);
console.log(JSON.stringify({banks:out,rootBracket:{lo:String(lo),hi:String(hi),D:String(D),signs:[String(pol(lo)),String(pol(hi))]}},null,2));