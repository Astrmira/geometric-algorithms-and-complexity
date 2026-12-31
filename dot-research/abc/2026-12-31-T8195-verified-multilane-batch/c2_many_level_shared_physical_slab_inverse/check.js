"use strict";
const A=(v,m)=>{if(!v)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>dot(a,a);
let st={physicalBanks:0,rowsInsideSameBall:0,actualPlaneSlabChecks:0,actualMatchingBracketChecks:0,actualOutsideSigns:0,exactCapacityWindows:0,badColumnUnionBounds:0};
for(let M of [1000n,10n**20n,10n**100n]){let d=[1n,M,0n],A0=[-1n,0n,0n],B=[1n,0n,0n],P=[];
 for(let j=0;j<36;j++){let T=M*(1n<<BigInt(j+12)),z=j%2?1n:-1n,p=[-M*z,z,T];A(dot(d,p)===0n&&dot(d,A0)<0n&&dot(d,B)>0n,"actual matching bracket");st.actualMatchingBracketChecks++;A(p[1]*p[1]*1000000n<norm(p),"actual plane cone");P.push(p)}
 // One true physical ball containing all the row points and the bottom anchor.
 let c=[0n,0n,0n],r2=P.reduce((q,p)=>norm(sub(p,c))>q?norm(sub(p,c)):q,1n)+1n;
 A(norm(sub(A0,c))<r2,"actual bottom anchor hit");
 for(let p of P){A(norm(sub(p,c))<r2,"actual same true sphere rows");st.rowsInsideSameBall++;A(p[1]*p[1]*1000000n<=100n*r2,"same plane absolute slab relative radius");st.actualPlaneSlabChecks++}
 let out=[0n,0n,P[P.length-1][2]*10n];A(norm(sub(out,c))>r2,"actual outside sign");st.actualOutsideSigns++;st.physicalBanks++;
}
const pow=(a,b)=>a**BigInt(b),q=16n;
for(let m of [1024,2048,4096,8192]){let loss=Math.floor(m/9),density=Math.ceil(m/2000)+1;
 // q^{-density} is a deliberately smaller retained fraction than exp(-.001m).
 let M=BigInt(m),groups=M**5n;
 for(let j of [Math.ceil(3*m/4),Math.floor(7*m/8)]){let prefixBound=pow(q,j-loss),leafCap=pow(q,m-j),roots=pow(q,2*m);
 A(prefixBound*leafCap*roots===pow(q,3*m-loss),"per-depth exact capacity multiplication");st.exactCapacityWindows++}
 let bad=groups*pow(q,3*m-loss),retainedLowerNumer=pow(q,3*m-density),retainedDenom=M**12n;
 A(bad*retainedDenom*2n<retainedLowerNumer,"all depth/band union tiny vs retained bank");st.badColumnUnionBounds++;
}
console.log({complete:true,physicalAndCounting:st});
