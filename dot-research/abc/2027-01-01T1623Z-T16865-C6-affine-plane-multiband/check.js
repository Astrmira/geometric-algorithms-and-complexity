"use strict";
const assert=(x)=>{if(!x)throw Error("assert")};
function census(p){
 let n=p*p,lines=Array.from({length:p+1},()=>Array(p).fill(0));
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){let b=x*p+y;for(let s=0;s<p;s++)lines[s][(y-s*x%p+p)%p]|=1<<b;lines[p][x]|=1<<b;}
 let counts=[0,0],orders=0,example=null;
 function go(used,cut,flags,perm){if(cut===n){let z=0;for(let s=0;s<=p;s++)if(flags>>s&1)z++;assert(z<=1);counts[z]++;orders++;if(z&&!example)example=perm.slice();return;}
 for(let b=0;b<n;b++)if(!(used>>b&1)){let U=used|(1<<b),F=flags;if(cut+1<n&&(cut+1)%p===0){for(let s=0;s<=p;s++)if(lines[s].every(L=>(L&U)===0||(L&U)===L))F|=1<<s;assert(!F||!(F&(F-1)));}perm.push(b);go(U,cut+1,F,perm);perm.pop();}
 }
 go(0,0,0,[]);return {p,n,orders,counts,example};
}
function witness(){
 let profiles=[[0,0,0],[3,0,-14],[15,20,-17],[0,0,0]],tasks=[[[0,1],-2,1,-2],[[2,3],-2,1,-2],[[0,2],-10,11,0],[[1,3],-1,2,0],[[0,3],2,5,1],[[1,2],13,5,1]];
 return tasks.map(([I,t,q,k])=>{let V=profiles.map(([A,B,C])=>A*q*q+B*t*q+C*t*t),[a,b]=I,signs=[];for(let c=0;c<4;c++)if(c!==a&&c!==b){let d=(b-a)*V[c]-(c-a)*V[b]+(c-b)*V[a];assert(d>0);signs.push(d)}
 let Dnum=4*(2*t+5*q),Dden=11*q;assert(Dnum>0);if(k>=0){assert(Dnum>=Dden*2**k&&Dnum<Dden*2**(k+1))}else{assert(Dnum*2**(-k)>=Dden&&Dnum*2**(-k-1)<Dden)}
 return {I,t,q,k,signs,Dnum,Dden};
 });
}
let result={census:[census(2),census(3)],witness:witness()};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(result));