const states=[];for(let xy of [0,1,2])for(let g of [0,1])states.push([xy===1?1:0,xy===2?1:0,g])
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let out=[],checks={banks:0,wordFamilies:0,qualifyingLarge:0,fourThreeSNoForcing:0,fourFourS:0};
for(let forcing of [-1,0,1])for(let W=1;W<64;W++)if(pop(W)>=4){
 checks.banks++;let words=[];function add(req,deg,kind){let mask=0;for(let i=0;i<states.length;i++)if((W>>i&1)&&req.every(([j,b])=>states[i][j]===b))mask|=1<<i;if(mask)words.push({req,deg,kind,mask});}
 let L=[];for(let j=0;j<3;j++)for(let b of [0,1])L.push([j,b]);
 for(let r of L){if(!(r[0]===2&&r[1]===forcing))add([r],2,"q");}
 for(let r of L)for(let s of L)if(r[0]<s[0])add([r,s],3,"q");
 if(forcing!==-1){
  for(let r of L)if(r[0]!==2){add([[2,forcing],r],2,"g");add([[2,forcing],r],3,"qg");}
  for(let x of [0,1])for(let y of [0,1]) add([[2,forcing],[0,x],[1,y]],3,"g");
 }
 let possible=[];
 function rec(i,used,A,ns){if(A.length>=4)checks.wordFamilies++;if(A.length>=5&&ns>=A.length-2){checks.qualifyingLarge++;possible.push(A.slice());}if(A.length===4&&ns>=3&&forcing===-1){checks.fourThreeSNoForcing++;possible.push(A.slice());}if(A.length===4&&ns===4){checks.fourFourS++;possible.push(A.slice());}if(A.length===6)return;for(let k=i;k<words.length;k++)if(!(used&words[k].mask)){A.push(words[k]);rec(k+1,used|words[k].mask,A,ns+(words[k].deg===2));A.pop();}}
 rec(0,0,[],0);if(possible.length)out.push({forcing,W,possible});
}
if(out.length)throw Error('local group upper bound failed');console.log(JSON.stringify({states,checks,failures:out.length},null,2));