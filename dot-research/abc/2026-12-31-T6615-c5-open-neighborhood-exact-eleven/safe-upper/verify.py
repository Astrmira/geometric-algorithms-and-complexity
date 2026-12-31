"""Explicit rational perturbation radius for two radial-pair safe-fives."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
import random,json
from core import catalogue,dot,det,row,mask
from circuits import verify
from paired import balanced
D=Path(__file__).parent
def inv(A):
 n=len(A);M=[[F(x)for x in r]+[F(i==j)for j in range(n)]for i,r in enumerate(A)]
 for j in range(n):
  k=next((k for k in range(j,n)if M[k][j]),None)
  if k is None:return None
  M[k],M[j]=M[j],M[k];a=M[j][j];M[j]=[x/a for x in M[j]]
  for k in range(n):
   if k!=j:
    a=M[k][j];M[k]=[x-a*y for x,y in zip(M[k],M[j])]
 B=[r[n:]for r in M];assert all(dot(A[i],[r[j]for r in B])==int(i==j)for i in range(n)for j in range(n))
 return B
def normI(A):return max(sum(abs(x)for x in r)for r in A)
def norm(p):return dot(p,p)
def make(P,mode):
 # mode 0: low-six near+high-two far. mode 1: high-six far+low-two near.
 pairs=[];V=[];tt=[];W=[]
 for i in range(8):
  j,k=sorted((2*i,2*i+1),key=lambda j:norm(P[j]));v=P[j];t=next(P[k][q]/v[q]for q in range(3)if v[q])
  assert t>1 and P[k]==[t*x for x in v];pairs.append((j,k));V.append(v);tt.append(t);W.append(t*norm(v))
 O=sorted(range(8),key=lambda j:W[j]);assert len(set(W))==8
 low,high=(O[:6],O[6:])if mode==0 else(O[:2],O[2:])
 bank=tuple(pairs[j][mode]for j in (low if mode==0 else high))
 Q,X=balanced(P,bank);lam=[F(x)for x in X['lambda_']];delta=F(X['delta']);assert delta!=0
 if delta<0:lam=[-x for x in lam];delta=-delta
 assert all(not lam[i] or ((bank[i]in Q)==(lam[i]>0))for i in range(6))
 sup=[bank[i]for i in range(6)if lam[i]];af=None
 for I in C(sup,4):
  if (A:=inv([[*P[i],F(1)]for i in I]))is not None:af=(I,A);break
 assert af is not None
 S=tuple(sorted(Q+tuple(pairs[j][1-mode]for j in (high if mode==0 else low))))
 selected={i//2 for i in S};assert len(selected)==5
 M1=max(sum(abs(x)for x in p)for p in P);M2=max(norm(p)for p in P);Ecoef=6+2*M1
 gap=min(W[j]for j in high)-max(W[j]for j in low);assert gap>0
 kappa=max((1+t)/(t-1)for t in tt)
 Cmix=2*kappa/gap;Bmix=kappa+Cmix*max(W)
 # Mixed triples are exactly all 3-subsets of S other than the one same-orientation Q.
 Dmax=F(0);inverses=[]
 for J in C(S,3):
  if J==Q:continue
  I=tuple(i//2 for i in J);B=inv([V[j]for j in I]);assert B is not None
  L=normI(B);Dmax=max(Dmax,L);inverses.append(dict(labels=J,rays=I,inverse_norm=str(L)))
 Amix=Dmax*(1+Bmix+Cmix*M2)
 Kmix=max(Amix,Bmix,Cmix)
 l1=sum(abs(x)for x in lam);m0=min(abs(x)for x in lam if x);Cnear=l1/delta;Fnear=l1/m0
 ABnear=normI(af[1])*(Fnear+Cnear*M2);Knear=max(Cnear,ABnear)
 eps=min(F(1),1/(2*Ecoef*max(Kmix,Knear)))
 assert eps>0
 return dict(mode=mode,S=S,Q=Q,products=list(map(str,W)),ordered_pairs=O,low=low,high=high,gap=str(gap),kappa=str(kappa),Ecoef=str(Ecoef),M1=str(M1),M2=str(M2),Cmix=str(Cmix),Bmix=str(Bmix),Dmax=str(Dmax),Amix=str(Amix),Kmix=str(Kmix),Cnear=str(Cnear),Fnear=str(Fnear),ABnear=str(ABnear),Knear=str(Knear),epsilon=str(eps),lambda_=list(map(str,lam)),bank=bank,Delta=str(delta),affine_basis=af[0],AFFINVnorm=str(normI(af[1])),mixed_inverses=inverses)
def run():
 Q=[[F(x)for x in z.split()]for z in (D/'sharp8.txt').read_text().splitlines()[1:]]
 scale=max(abs(x)for p in Q for x in p);P=[[x/scale for x in p]for p in Q]
 G=[make(P,0),make(P,1)];e=min(F(z['epsilon'])for z in G);print('EPS',float(e),[(q['S'],float(F(q['epsilon'])))for q in G],flush=True)
 out=[]
 rng=random.Random(61923)
 for k in range(5):
  Q=P if k==0 else [[x+e*F(rng.randrange(-8,9),16)for x in p]for p in P]
  if k:
   assert all(max(abs(a-b)for a,b in zip(p,q))<=e for p,q in zip(P,Q))
   # Two supporting pair lines are skew; these actual perturbed stocks need not be radial-paired.
   a=[Q[1][j]-Q[0][j]for j in range(3)];b=[Q[3][j]-Q[2][j]for j in range(3)];c=[Q[2][j]-Q[0][j]for j in range(3)]
   assert det([row(a),row(b),row(c)])!=0
  T,raw,W=catalogue(Q);Y=[row([*p,F(1),norm(p)])for p in Q]+[[0,0,0,0,1]]
  H,N=verify(Y,lastplus=False);assert set(H)==T
  for z in G:assert all(mask(J)not in T for J in C(z['S'],3))
  out.append(dict(P=[[str(x)for x in p]for p in Q],actual_triples=len(T),circuits=N,raw_score_checks=raw,protected_safe_sets=[z['S']for z in G],masks=sorted(T)))
  print('CONTROL',k,len(T),N,raw,flush=True)
 z=dict(scale=str(scale),P=[[str(x)for x in p]for p in P],certificates=G,epsilon=str(e),controls=out)
 (D/'replay.json').write_text(json.dumps(z,indent=2,sort_keys=True))
if __name__=='__main__':run()
