"""Solver-free strict witness coverage and unrestricted perturbation check."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
import json,random
from core import dot,mask,catalogue,row,det
from circuits import verify
D=Path(__file__).parent
def run():
 H=json.loads((D/'score-header.json').read_text())
 DH=json.loads((D/'dual-header.json').read_text())
 P0=[[F(x)for x in z.split()]for z in (D/'sharp8.txt').read_text().splitlines()[1:]]
 scale=max(abs(x)for p in P0 for x in p);assert scale==F(H['scale']);P=[[x/scale for x in p]for p in P0]
 E=F(H['Ecoef']);assert E==6+2*max(sum(abs(x)for x in p)for p in P)
 M={};W=0
 for f in H['files']:
  for Z in json.loads((D/f).read_text()):
   t=Z['triple'];w=list(map(F,Z['score']));assert t.bit_count()==3 and t not in M and w[-1]>0 and max(map(abs,w))<=1
   m=min((1 if t>>i&1 else -1)*dot([*p,F(1),-dot(p,p)],w)for i,p in enumerate(P));assert m>0 and m==F(Z['min_signed_score'])
   rad=m/(2*E);assert rad==F(Z['epsilon']);M[t]=rad
   c=[x/(2*w[-1])for x in w[:3]];r2=dot(c,c)+w[3]/w[-1];assert r2>0
   for i,p in enumerate(P):
    assert(r2-sum((x-y)**2 for x,y in zip(c,p)))*(1 if t>>i&1 else -1)>0;W+=1
 assert len(M)==156
 eps=min(F(H['cover_epsilon']),F(DH['epsilon']))
 assert eps==F(H['cover_epsilon']) and eps>0
 # Distinctness under all independent coordinate changes within the closed cube.
 assert min(max(abs(x-y)for x,y in zip(P[i],P[j]))for i,j in C(range(16),2))>2*eps
 hits=0;weakest=None
 for I in C(range(16),6):
  ms=[M[mask(Q)]for Q in C(I,3)if mask(Q)in M];assert ms and max(ms)>=eps
  v=max(ms)
  if weakest is None or v<weakest:weakest=v
  hits+=1
 assert hits==8008 and weakest==eps
 assert all(M[t]>=eps for t in M)
 print('OPEN EXACT 11',float(eps),len(M),W,hits,flush=True)
 rng=random.Random(62835);out=[]
 for j in range(2):
  Q=[[x+eps*F(rng.randrange(-16,17),16)for x in p]for p in P]
  assert all(max(abs(a-b)for a,b in zip(p,q))<=eps for p,q in zip(P,Q))
  a=[Q[1][k]-Q[0][k]for k in range(3)];b=[Q[3][k]-Q[2][k]for k in range(3)];c=[Q[2][k]-Q[0][k]for k in range(3)]
  assert det([row(a),row(b),row(c)])!=0
  Z,raw,W0=catalogue(Q);Y=[row([*p,F(1),dot(p,p)])for p in Q]+[[0,0,0,0,1]]
  G,N=verify(Y,lastplus=False);assert Z==set(G)and set(M)<=Z
  assert all(mask(t)not in Z for S in DH['safe_sets']for t in C(S,3))
  assert all(any(mask(t)in Z for t in C(I,3))for I in C(range(16),6))
  out.append(dict(P=[[str(x)for x in p]for p in Q],actual_triples=len(Z),circuits=N,raw_score_checks=raw,all_six_covered=8008,protected_safe_fives=DH['safe_sets'],actual_safe_fives=sum(all(mask(t)not in Z for t in C(I,3))for I in C(range(16),5))))
  print('PERTURB',j,len(Z),N,raw,out[-1]['actual_safe_fives'],flush=True)
 (D/'replay.json').write_text(json.dumps(dict(epsilon=str(eps),physical_strict_scores=len(M),literal_distances=W,all_six_covered=hits,controls=out),indent=2,sort_keys=True))
if __name__=='__main__':run()
