"""Exact independent PSD energy identity control, three fixed cubic ring bases.
Uses true saturated integer kernel basis; no generic small-energy claim.
"""
import sympy as S
from sympy.matrices.normalforms import smith_normal_decomp
from random import Random
rng=Random(20261227);checked=0
for m in (4,6,8):
 R=[(a%m,m+i,2*m+i) for i in range(m) for a in (i,i+1,i+2)];n=len(R)
 A=S.Matrix([[int(v in r) for v in range(n)] for r in R]);D,X,U=smith_normal_decomp(A,domain=S.ZZ);assert D==X*A*U
 rank=sum(D[i,i]!=0 for i in range(n));K=U[:,rank:];assert A*K==S.zeros(n,n-rank)
 # Fix potential at vertex zero, J full column rank on connected input.
 J=[];G=[]
 for a,b,c in R:
  for u,v,w in ((a,b,c),(b,c,a),(c,a,b)):
   J.append([int(k==v)-int(k==u) for k in range(1,n)]);G.append(w)
 J=S.Matrix(J);L=J.T*J;Li=L.inv()
 M=S.zeros(n,n);C=S.Rational(0)
 for j in range(K.cols):
  h=K[:,j];assert A*h==S.zeros(n,1)
  C+=S.Rational(3,4)*h.dot(h)
  B=S.zeros(n-1,n)
  for r in range(n):
   for k in range(3):
    for a in range(n-1):B[a,r]+=J[3*r+k,a]*h[G[3*r+k]]
  M+=B.T*Li*B
 for ep in [[1]*n]+[[rng.choice((-1,1)) for _ in R] for _ in range(12)]:
  eps=S.Matrix(ep);formula=C-(eps.T*M*eps)[0]/4
  exact=0
  for j in range(K.cols):
   h=K[:,j]
   # On canonical edge, actual oriented squared residual equals (J*t + eps*h_third/2)^2.
   b=S.Matrix([S.Rational(ep[r],2)*h[G[3*r+k]] for r in range(n) for k in range(3)])
   opt=b-J*Li*J.T*b;exact+=opt.dot(opt)
  assert exact==formula and exact>=0
  checked+=1
 print('ring',m,'integer bank',K.cols,'orientations13, exact energy identity PASS')
print('PASS',checked,'exact orientation energies; no SDP optimizer claim.')
