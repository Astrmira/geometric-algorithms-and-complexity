#!/usr/bin/env python3
"""Independent exact finite actual row-dual lattice pairing and integer clamp check."""
from collections import Counter,defaultdict
from itertools import combinations
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ

def run(M,E):
 F=[]
 for i in range(M):
  u,v,p,q,r=range(5*i+1,5*i+6);F.extend([(u,p,q),(u,v,-p),(u,v,r),(v,-q,-r),(-u,-v,q),(-u,-v,-q)])
 inc=[[] for _ in range(M)]
 for j,(u,v) in enumerate(E):inc[u].append(j);inc[v].append(j)
 assert all(len(x)==3 for x in inc)
 for j,(u,v) in enumerate(E):
  w=5*M+j+1
  for ch,i in enumerate((u,v)):
   p,r=5*i+3,5*i+5;s=1 if inc[i].index(j)<2 else -1;F.append((s*p,-s*r,w if ch==0 else -w))
 N=5*M+len(E);m=len(F);assert N==13*M//2 and m==9*M
 D=sp.Matrix([[sum((1 if l>0 else -1) for l in row if abs(l)==v) for v in range(1,N+1)] for row in F])
 assert D.rank()==N;S=smith_normal_form(D,domain=ZZ);assert all(abs(S[i,i])==1 for i in range(N))
 L=D.T.nullspace();classes=defaultdict(list)
 for i in range(m):classes[tuple(v[i] for v in L)].append(i)
 assert all(len(c)%2==0 for c in classes.values())
 eps=[0]*m
 for C in classes.values():
  for j,i in enumerate(C):eps[i]=1 if j%2==0 else -1
 rhs=sp.Matrix([(3+e)//2-sum(l<0 for l in row) for e,row in zip(eps,F)]);z,_=D.gauss_jordan_solve(rhs)
 assert all(x.q==1 for x in z) and D*z==rhs
 w=[int(bool(x>=1)) for x in z];assert all(1<=sum(w[abs(l)-1]==(l>0) for l in row)<=2 for row in F)
 # Correct balanced proper physical completion, keep actual SAT witness with fresh0.
 O=Counter(l for row in F for l in row);old=N;fresh=[]
 for v in range(1,old+1):
  P,Q=(3,2) if O[v]>2 else (2,3);assert O[v]<=P and O[-v]<=Q
  for l,k in ((v,P-O[v]),(-v,Q-O[-v])):
   for _ in range(k):
    a,b=N+1,N+2;N+=2;fresh.extend((a,b));F.append((l,-a,-b))
 for i in range(0,len(fresh),3):
  a,b,c=fresh[i:i+3];F.extend([(a,b,-c),(-a,b,c),(a,-b,-c),(-a,-b,c)])
 w += [0]*(N-old);assert N==35*M//2 and len(F)==175*M//6;O=Counter(l for r in F for l in r)
 assert all(sorted((O[v],O[-v]))==[2,3] for v in range(1,N+1)) and all(any(w[abs(l)-1]==(l>0) for l in r) for r in F)
 print('macro M',M,'live shape',m,old,'dual classes',len(classes),'all even, SNF unit','integer maxabs',max(abs(x) for x in z),'full exact n/m',N,len(F))
run(6,[(i,j) for i in range(3) for j in range(3,6)])
# 6-cycle prism for M=12.
run(12,[(i,(i+1)%6) for i in range(6)]+[(i+6,(i+1)%6+6) for i in range(6)]+[(i,i+6) for i in range(6)])
