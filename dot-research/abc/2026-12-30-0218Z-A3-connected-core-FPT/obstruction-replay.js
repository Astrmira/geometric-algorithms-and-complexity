/* Disjoint hull arcs and component memberships do not ensure noncrossing macro paths. */
const P=[[10,0],[9,5],[0,10],[-5,9],[-10,-8],[10,-8],[-7,-3],[-1,-6]],o=(i,j,k)=>(P[j][0]-P[i][0])*(P[k][1]-P[i][1])-(P[j][1]-P[i][1])*(P[k][0]-P[i][0]),assert=x=>{if(!x)throw Error("assert")};
let allTriples=0,hullTriples=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){assert(o(i,j,k)!==0);allTriples++;if(k<6){assert(o(i,j,k)>0);hullTriples++}}
let interior=[6,7].map(q=>P.slice(0,6).map((_,i)=>o(i,(i+1)%6,q)));assert(interior.every(a=>a.every(x=>x>0)));
let outside=[[o(0,1,7),o(1,6,7),o(6,0,7)],[o(2,3,6),o(3,7,6),o(7,2,6)]];assert(outside.every(a=>a.some(x=>x>0)&&a.some(x=>x<0)));
let crossings=[];for(let a of [0,1])for(let b of [2,3]){let signs=[o(a,6,b),o(a,6,7),o(b,7,a),o(b,7,6)];assert(signs[0]*signs[1]<0&&signs[2]*signs[3]<0);crossings.push({edges:[[a,6],[b,7]],signs})}
let R={P,allTriples,hullTriples,interior,outside,crossings};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("A3DisconnectedObstacleResult",R);text(R)}
