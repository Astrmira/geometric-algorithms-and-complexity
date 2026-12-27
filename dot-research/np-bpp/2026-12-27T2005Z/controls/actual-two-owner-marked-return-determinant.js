'use strict';
// Exact actual two-owner NAE marked-return determinant sanity control.
const det=A=>A[0][0]*A[1][1]-A[0][1]*A[1][0],rows=[];let base=0,pin1=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++){const wa=Number(a!==b)+Number(a!==1),wb=Number(b!==a)+Number(b!==0),w=wa*wb;base+=w;if(a)pin1+=w;rows.push({a,b,wa,wb,weight:w})}
const K=[[2,-1],[1,2]],Za=det([[1,0],[1,2]]),Zb=det([[2,-1],[0,1]]),Zret=det([[2,-1],[-1,1]]),Da=-Za,Db=Zret-Zb,pin=(det(K)+Da+Db)/2;
if(base!==5||pin1!==1||det(K)!==base||pin!==pin1||Da!==-2||Db!==-1)throw Error("pin");
const out={rows,baseDirect:base,baseDet:det(K),terminalA:Za,terminalB:Zb,returnB:Zret,deltaA:Da,deltaB:Db,markedDirect:pin1,markedDetFormula:pin,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
