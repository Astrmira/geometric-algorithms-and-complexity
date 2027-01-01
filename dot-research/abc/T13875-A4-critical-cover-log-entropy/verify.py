import json
from fractions import Fraction as F
from itertools import combinations
from math import gcd
stat={'cluster_banks':0,'cluster_lengths':0,'cluster_direct_starts':0,'entropy_gap_banks':0,'entropy_direct_lengths':0,'entropy_direct_starts':0,'positive_gap_values':0}
def counts(m,Q):
 v=[int(i in Q) for i in range(m)]
 out=[]
 for r in range(1,m+1):
  a=sum(v[:r]);N=int(a>=2)
  for j in range(1,m):
   a+=v[(j+r-1)%m]-v[j-1];N+=a>=2
  out.append(N)
 return out
for m in range(8,97):
 S=m//8;h=m//2
 for s in range(1,S+1):
  Q={0,s,2*s,s+h};assert len(Q)==4 and max(Q)<m
  N=counts(m,Q);stat['cluster_banks']+=1;stat['cluster_lengths']+=m;stat['cluster_direct_starts']+=m*m
  assert all(N[r-1]==0 for r in range(1,s+1))
  assert all(N[r-1]<=r for r in range(1,h-s+1))
  assert all(N[r-1]<=r+2*s for r in range(1,m+1))
  assert F(2*m,h-s+1)<=F(16,3)
 # exact coefficients of Abel upper, independent of W
 C=F(2*m,h-S+1)+sum(F(2*m,(h-r+1)*(r+1)) for r in range(1,S))+F(m,S+1)
 H=sum(F(1,r) for r in range(1,S+1))
 assert C<=8+F(16,3)*H and C<=F(32,3)+4*H
for m in range(4,31):
 H=[F(0)]
 for r in range(1,m+1):H.append(H[-1]+F(1,r))
 for i,j,k in combinations(range(1,m),3):
  Q={0,i,j,k};g=[i,j-i,k-j,m-k]
  N=counts(m,Q);A=sum(F(n,r) for r,n in enumerate(N,1))
  B=m*H[m]+sum(x*H[x] for x in g)-sum((g[l]+g[(l+1)%4])*H[g[l]+g[(l+1)%4]] for l in range(4))
  assert A==m+B and B>=0
  stat['entropy_gap_banks']+=1;stat['entropy_direct_lengths']+=m;stat['entropy_direct_starts']+=m*m
  stat['positive_gap_values']+=B>0
print(json.dumps(stat,sort_keys=True))
