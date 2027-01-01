import json
from generate import generate
from rankcuts import extend
from pysat.solvers import Solver
P=[tuple(map(int,p)) for p in json.loads('[["0","0"],["1","16"],["2","19"],["3","140"],["4","143"],["5","156"],["6","1727"],["7","1730"],["8","1743"],["9","1812"],["1000000000000","-2000000000000"],["1000000000001","-1999999999900"],["1000000000002","-1999999999884"],["1000000000003","-1999999999881"],["1000000000004","-1999999998273"],["1000000000005","-1999999998257"],["1000000000006","-1999999998254"],["1000000000007","-1999999998133"],["1000000000008","-1999999998130"],["1000000000009","-1999999998117"]]')];n=len(P)
nv,C,g,Y,O=generate(n);nv,C,g,limits=extend(n,nv,C,g,Y,O)
ass=[]
for (i,j),v in Y.items():ass.append(v if P[i][1]<P[j][1] else -v)
for (i,j,k),v in O.items():
 a,b,c=P[i],P[j],P[k];q=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 assert q;ass.append(v if q>0 else -v)
with Solver(name='cadical300',bootstrap_with=C) as s:
 assert s.solve(assumptions=ass)
 m=s.get_model();d={abs(l):l>0 for l in m}
 assert all(any(d[abs(l)]==(l>0) for l in c) for c in C)
 print('N20 actual fixed-sign rank-cut assignment PASS',nv,len(C),len(ass))
