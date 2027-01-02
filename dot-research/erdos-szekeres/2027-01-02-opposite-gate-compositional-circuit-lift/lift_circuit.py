from pathlib import Path
from itertools import combinations
from collections import Counter,defaultdict
from fractions import Fraction as F
from math import lcm,gcd
import json,numpy as np,time
from scipy.optimize import linprog
from scipy.sparse import csc_matrix
P=Path(__file__).resolve().parent
R=json.loads(Path('/tmp/es-physical-five-search/found.json').read_text())+json.loads(Path('/tmp/es-physical-six-search/derived-five.json').read_text())
C=json.loads(Path('/tmp/es-physical-six-search/found.json').read_text())[0];N=12;T=list(combinations(range(N),3));J={t:i for i,t in enumerate(T)};U=list(combinations(range(N-1),3));I={t:i for i,t in enumerate(U)}
def chi(S,I,t):return S[I[tuple(sorted(t))]]*(-1)**sum(t[i]>t[j]for i in range(3)for j in range(i+1,3))
def signs(S,I,Z):return [chi(S,I,p)*chi(S,I,q)*(-1 if i==1 else 1)for i,(p,q)in enumerate(Z)]
def run(C0,d,A,B,full):
 S=C['signs'];W=[];rows=[];I0=[];J0=[];X=[];cats=[];A0=[i for i in range(N-1)if i!=d];B0=[i for i in range(N)if i not in(A,B)];mp={b:a for a,b in zip(A0,B0)};mp[A]=d;mp[B]=d
 for x in range(N):
  for a,b,c,d0 in combinations([i for i in range(N)if i!=x],4):
   v=(x,a,b,c,d0);Z=[((x,a,b),(x,c,d0)),((x,a,c),(x,b,d0)),((x,a,d0),(x,b,c))];s=signs(S,J,Z);assert len(set(s))==2;big=next(i for i,z in enumerate(s)if s.count(z)==1)
   for small in range(3):
    if small==big:continue
    Q=[tuple(mp[z]for z in t)for u in(Z[big],Z[small])for t in u]
    if all(len(set(t))==3 for t in Q):
     if len({mp[z]for z in v})==5:
      Z0=[tuple(tuple(mp[z]for z in t)for t in u)for u in Z];s0=signs(C0,I,Z0);good=s0.count(s0[big])==1;cat='old' if good else 'other-old'
     else:
      good=Counter(tuple(sorted(t))for t in Q[:2])==Counter(tuple(sorted(t))for t in Q[2:]);cat='transfer' if good else 'other-collapsed'
    else:good=False;cat='split-bracket'
    if not full and not good:continue
    w={**{J[tuple(sorted(t))]:1 for t in Z[big]},**{J[tuple(sorted(t))]:-1 for t in Z[small]}};k=len(W);W.append(w);rows.append([*v,big,small]);cats.append(cat);I0.extend((*w,len(T)));J0.extend([k]*(len(w)+1));X.extend((*w.values(),1))
 A1=csc_matrix((X,(I0,J0)),shape=(len(T)+1,len(W)));b=np.zeros(len(T)+1);b[-1]=1;cnt=Counter(cats)
 print('row categories',cnt,flush=True)
 c=np.asarray([1. if x in('old','transfer')else 10000. for x in cats]);Q=linprog(c,A_eq=A1,b_eq=b,bounds=(0,None),method='highs')
 if not Q.success:print('no circuit',Q.message,flush=True);return None
 ind=[i for i,x in enumerate(Q.x)if x>1e-10];v=[F(float(Q.x[i])).limit_denominator(1000000)for i in ind];Z=defaultdict(F)
 for i,p in zip(ind,v):
  for k,s in W[i].items():Z[k]+=p*s
 if any(Z.values()):print('inexact recovery',flush=True);return None
 den=lcm(*(x.denominator for x in v));a=[int(x*den)for x in v];g=gcd(*a);Q=[[u//g,*rows[i]]for i,u in zip(ind,a)]
 print('found',Counter(cats[i]for i in ind),len(Q),sum(z[0]for z in Q),flush=True)
 return {'rows':Q,'categories':[cats[i]for i in ind],'parent':0,'parent_deleted':d,'split':[A,B]}
A=run(R[0]['signs'],9,9,10,False)
if A is None:A=run(R[0]['signs'],9,9,10,True)
if A:(P/'lift-circuit-result.json').write_text(json.dumps(A,separators=(',',':'))+'\n')
