// Exact two-signal actively interleaved port table and chain transfer.
function run(){const response=Array(16).fill(99),witness=Array(16).fill(null);
for(let w=0;w<1<<14;w++){const z=Array.from({length:14},(_,i)=>(w>>i)&1),E=[z[0],z[2],z[4],z[6]],F=[z[8],z[10],z[11],z[13]],pin=[z[1],z[3],z[5],z[7]],A=[z[9],z[12]];let d=+(E[0]&&E[1]&&!F[0]&&!F[1])+ +(!E[2]&&!E[3]&&F[2]&&F[3])+ +(pin.every(Boolean))+ +(!A[0]&&!A[1]);for(let i=0;i<7;i++)d+=+(z[i]!==z[i+1]);for(let i=8;i<13;i++)d+=+(z[i]!==z[i+1]);const l=2*z[0]+z[8],r=2*z[7]+z[13],k=4*l+r;if(d<response[k]){response[k]=d;witness[k]=z.join("")}}
let cur=[0,0,0,0],history=[];for(let L=1;L<=6;L++){let next=[99,99,99,99];for(let l=0;l<4;l++)for(let r=0;r<4;r++)for(let a=0;a<4;a++){const transition=L===1?0:+((a&1)!==(l&1))+ +((a>>1)!==(l>>1));next[r]=Math.min(next[r],cur[a]+transition+response[4*l+r]);}if(next.some((v,k)=>v!==L+(k===2?1:0)))throw Error("chain response "+next);cur=next;history.push({L,response:cur})}
return {profiles:1<<14,localTable:[0,1,2,3].map(l=>response.slice(4*l,4*l+4)),history,scope:"active-port exact table, no full balanced physical compiler rerun"}
}
run()
