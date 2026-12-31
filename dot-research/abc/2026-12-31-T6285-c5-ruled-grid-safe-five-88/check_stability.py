# Independent certificate-only audit: no circuit generator, no weak-ray generator, no search.
from pathlib import Path
from fractions import Fraction as F
import itertools,json
from actual import grid
D=Path(__file__).resolve().parent;C=itertools.combinations

def detq(A):
 A=[list(r)for r in A];n=len(A);s=F(1)
 for i in range(n):
  j=next((k for k in range(i,n)if A[k][i]),None)
  if j is None:return F(0)
  if j!=i:A[i],A[j]=A[j],A[i];s=-s
  z=A[i][i];s*=z
  for j in range(i+1,n):
   a=A[j][i]/z
   for k in range(i+1,n):A[j][k]-=a*A[i][k]
   A[j][i]=0
 return s

def invq(M):
 n=len(M);d=detq(M);assert d
 return [[(-1)**(i+j)*detq([[M[r][s]for s in range(n)if s!=i]for r in range(n)if r!=j])/d for j in range(n)]for i in range(n)]

def main():
 S=json.loads((D/'stability.json').read_text());N=0;np=0
 for A in S['controls']:
  P=grid(A['x'],A['y'],A['kind']);Y=[[*p,F(1),sum(x*x for x in p)]for p in P]+[[F(0),F(0),F(0),F(0),F(1)]];Q=[[F(x)for x in p]for p in A['perturbed_points']];eps=F(A['epsilon_exact']);assert eps>0
  assert all(max(abs(a-b)for a,b in zip(p,q))<=eps for p,q in zip(P,Q));assert len(A['certificates'])==10;assert {tuple(s['T'])for s in A['certificates']}==set(C(A['chosen_five'],3))
  for Z in A['certificates']:
   t=set(Z['T']);L={int(i):F(x)for i,x in Z['weights'].items()};assert sorted(L)==Z['support'] and all(v>0 for v in L.values());sg=lambda i:1 if i in t else -1
   assert all(sum(L[i]*sg(i)*Y[i][j]for i in L)==0 for j in range(5));B=Z['basis'];assert len(B)==5 and len(set(B))==5 and set(B)<=set(L)
   U=[[sg(i)*Y[i][j]for i in B]for j in range(5)];V=invq(U);beta=max(sum(abs(x)for x in r)for r in V);K=2*max(sum(abs(x)for x in p)for p in P)+3;assert beta==F(Z['beta']) and K==F(Z['K']);lam=min(L[i]for i in B);s=sum(L.values());d=F(Z['epsilon']);assert 0<eps<=d<=min(F(1),1/(10*beta*K),lam/(4*beta*K*s));N+=1
  assert all(detq([Q[i]+[F(1)]for i in I])for I in C(range(16),4));assert all(detq([Q[i]+[F(1),sum(x*x for x in Q[i])]for i in I])for I in C(range(16),5));np+=mathcomb(16,4)+mathcomb(16,5)
  print('CERT MATCH',A['kind'],float(eps),10,flush=True)
 print('TOTAL',N,np)
def mathcomb(n,k):
 import math;return math.comb(n,k)
if __name__=='__main__':main()
