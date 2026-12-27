#!/usr/bin/env python3
"""Independent exact finite actual signed incidence merged-column single-class control."""
from collections import Counter
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ

def run(L):
 I=L-2;m0=4*L-2;spine=[(i,i+1) for i in range(I-1)];ports=[0]+list(range(I))+[I-1];assert len(ports)==L
 bridge=spine+[(u,I+3*i) for i,u in enumerate(ports)];local=[];non=[]
 for i in range(L):
  p,a,b=I+3*i,I+3*i+1,I+3*i+2;local.extend([(p,a),(p,b)]);non.extend([(a,b),(a,b)])
 tree=bridge+local;n0=len(tree);assert n0==m0-1
 assoc={};special=[len(bridge)+4,len(bridge)+5,len(bridge)+6]
 for j,t in enumerate(special):assoc[t]=non[j]
 for t,e in zip(range(len(bridge)),non[3:]):assoc[t]=e
 assert len(assoc)==2*L
 F=[[] for _ in range(m0)]
 for j,e in enumerate(tree):
  for u,v in ([e,assoc[j]] if j in assoc else [e]):
   a,b=sorted((u,v));F[a].append(j+1);F[b].append(-j-1)
 assert all(len(r)==3 and len(set(map(abs,r)))==3 for r in F) and len({tuple(sorted(map(abs,r))) for r in F})==m0
 D=sp.Matrix([[sum((1 if a>0 else -1) for a in r if abs(a)==j) for j in range(1,n0+1)] for r in F]);assert D.rank()==n0 and all(sum(D[:,j])==0 for j in range(n0))
 sn=smith_normal_form(D,domain=ZZ);assert all(abs(sn[i,i])==1 for i in range(n0))
 dual=D.T.nullspace();assert len(dual)==1 and len(set(dual[0]))==1
 rhs=sp.Matrix([(1 if i%2==0 else 2)-sum(l<0 for l in r) for i,r in enumerate(F)]);z,_=D.gauss_jordan_solve(rhs);assert all(v.q==1 for v in z)
 x=[int(bool(v>=1)) for v in z];assert all(1<=sum(x[abs(l)-1]==(l>0) for l in r)<=2 for r in F)
 O=Counter(l for r in F for l in r);nv=n0;fresh=[]
 for v in range(1,n0+1):
  for l,num in ((v,2-O[v]),(-v,3-O[-v])):
   assert num>=0
   for _ in range(num):a,b=nv+1,nv+2;nv+=2;fresh.extend((a,b));F.append([l,-a,-b])
 for i in range(0,len(fresh),3):
  a,b,c=fresh[i:i+3];F.extend([(a,b,-c),(-a,b,c),(a,-b,-c),(-a,-b,c)])
 assert nv==20*L-21 and 3*len(F)==5*nv;O=Counter(l for r in F for l in r);assert all(O[v]==2 and O[-v]==3 for v in range(1,nv+1));assert len({tuple(sorted(r)) for r in F})==len(F)
 x += [0]*(nv-n0);assert all(any(x[abs(l)-1]==(l>0) for l in r) for r in F)
 print('L',L,'live m/n',m0,n0,'one exact integer quotient class size',m0,'SNF all unit','clamp maxabs',max(abs(v) for v in z),'physical exact n/m',nv,len(F))
for L in (6,9,12):run(L)
