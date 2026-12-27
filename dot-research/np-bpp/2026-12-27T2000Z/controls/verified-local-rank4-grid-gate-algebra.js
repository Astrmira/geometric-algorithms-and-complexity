'use strict';
// Exact determinant gate semantics from verified 3x3 odd grid parity projection.
const det=(a,b,c,d)=>(a&b)^(c&d),nand=[],not=[],pads=[];
for(let a=0;a<2;a++)for(let b=0;b<2;b++){const outputs=[0,1].filter(c=>det(a,b,c,c)===1);if(outputs.length!==1||outputs[0]!== (1^(a&b)))throw Error("NAND");nand.push({a,b,c:outputs[0]});
 const ext=[];for(let p=0;p<2;p++)for(let q=0;q<2;q++)if((p^(a&q))===1&&(q^(b&p))===1)ext.push([p,q]);if(!ext.length)throw Error("neutral pad");pads.push({a,b,extensions:ext});
}
for(let b=0;b<2;b++){const sol=[];for(let h=0;h<2;h++)for(let c=0;c<2;c++)if(det(h,b,h,c)===1)sol.push([h,c]);if(sol.length!==1||sol[0][0]!==1||sol[0][1]!==1-b)throw Error("NOT");not.push({b,solution:sol[0]})}
const o={NAND:nand,NOT:not,neutralPadding:pads,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;
