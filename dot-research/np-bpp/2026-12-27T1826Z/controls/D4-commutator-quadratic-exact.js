'use strict';
// Exhaustive actual D4 group products: a=2*rotation+reflection.
const mul=(a,b)=>(((a>>1)+((a&1)?-(b>>1):b>>1)+8)%4)*2+((a^b)&1);
const inv=a=>{for(let b=0;b<8;b++)if(mul(a,b)===0&&mul(b,a)===0)return b;throw Error("no inv")};
const comm=(a,b)=>mul(mul(mul(a,b),inv(a)),inv(b));
const group=[];
for(let m=1;m<=3;m++){
 let count=[0n,0n],all=64**m;
 for(let k=0;k<all;k++){let w=k,g=0;for(let i=0;i<m;i++){const a=w%8,b=(w>>3)%8;w=Math.floor(w/64);g=mul(g,comm(a,b))}if(g!==0&&g!==4)throw Error("not central");count[g===4?1:0]++}
 const expected=[(2n**BigInt(4*m)+2n**BigInt(2*m))/2n*4n**BigInt(m),(2n**BigInt(4*m)-2n**BigInt(2*m))/2n*4n**BigInt(m)];
 if(!count.every((c,i)=>c===expected[i]))throw Error("group count");
 group.push({m,group_pairs:all,count:count.map(String),expected:expected.map(String),pass:true});
}
const quotient=[];
for(let m=1;m<=4;m++){
 let cnt=[0n,0n];for(let w=0;w<2**(4*m);w++){let b=0;for(let i=0;i<m;i++){let a=(w>>(4*i))&3,c=(w>>(4*i+2))&3;b^=((a&1)&(c>>1))^((a>>1)&(c&1))}cnt[b]++}
 const expected=[(2n**BigInt(4*m)+2n**BigInt(2*m))/2n,(2n**BigInt(4*m)-2n**BigInt(2*m))/2n];if(!cnt.every((x,i)=>x===expected[i]))throw Error("quotient count");
 quotient.push({m,count:cnt.map(String),expected:expected.map(String),pass:true});
}
const output={group,quotient};if(typeof console!=="undefined")console.log(JSON.stringify(output,null,2));output;
