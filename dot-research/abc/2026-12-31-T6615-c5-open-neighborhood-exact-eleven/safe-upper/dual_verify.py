"""Solver-free check of exact cone duals and two true nonconcurrent perturbation stocks."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
import json,random
from verify import make,inv,norm
from core import catalogue,dot,det,row,mask
from circuits import verify
D=Path(__file__).parent
def run():
 H=json.loads((D/'dual-header.json').read_text())
 Q=[[F(x)for x in z.split()]for z in (D/'sharp8.txt').read_text().splitlines()[1:]];scale=max(abs(x)for p in Q for x in p);P=[[x/scale for x in p]for p in Q]
 G=[make(P,0),make(P,1)]
 assert [list(z['S'])for z in G]==H['safe_sets']
 E=F(H['Ecoef']);assert E==6+2*max(sum(abs(x)for x in p)for p in P)
 expected={(tuple(S),q)for S in H['safe_sets']for q in C(S,3)}
 seen=set();ws=F(0);nf=0
 for f in H['files']:
  for Z in json.loads((D/f).read_text()):
   S=tuple(Z['S']);Q=tuple(Z['triple']);assert(S,Q)in expected and(S,Q)not in seen;seen.add((S,Q))
   A=[[(1 if i in Q else -1)*x for x in [*p,F(1),-norm(p)]]for i,p in enumerate(P)]+[[F(0)]*4+[F(1)]]
   ex={(j,s)for j in range(5)for s in ((-1,1)if j<4 else(1,))};fs=set()
   for V in Z['faces']:
    j=V['coordinate'];s=V['sign'];assert(j,s)in ex and(j,s)not in fs;fs.add((j,s))
    I=V['support'];a=list(map(F,V['weights']));assert 1<=len(I)==len(a)<=5 and len(set(I))==len(I)and all(0<=i<=16 for i in I)and min(a)>=0
    assert all(sum(w*A[i][k]for i,w in zip(I,a))==-s*int(j==k)for k in range(5))
    w=sum(w for i,w in zip(I,a)if i<16);assert w==F(V['point_weight'])and w>0
    ws=max(ws,w);nf+=1
   assert fs==ex
 assert seen==expected and nf==180 and ws==F(H['max_weight'])
 eps=F(H['epsilon']);assert eps==1/(2*E*ws)
 print('CERTIFIED EPS',float(eps),nf,'rational dual faces, weight',float(ws),flush=True)
 # These exact explicit stocks are perturbed in all three directions, not by the radial model.
 rng=random.Random(61923);out=[]
 for j in range(2):
  Q=[[x+eps*F(rng.randrange(-8,9),16)for x in p]for p in P]
  assert all(max(abs(a-b)for a,b in zip(p,q))<=eps for p,q in zip(P,Q))
  a=[Q[1][k]-Q[0][k]for k in range(3)];b=[Q[3][k]-Q[2][k]for k in range(3)];c=[Q[2][k]-Q[0][k]for k in range(3)]
  assert det([row(a),row(b),row(c)])!=0
  T,raw,W=catalogue(Q);Y=[row([*p,F(1),norm(p)])for p in Q]+[[0,0,0,0,1]]
  G0,N=verify(Y,lastplus=False);assert set(G0)==T
  assert all(mask(q)not in T for S in H['safe_sets']for q in C(S,3))
  out.append(dict(P=[[str(x)for x in p]for p in Q],actual_triples=len(T),circuits=N,raw_score_checks=raw,masks=sorted(T)))
  print('PERTURBED',j,len(T),N,raw,flush=True)
 (D/'dual-replay.json').write_text(json.dumps(dict(epsilon=str(eps),normalized_linear_scale=str(scale),face_checks=nf,controls=out),indent=2,sort_keys=True))
if __name__=='__main__':run()
