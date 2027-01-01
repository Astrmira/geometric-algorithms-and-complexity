import json, itertools
from generate import generate
P=[tuple(map(int,p)) for p in json.loads('[["0","0"],["1","16"],["2","19"],["3","140"],["4","143"],["5","156"],["6","1727"],["7","1730"],["8","1743"],["9","1812"],["1000000000000","-2000000000000"],["1000000000001","-1999999999900"],["1000000000002","-1999999999884"],["1000000000003","-1999999999881"],["1000000000004","-1999999998273"],["1000000000005","-1999999998257"],["1000000000006","-1999999998254"],["1000000000007","-1999999998133"],["1000000000008","-1999999998130"],["1000000000009","-1999999998117"]]')]
n=len(P)
nv,clauses,groups,Y,O=generate(n)
assert n==20
v={}
def ori(i,j,k):
 a,b,c=P[i],P[j],P[k]
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
for (i,j),l in Y.items():v[l]=P[i][1]<P[j][1]
for (i,j,k),l in O.items():
 q=ori(i,j,k);assert q;v[l]=q>0
z=max(O.values())
for i in range(n):v[z+i+1]=any(P[j][1]<P[i][1] for j in range(i+1,n))
z+=n
# Independently use slope-event DP instead of clause generator's subset scan.
from fractions import Fraction
U=[[-1]*n for _ in P];C=[[-1]*n for _ in P]
for i in range(n):U[i][i]=C[i][i]=0
E=sorted(Y,key=lambda ij:Fraction(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]))
for i,j in E:
 for h in range(i+1):
  if U[h][i]>=0:U[h][j]=max(U[h][j],U[h][i]+1)
for i,j in reversed(E):
 for h in range(i+1):
  if C[h][i]>=0:C[h][j]=max(C[h][j],C[h][i]+1)
for R,m in [(U,2),(U,3),(C,4),(C,5)]:
 for i,j in itertools.combinations(range(n),2):
  z+=1;v[z]=R[i][j]>=m
assert z==nv
assert all(any(v[abs(l)]==(l>0) for l in c) for c in clauses)
print('N20 actual extreme assignment PASS',n,nv,len(clauses),max(U[i][j]+C[i][j] for i,j in itertools.combinations(range(n),2)))
