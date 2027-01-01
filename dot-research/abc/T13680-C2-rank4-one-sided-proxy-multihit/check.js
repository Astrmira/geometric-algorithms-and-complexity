// Packet 264 exact finite iteration control.
let seed=76321,assertions=0,banks=0,rows=0,rounds=0,subsetChecks=0,totalSelected=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
const N=11,all=(1<<N)-1;
for(let z=0;z<200;z++){
 const m=3+rnd(4),t=rnd(m);
 const v=Array.from({length:N},()=>Array.from({length:4},()=>rnd(9)-4));
 let bank=[];
 for(let j=0;j<40;j++){
   const u=Array.from({length:4},()=>rnd(9)-4);
   const dot=v.map(a=>a.reduce((s,c,i)=>s+c*u[i],0));
   if(dot.some(x=>x===0))continue;let B=0;
   for(let i=0;i<N;i++)if(dot[i]>0)B|=1<<i;
   if(pc(B)<m)continue;
   let L=B,removed=0;
   for(let h=0;h<t;h++){
      const labels=Array.from({length:N},(_,i)=>i).filter(i=>L&(1<<i));
      if(!labels.length||rnd(3)===0)break;
      let p=labels[rnd(labels.length)];L^=1<<p;removed++;
   }
   let A=L;for(let i=0;i<N;i++)if(!(B&(1<<i))&&rnd(4)===0)A|=1<<i;
   ok(pc(B)>=m&&pc(B&~A)<=t,"one-sided proxy assumptions");bank.push({A,B});rows++;
 }
 if(!bank.length)continue;
 let S=0;
 for(let r=0;r<=t;r++){
   const free=all^S,H=bank.map(x=>x.B&free).filter(x=>pc(x)>=m-t);
   let best=free,count=pc(free);
   for(let x=free;;x=(x-1)&free){
     subsetChecks++;if(pc(x)<count&&H.every(q=>q&x)){best=x;count=pc(x)}
     if(!x)break;
   }
   ok(!(S&best)&&H.every(q=>q&best),"actual residual strong net");
   if(!H.length)ok(best===0,"empty round");
   S|=best;rounds++;
 }
 for(const q of bank){ok(pc(q.B&S)>=t+1,"distinct proxy hits");ok((q.A&S)!==0,"true hit");}
 totalSelected+=pc(S);banks++;
}
console.log(JSON.stringify({scope:"264 exact finite rank4 proxy multihit iteration",banks,rows,rounds,subsetChecks,totalSelected,assertions}));
