// Exact Eisenstein integer controls for sparse product-character cancellation.
let seed=20261229;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]+x[1]*y[1]],norm=x=>x[0]*x[0]+x[0]*x[1]+x[1]*x[1];
const z=[[1n,0n],[0n,1n],[-1n,1n],[-1n,0n],[0n,-1n],[1n,-1n]],zero=[0n,0n];
let out={banks:0,transforms:0,physicalWords:0,strict:0,coefficientBounds:0,radiusBounds:0,positiveRadiusBounds:0,powerBounds:0,positivePower:0,q6Power2Positive:0,by:{}};
for(let q of [2,3,6]){let step=6/q, qs=0;for(let rep=0;rep<72;rep++){let m=1+rnd(q===6?4:6),K=1+rnd(8),terms=Array.from({length:K},()=>({c:[BigInt(rnd(5)-2),BigInt(rnd(5)-2)],s:Array.from({length:m},()=>step*rnd(q))})),G=[];
for(let b=0;b<(1<<m);b++){let g=zero;for(let t of terms){let e=0;for(let j=0;j<m;j++)if(b>>j&1)e+=t.s[j];g=add(g,mul(t.c,z[e%6]));}G.push(g)}
if(norm(G[0])===0n)continue;let n=q**m,ss=G.reduce((a,b)=>a+norm(b),0n),sh=0n,hh=zero,support=0;
for(let a=0;a<n;a++){let aa=a,es=[];for(let j=0;j<m;j++){es.push((6-(3+step*(aa%q))%6)%6);aa=Math.floor(aa/q)}let h=zero;for(let b=0;b<G.length;b++){let e=0;for(let j=0;j<m;j++)if(b>>j&1)e+=es[j];h=add(h,mul(G[b],z[e%6]));}if(norm(h)>0n)support++;sh+=norm(h);hh=add(hh,h);out.transforms++}
if(sh!==ss*BigInt(n)||hh[0]!==G[0][0]*BigInt(n)||hh[1]!==G[0][1]*BigInt(n)||support>K*(q-1)**m||ss*BigInt(K*(q-1)**m)<norm(G[0])*BigInt(n))throw Error('failure');
const denom=BigInt(Math.min(n,K*(q-1)**m));for(let b=0;b<G.length;b++){if(norm(G[b])*BigInt(n)>BigInt(support)*ss)throw Error('coefficient bound');out.coefficientBounds++;}for(let r=0;r<m;r++){let A=0,outs=0n,out4=0n;for(let b=0;b<G.length;b++){let wt=0;for(let j=0;j<m;j++)wt+=b>>j&1;if(wt<=r)A++;else{let h=norm(G[b]);outs+=h;out4+=h*h}}let target=norm(G[0])*(BigInt(n)-BigInt(A)*denom);if(target>0n){out.positiveRadiusBounds++;if(outs*denom<target || out4*BigInt(G.length-A)*denom*denom<target*target)throw Error('radius lower')}out.radiusBounds++;for(let ell of [2,3]){let mass=0n;for(let b=0;b<G.length;b++){let wt=0;for(let j=0;j<m;j++)wt+=b>>j&1;if(wt>r)mass+=norm(G[b])**BigInt(ell);}let den=BigInt(Math.min(n,K**ell*(q-1)**m)),target=(norm(G[0])**BigInt(ell))*(BigInt(n)-BigInt(A)*den);if(target>0n){out.positivePower++;if(q===6&&ell===2)out.q6Power2Positive++;if(mass*den<target)throw Error('power radius lower');}out.powerBounds++;}}if(ss*BigInt(K*(q-1)**m)>norm(G[0])*BigInt(n))out.strict++;out.banks++;out.physicalWords+=G.length;qs++;
}out.by[q]=qs;}out;

console.log(JSON.stringify(out,null,2));
