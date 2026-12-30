
const assert=(x,m)=>{if(!x)throw Error(m)};
function construct(rad){
 let N=rad[0],T=new Uint8Array(N);T[0]=1;
 for(let m of rad.slice(1)){let S=new Uint8Array(N*m);for(let i=0;i<N;i++){if(!T[i])S[i]=1;for(let q=2;q<m;q++)if(T[i])S[q*N+i]=1;}N*=m;T=S;}
 return T;
}
function replay(rad){
 let T=construct(rad),N=T.length,alpha=T.reduce((s,x)=>s+x,0),M=1,expected=1,R=T.slice(),checks=0,counts=[alpha];
 for(let j=0;j<rad.length;j++){let m=rad[j];if(j)expected=M+(m-3)*expected;let S=new Uint8Array(N);for(let i=0;i<N;i++)if(T[i])for(let a=1;a<m;a++){checks++;if(R[(i-a*M+N)%N]){S[i]=1;break;}}R=S;counts.push(S.reduce((s,x)=>s+x,0));M*=m;}
 assert(expected===alpha&&counts[counts.length-1]===0,'cyclic unsafe');
 let linear=0,cyclic=0,complete=0,full=0,paths=[];
 if(N<=256){
  let place=[1];for(let m of rad)place.push(place.at(-1)*m);
  for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){let P=place.map(z=>a+(b-a)%z);linear++;if(new Set(P).size===place.length){complete++;assert(!P.every(i=>T[i]),'linear unsafe');if(paths.length<4)paths.push(P);}}
  function rec(a,p,P){if(p===rad.length){cyclic++;assert(!P.every(i=>T[i]),'cyclic unsafe explicit');return}
   for(let j=1;j<rad[p];j++)rec(a,p+1,[...P,(P.at(-1)+j*place[p])%N]);}
  for(let a=0;a<N;a++)rec(a,0,[a]);
  let prod=rad.reduce((p,m)=>p*(m-1),1);assert(cyclic===N*prod,'cyclic pattern count');full=N-prod;
 }
 let noCarryUpper=N-rad.reduce((p,m)=>p*(m-1),1);
 return {rad,N,alpha,nocarryUpper:noCarryUpper,checks,counts,linear,complete,cyclic,paths,selected:N<=256?[...T].flatMap((x,i)=>x?[i]:[]):null}
}
let out=[];for(let m=3;m<=10;m++)for(let k=1;k<=5;k++)if(m**k<=100000)out.push(replay(Array(k).fill(m)));
for(let rad of [[2,3,2],[3,2,3],[2,2,2,2],[3,4,5],[4,3,6,5],[5,8,3,4],[10,7,5],[3,3,3,3,3,3]])out.push(replay(rad));

console.log(JSON.stringify(out,null,2));
