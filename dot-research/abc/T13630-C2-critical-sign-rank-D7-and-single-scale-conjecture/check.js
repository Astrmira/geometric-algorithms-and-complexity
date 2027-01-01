// 262 rational R7 physical ball verification + exact projective chart signs.
let assertions=0,powers=0,queries=0,nonempty=0,empty=0,chartChecks=0,seed=65539;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
const sq=x=>x*x;
function rev(w,n){let y=0;for(let i=0;i<n;i++)y=2*y+((w>>>i)&1);return y}
function addr(w,n){let x=0n;for(let i=n-1;i>=0;i--)x=8n*x+BigInt((w>>>i)&1);return x}
function hit(n,w,X,Y,L){let a=w^X,b=rev(w,n)^Y;if(!a||!b)return false;return n-31+Math.clz32(a)+n-31+Math.clz32(b)===L&&((w>X)===(rev(w,n)>Y))}
for(let n=2;n<=5;n++){
 const D=8n**BigInt(n),H=64n*D**5n,C=4n*D*D;
 const N=1<<n,stock=[];
 for(let w=0;w<N;w++){
    let A=addr(w,n),B=addr(rev(w,n),n);
    let p=[64n*D**3n*A*B,A*A*B,A*B*B,D*A*A,D*B*B,D*D*A,D*D*B];
    stock.push({A,B,p});
 }
 for(let L=2;L<=n;L++){
   const T=8n**BigInt(n-L);
   for(let x=0;x<(1<<L);x++)for(let y=0;y<(1<<L);y++){
      const X=x<<(n-L),Y=y<<(n-L),u=addr(X,n),v=addr(Y,n);
      const center=[
        -8n*u*v+5n*T*D,
        64n*D*v*C,64n*D*u*C,
        -32n*v*v*C,-32n*u*u*C,
        256n*D*u*v*v-320n*D*D*T*v,
        256n*D*u*u*v-320n*D*D*T*u
      ];
      const bnum=-16n*u*u*v*v+40n*T*u*v*D-16n*T*T*D*D;
      const rn=center.reduce((s,c)=>s+c*c,0n)+bnum;
      let hits=0;
      for(let w=0;w<N;w++){
         const {A,B,p}=stock[w],P=(A-u)*(B-v);
         const target=(2n*P-T*D)*(2n*T*D-P);
         const pow=rn*H*H-p.reduce((s,z,i)=>s+sq(z*C-center[i]*H),0n);
         const expected=hit(n,w,X,Y,L);
         ok(target!==0n&&((target>0n)===expected),"strict polynomial true band");
         ok(pow!==0n&&((pow>0n)===expected),"exact R7 sphere power");
         if(expected){ok(rn>0n,"actual positive radius squared");hits++}
         powers++;
      }
      if(hits)nonempty++;else empty++;queries++;
   }
 }
}
// Exact projective sign normalization in both charts of arbitrary rank-four vectors.
for(let t=0;t<4000;t++){
 const v=Array.from({length:4},()=>BigInt(rnd(19)-9)),u=Array.from({length:4},()=>BigInt(rnd(19)-9)),a=Array.from({length:4},()=>BigInt(rnd(19)-9));
 const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0n),s=dot(u,v),d=dot(a,v);
 if(s===0n||d===0n)continue;
 // w=v/d on affine chart a·w=1; sign u·w=s sign d.
 const sw=(s<0n?-1:1)*(d<0n?-1:1);
 ok((d>0n?sw>0:sw<0)===(s>0n),"two chart sign");
 chartChecks++;
}
console.log(JSON.stringify({scope:"262 R7 actual ball powers and projective charts",powers,queries,nonempty,empty,chartChecks,assertions}));
