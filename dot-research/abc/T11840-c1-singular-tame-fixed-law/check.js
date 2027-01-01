
"use strict";
let assertions=0,horn=0,normals=0,focal=0,sites=0;
const ck=p=>{assertions++;if(!p)throw Error("failed")};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let a=1n;a<=8n;a++)for(let d=a+1n;d<=20n;d++){
 const Q=d*d+a*a,x=2n*a*d,l=2n*a*a,rr=Q-l;
 ck(x*x+rr*rr===Q*Q);
 for(let b=-4n;b<=4n;b++){
 const w=13n,U=w*w+b*b,V=[w*w-b*b,2n*w*b];
 // denominator Q U; c=(x,lV), n=(x,-rr V)
 const C=[x*U,l*V[0],l*V[1]],N=[x*U,-rr*V[0],-rr*V[1]],den=Q*U;
 ck(norm(N)===den*den);normals++;
 const F=C.map((z,i)=>z-N[i]);ck(F[0]===0n&&F[1]===Q*V[0]&&F[2]===Q*V[1]);ck(norm(F)===den*den);focal++;
 const power=norm(C.map((z,i)=>z-F[i]))-den*den;ck(power===0n);sites++;
 // Meridian tangent (rr,x V) and angular (0,-V_y,V_x) normal orthogonal.
 const tx=[rr*U,x*V[0],x*V[1]],ty=[0n,-V[1],V[0]];ck(dot(N,tx)===0n&&dot(N,ty)===0n);horn++;
 }
}
process.stdout.write(JSON.stringify({assertions,horn,normals,focal,sites})+"\n");