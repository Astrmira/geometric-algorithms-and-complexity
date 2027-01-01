from itertools import combinations
from random import Random
from math import lcm
from fractions import Fraction as F
from geometry import N,bits,features,V,H,topo,ordermodel,orient
def physical_positive():
 order=list(range(10));Random(0).shuffle(order);order=order[::-1];rank={f:i for i,f in enumerate(order)}
 Comm={(0,1),(1,2),(2,3),(4,5),(5,6),(7,8),(8,9)}
 E={(f,g)for f,g in combinations(range(10),2)if(f,g)not in Comm and rank[f]<rank[g]}
 E|={(g,f)for f,g in combinations(range(10),2)if(f,g)not in Comm and rank[g]<rank[f]}
 order=topo(E);rank={f:i for i,f in enumerate(order)}
 G=[i for i,A in enumerate(V)if(A[1][0]>0)==(A[-2][0]<4)];assert len(G)==26
 M=9000;C=lcm(*(x.denominator for p in H for x in p));H0=[tuple(int(C*x)for x in p)for p in H]
 U=[]
 for s,r in features:
  t=F(10*s+F(r,5),M);p,q=t.numerator,t.denominator;U.append((q*q-p*p,2*p*q))
 C=max(abs(x)for p in H0+U for x in p);B=64*C*C+1
 Q={i:tuple(sum(B**(9-rank[f])*U[f][d]for f in range(10)if bits[i]>>f&1)for d in range(2))for i in G}
 R=100*(C+max(abs(x)for p in Q.values()for x in p))**2
 H0=[(x*R,y*R)for x,y in H0];Q.update({N+i:p for i,p in enumerate(H0)})
 assert all(orient(H0[i],H0[(i+1)%6],Q[j])>0 for i in range(6)for j in G)
 pos,sg=ordermodel(order);A=sorted(Q,key=lambda i:Q[i][0]);assert A==sorted(Q,key=lambda i:pos[i])
 count=0
 for a,b,c in combinations(A,3):
  assert orient(Q[a],Q[b],Q[c])==sg(a,b,c);count+=1
 # Full independent exact actual cup/cap maximum using verified integer signs.
 n=len(A);T={(i,j,k):orient(Q[A[i]],Q[A[j]],Q[A[k]])>0 for i,j,k in combinations(range(n),3)}
 mx=0
 for a in range(n-1):
  U=[[0]*n for _ in range(n)];V0=[[0]*n for _ in range(n)]
  for j in range(a+1,n):
   U[a][j]=V0[a][j]=1
   for i in range(a+1,j):
    U[i][j]=max((U[h][i]+1 for h in range(a,i)if U[h][i]and T[h,i,j]),default=0)
    V0[i][j]=max((V0[h][i]+1 for h in range(a,i)if V0[h][i]and not T[h,i,j]),default=0)
   mx=max(mx,max(U[i][j]for i in range(a,j))+max(V0[i][j]for i in range(a,j)))
 assert mx==6
 return dict(priority=order,inner=26,triples=count,chi=mx)
if __name__=='__main__':print('PHYSICAL MATCH',physical_positive())
