"""Exact leading chirotope for one/two symmetric clones + literal finite epsilon checks."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import det,row,dot,mask,catalogue
from circuits import verify
import random,json,math,sys
D=Path(__file__).parent
def sign(z):return (z>0)-(z<0)
def chiro(P,cl):
 n=len(P);labels=[];Y=[[ *p,F(1),dot(p,p)]for p in P]
 for i in range(n):labels.append((i,-1 if i in cl else 0))
 for i in sorted(cl):labels.append((i,1))
 N=len(labels);pole=N
 G={i:[*d,F(0),2*dot(P[i],d)]for i,d in cl.items()}
 signs={}
 for I in C(range(N+1),5):
  full={i for i in cl if labels.index((i,-1))in I and labels.index((i,1))in I}
  V=[]
  for j in I:
   if j==pole:V.append([0,0,0,0,1]);continue
   i,s=labels[j];V.append(G[i]if i in full and s==1 else Y[i])
  z=det([row([F(x)for x in v])for v in V])
  if not z:return None,labels
  signs[mask(I)]=sign(z)
 return signs,labels
def trace_from_chiro(N,S):
 T=set();pole=N;ALL=(1<<N)-1
 for I in C(range(N+1),4):
  a=0;b=0;m=mask(I)
  for j in range(N+1):
   if m>>j&1:continue
   v=S[m|(1<<j)]*(-1 if (m>>(j+1)).bit_count()%2 else 1)
   if v>0:a|=1<<j
   else:b|=1<<j
  for p,q in ((a,b),(b,a)):
   if p>>pole or p.bit_count()>3:continue
   z=[j for j in I if j!=pole]
   for J in C(z,3-p.bit_count()):T.add(p|mask(J))
 return T
def actual_at(P,cl,labels,eps):
 Q=[[P[i][j]+s*eps*cl[i][j] if i in cl else P[i][j]for j in range(3)]for i,s in labels]
 Y=[row([*p,F(1),dot(p,p)])for p in Q]+[[0,0,0,0,1]]
 Z={mask(I):sign(det([Y[i]for i in I]))for I in C(range(len(Q)+1),5)}
 return Q,Y,Z
def one(P,cl0,seed,label):
 scale=max(abs(x)for p in P for x in p);P=[[F(x,scale)for x in p]for p in P]
 rng=random.Random(seed)
 for k in range(100):
  cl={i:[F(rng.randint(-50,50),50)for _ in range(3)]for i in cl0}
  S,L=chiro(P,cl)
  if S is not None:break
 else:raise AssertionError
 # Leading-rank sign identity checked on all actual finite five-minors, including pole.
 for k in range(2,32):
  eps=F(1,10**k);Q,Y,Z=actual_at(P,cl,L,eps)
  if S==Z:break
 else:raise AssertionError
 T=trace_from_chiro(len(Q),S);T2,raw,W=catalogue(Q);T3,nc=verify(Y,lastplus=False);assert T==T2==set(T3)
 H=[I for I in C(range(len(Q)),5)if all(mask(J)not in T for J in C(I,3))]
 return dict(label=label,base_n=len(P),clones=cl0,seed=seed,directions={str(i):list(map(str,d))for i,d in cl.items()},epsilon=str(eps),P=[[str(x)for x in p]for p in Q],labels=L,leading_minors=len(S),actual_triples=len(T),actual_safe_fives=len(H),safe_masks=[mask(I)for I in H],raw_score_checks=raw,circuits=nc,triple_masks=sorted(T),physical_distance_checks=len(Q)*len(T))
if __name__=='__main__':
 P14=json.load(open(D/'points.json'));P15=[[22,-7,-19],[-19,5,2],[-8,-26,31],[21,6,15],[15,-11,-16],[4,-16,5],[36,4,27],[2,7,4],[-9,10,1],[5,7,7],[-35,25,-16],[15,6,12],[7,-14,-4],[23,-9,-35],[8,-5,5]]
 O=[]
 for P,J,s,lab in [(P14,[9],1701,'new14-single9'),(P14,[10],1781,'new14-single10'),(P14,[9,10],7183,'new14-double9-10'),(P14,[0,6],1947,'new14-double0-6'),(P15,[5],7129,'main15-single5')]:
  z=one(P,J,s,lab);O.append(z);print(lab,z['epsilon'],z['leading_minors'],z['actual_triples'],z['actual_safe_fives'],z['circuits'],flush=True)
 (D/'leading.json').write_text(json.dumps(O,indent=2,sort_keys=True))
