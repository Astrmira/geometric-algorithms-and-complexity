
function localProjectedJ(P,i,d){
 let e=[1n,0n,0n];if(cross(e,d).every(x=>x===0n))e=[0n,1n,0n];let a=cross(d,e),b=cross(d,a),rows=[[1n,0n,0n]],J=[-1];
 for(let j=0;j<P.length;j++)if(j!==i){let p=vsub(P[j],P[i]);rows.push([dot(p,p),2n*dot(p,a),2n*dot(p,b)]);J.push(j);}
 let V=new Set;for(let [i,j] of C(rows.length,2)){let n=cross(rows[i],rows[j]);if(n.every(x=>x===0n))return null;let S=[];for(let k=0;k<rows.length;k++)if(k!==i&&k!==j){let s=sg(dot(n,rows[k]));if(!s)return null;S.push(s);}if(S.every(x=>x>0)||S.every(x=>x<0)){V.add(J[i]);V.add(J[j]);}}
 return {J:V.size-(V.has(-1)?1:0),u:V.has(-1)?1:0,V:[...V].sort((a,b)=>a-b)};}
