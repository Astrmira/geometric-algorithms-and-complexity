#!/usr/bin/env python3
from sympy import Matrix,Rational as R,sqrt,simplify,diag
from itertools import combinations
from random import Random
from collections import Counter
def cov(M):return M*M.T
def TD(K,L):
 return (K.inv()*L).trace(),L.det()/K.det()
def pred(K,L):
 T,D=TD(K,L)
 return bool(D>=1 and T*T*T-3*D*T<=D+D*D)
def eigcheck(K,L):
 T,D=TD(K,L);d=sqrt(T*T-4*D)
 a=simplify((T-d)/2);b=simplify((T+d)/2)
 v=simplify(a*a-b).is_nonnegative
 assert v is not None
 return v
def width(S):
 n=len(S);G=[[j for j,L in enumerate(S) if j!=i and pred(K,L)] for i,K in enumerate(S)]
 M={}
 def augment(i,vis):
  for j in G[i]:
   if j in vis:continue
   vis.add(j)
   if j not in M or augment(M[j],vis):M[j]=i;return True
  return False
 for i in range(n):augment(i,set())
 F={i:j for j,i in M.items()}
 paths=[]
 for i in range(n):
  if i in M:continue
  path=[i]
  while path[-1] in F:path.append(F[path[-1]])
  paths.append(path)
 assert sorted(sum(paths,[]))==list(range(n))
 assert all(pred(S[i],S[j]) for p in paths for i,j in combinations(p,2))
 w=n-len(M);assert w==len(paths)
 # Independent antichain enumeration, descending subset size.
 best=None
 for k in range(n+1)[::-1]:
  for I in combinations(range(n),k):
   if all(j not in G[i] and i not in G[j] for i,j in combinations(I,2)):
    best=I;break
  if best is not None:break
 assert len(best)==w
 return w,paths,best
Q=[Matrix([[R(3,5),-R(4,5)],[R(4,5),R(3,5)]]),Matrix([[R(5,13),-R(12,13)],[R(12,13),R(5,13)]]),Matrix([[R(8,17),-R(15,17)],[R(15,17),R(8,17)]])]
T0=Matrix([[1,R(1,3)],[R(1,5),R(3,2)]])
S=[Matrix.eye(2),diag(4,16),cov(T0),cov(T0*Q[0]*diag(2,3)),cov(T0*Q[1]*diag(2,4)),
   cov(Q[2]*diag(R(2),R(40001,10000))),cov(Q[1]*diag(R(2),R(39999,10000)))]
rng=Random(7119)
while len(S)<14:
 M=Matrix([[R(rng.randint(-6,6),rng.randint(1,5)) for _ in range(2)] for __ in range(2)])
 if M.det()!=0 and cov(M) not in S:S.append(cov(M))
counts=Counter()
for q in (R(1),R(101,100),R(5,4),R(2)):
 for K in S:
  for L in S:
   LL=q*q*L
   ans=pred(K,LL);assert ans==eigcheck(K,LL)
   counts[q,ans]+=1
print('exact directed comparisons at four tolerances',len(S)**2*4,'true counts',[(str(q),counts[q,True]) for q in (R(1),R(101,100),R(5,4),R(2))])
assert pred(Matrix.eye(2),diag(4,16))
assert not pred(Matrix.eye(2),diag(4,R(40001,10000)**2))
assert pred(Matrix.eye(2),diag(4,R(39999,10000)**2))
print('critical equality / both near-side controls passed')
print('random shape stock exact width, chains, antichain',width(S))
for m in (3,4,5):
 # m^2? exactly m disjoint homothetic shape streams, each with equal-area representative
 B=[diag(R(a*a),R(1,a*a)) for a in range(1,m+1)]
 S2=[h*h*K for h in (R(1,2),R(1),R(3)) for K in B]
 W,paths,ac=width(S2);assert W==m
 print('ratio streams',m,'stock shapes',len(S2),'exact width',W,'chains',paths,'maximum antichain',ac)
