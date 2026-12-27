#!/usr/bin/env python3
"""Exact rational local 72-segment agreement projector gap, actual J graph edges."""
import json,sys,collections,math,time,numpy as np
from sympy import Matrix,eye,ones,Rational,ilcm
X=json.load(open(sys.argv[1]));S=json.load(open(sys.argv[2]));C2={v:i for i,c in enumerate(X['graphs'][2]) for v in c['vertices']};JG=collections.defaultdict(list)
for r,u,v,c in X['E2']:
 if len(X['graphs'][2][C2[u]]['vertices'])==48:JG[C2[u]].append((r,u,v,c))
def bareiss_spd(H):
 n=H.rows;den=1
 for v in H:den=ilcm(den,v.q)
 a=[[int(H[i,j]*den) for j in range(n)] for i in range(n)]
 # Leading principal determinants via fraction-free elimination; Sylvester.
 prev=1;bits=0
 for k in range(n):
  p=a[k][k]
  if p<=0:return False,k,max(bits,abs(p).bit_length()),int(den).bit_length()
  bits=max(bits,p.bit_length())
  for i in range(k+1,n):
   for j in range(k+1,n):
    z=a[i][j]*p-a[i][k]*a[k][j];q,r=divmod(z,prev);assert r==0;a[i][j]=q
  for i in range(k+1,n):a[i][k]=0
  prev=p
 return True,n,bits,int(den).bit_length()
res=[]
for obj in S:
 g=obj['group'];lookup={v:s for s,o in enumerate(obj['segments']) for v in o['vertices']};assert len(obj['segments'])==72
 Sum=Matrix.zeros(72);comp=[]
 for i in obj['J_modules']:
  vs=X['graphs'][2][i]['vertices'];vi={v:j for j,v in enumerate(vs[:-1])};M=Matrix.zeros(72,47)
  for r,u,v,c in JG[i]:
   k=lookup[c]
   if u in vi:M[k,vi[u]]=1
   if v in vi:M[k,vi[v]]=1
  G=M.T*M;Gi=G.inv();assert G*Gi==eye(47)
  P=eye(72)-M*Gi*M.T
  assert P*M==Matrix.zeros(72,47) and P*ones(72,1)==Matrix.zeros(72,1)
  assert P==P.T and P.trace()==25 # projection property follows from GGi=I, no need expensive P²
  Sum+=P;comp.append(i)
 assert Sum*ones(72,1)==Matrix.zeros(72,1)
 H=Sum+ones(72)/72
 # Numerical estimate is only diagnostic; exact certificate uses fixed alpha=1/4 after recorded 1/2 failure.
 eig=np.linalg.eigvalsh(np.asarray(H.evalf(),dtype=float))
 cert=bareiss_spd(H-eye(72)*Rational(1,4))
 assert cert[0],(g,cert,float(eig[0]))
 res.append(dict(group=g,J_modules=comp,trace=int(Sum.trace()),numerical_min_H=float(eig[0]),certified_alpha='1/4',exact_Sylvester_positive_pivots=cert[1],max_Bareiss_pivot_bits=cert[2],integer_scale_bits=cert[3]))
 print('group',g,cert,float(eig[0]),file=sys.stderr,flush=True)
print(json.dumps(dict(groups=res,actual_projectors_exact=True,certified_alpha_common='1/4',all_positive=True),sort_keys=True,indent=2))
