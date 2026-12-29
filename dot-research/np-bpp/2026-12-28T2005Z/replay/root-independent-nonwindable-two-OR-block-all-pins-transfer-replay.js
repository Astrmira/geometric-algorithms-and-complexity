function replay(){function A(x){if(!x)throw Error("identity")}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
let out={partialPins:0,Fourier:0,downward:0,Mobius:0,nonwindablePartitions:0,controls:[]};
for(let code=0;code<81;code++){let st=[],c=code,free=0;for(let i=0;i<4;i++){st.push(c%3-1);c=Math.floor(c/3);if(st[i]===-1)free|=1<<i}function spin(y,i){return st[i]===-1?((y>>i)&1):st[i]}
let C=Array(16).fill(0n);for(let x=free;;x=(x-1)&free){let L=spin(x,0)|spin(x,1),R=spin(x,2)|spin(x,3),f=2n+15n*BigInt(L+R);for(let S=free;;S=(S-1)&free){let char=pop(S&~x)%2?-1n:1n;C[S]+=f*char;if(S===0)break}if(x===0)break}
let abs=C.map(x=>x<0n?-x:x),w=Array(16).fill(0n);for(let T=free;;T=(T-1)&free){out.Fourier++;for(let S=free;;S=(S-1)&free){if((S&T)===T)w[T]+=((pop(S)-pop(T))%2?-1n:1n)*abs[S];if(S===0)break}w[T]*=1n<<BigInt(pop(T));A(w[T]>=0n);for(let v=0;v<4;v++)if((free>>v&1)&&!(T>>v&1)){A(abs[T]>=abs[T|1<<v]);out.downward++}if(T===0)break}
for(let x=free;;x=(x-1)&free){let g=0n,m=0n;for(let S=free;;S=(S-1)&free){g+=(pop(S&~x)%2?-1n:1n)*abs[S];if((S&x)===S)m+=w[S];if(S===0)break}A(g===m);out.Mobius++;if(x===0)break}out.partialPins++}
function partitions(I){if(I.length===0)return[[]];let a=I[0],r=I.slice(1),out=[];for(let p of partitions(r))out.push([[a],...p]);for(let j=0;j<r.length;j++)for(let p of partitions(r.filter((_,i)=>i!==j)))out.push([[a,r[j]],...p]);return out}
function support(x){return (x&3)===0||(x&12)===0}for(let M of partitions([0,1,2,3])){A(M.some(P=>{let z=P.reduce((m,i)=>m|1<<i,0);return !support(3^z)||!support(12^z)}));out.nonwindablePartitions++}
function mm(A,B){let C=A.map(r=>r.map(()=>0n));for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)for(let k=0;k<A.length;k++)C[i][j]+=A[i][k]*B[k][j];return C}
function trpow(T,n){let A=T.map((r,i)=>r.map((_,j)=>i===j?1n:0n));while(n){if(n&1)A=mm(A,T);T=mm(T,T);n>>=1}return A.reduce((s,r,i)=>s+r[i],0n)}
let raw=[[12994n,5760n],[1920n,1350n]],sgn=[[12544n,5760n],[1920n,0n]],prob=[1n,2n,1n];let rawSpin=prob.map((_,i)=>prob.map((p,j)=>(9604n+5880n*BigInt(+(i===2)+ +(j===2))+7200n*BigInt(i===2&&j===2))*p/4n));let trueSpin=prob.map((_,i)=>prob.map((p,j)=>(2n+15n*BigInt(+(i>0)+ +(j>0)))*p*128n));
for(let B of [5,10,20,40,80,160]){let R=trpow(raw,B),P=trpow(sgn,B);A(R===trpow(rawSpin,B)&&P===trpow(trueSpin,B));let log=(x)=>{let s=x.toString();return Math.log10(Number(s.slice(0,15)))+s.length-Math.min(15,s.length)};out.controls.push({B,N:33*B/5,m:11*B,P:P.toString(),Araw:R.toString(),log10R:log(R)-log(P)})}return out}
console.log(JSON.stringify(replay(),null,2));
