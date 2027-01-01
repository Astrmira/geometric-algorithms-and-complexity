from fractions import Fraction as Q
from itertools import product
from random import Random
import json

def pot(n,edges):
 D=[0]*n
 for _ in range(n):
  E=list(D)
  for u,v,w in edges:
   if D[u]+w>E[v]:E[v]=D[u]+w
  if E==D:break
  D=E
 else:raise AssertionError('positive cycle')
 assert all(D[v]>=D[u]+w for u,v,w in edges)
 return D

def cert():
 S=(0,3,5,7);q=max(S)+1;N=1<<q;mask=N-1
 edges=[]
 for u in range(N):
  for z in (0,1):
   full=(u<<1)|z;bits=[(full>>(q-i))&1 for i in range(q+1)]
   a=int(all(bits[s+1]for s in S)and not all(bits[s]for s in S))
   edges.append((u,full&mask,5*a-3*z))
 D=pot(N,edges)
 h=7;B={0,2,3,4,5};J={i for i in B if all((i+s)%h in B for s in S)};A={i for i in J if (i-1)%h not in J}
 assert A=={0,2,4} and Q(len(A),len(B))==Q(3,5)
 q=max(S);N=2*(1<<q);mask=(1<<q)-1;edges=[]
 for u in range(N):
  aold=u//2;free=u%2
  for a in (0,1):
   if a and not free:continue
   W=(aold<<1)|a;b=int(any((W>>s)&1 for s in S));flag=0 if a else (1 if not b else free)
   v=(W&mask)*2+flag;edges.append((u,v,2*a-b))
 E=pot(N,edges)
 A={4,6};B={(a+s)%h for a in A for s in S}
 assert B=={0,2,4,6} and Q(len(A),len(B))==Q(1,2)
 # circular free interval condition, rotate to first chosen start
 for i,j in zip(sorted(A),sorted(A)[1:]+[min(A)+h]):
  assert any(x%h not in B for x in range(i,j))
 for d in range(4,101):assert Q(2)**(d-1)>Q(5,3)**d
 return dict(rho_potential=D,theta_potential=E,ratio_rho='3/5',ratio_free='1/2',period_inequality_arities=97)

def groups():
 data=[];splits=0;rank_def=0;thresholds=0
 for S,h,B0 in [([0,3,5,7],7,{0,2,3,4,5}),([0,2,5],5,{0,2,4}),([0,1,3],3,{0,1}),([0,2,4],2,{0}),([0,4,6,9],9,{0,1,3,4,6,7})]:
  J={i for i in B0 if all((i+s)%h in B0 for s in S)};A={i for i in J if (i-1)%h not in J}
  if not A:continue
  a0=min(A);A={(a-a0)%h for a in A};B={(a-a0)%h for a in B0}
  for m in (2,4,10,16):
   u=max(S)//h;N=h*(m+u+1)
   I=sorted(j*h+a for j in range(m)for a in A)
   free={i for i in range(N)if i%h not in B}
   all_cols={tuple(1 if t<i+s else 0 for i in I)for t in free for s in S}
   assert all({i+s for s in S}<=set(range(N))-free for i in I)
   for j in range(len(I)-1):
    suffix=tuple(int(l>j)for l in range(len(I)))
    assert suffix in all_cols;splits+=1
    # Find explicit noneligible r, free shifted tap and identity.
    z=next((r for r in range(I[j],I[j+1])if any(r+s in free for s in S)),None);assert z is not None
    s=next(s for s in S if z+s in free);assert tuple(1 if z+s<i+s else 0 for i in I)==suffix;thresholds+=1
   deficit=len(I)-len(free)-1
   if deficit>0:rank_def+=1
   data.append(dict(S=S,period=h,repeats=m,selected=len(I),free_broad_variables=len(free),real_rank_deficit_at_least=max(deficit,0),threshold_columns=len(all_cols)))
 return dict(groups=data,suffix_checks=splits,explicit_free_splits=thresholds,rank_deficient_groups=rank_def)

def margins():
 rng=Random(562381);n=0
 for d in range(2,11):
  for j in range(500):
   P=Q(rng.randrange(2,40));delta=[P*Q(rng.randrange(1,90),100*d)for i in range(d)]
   assert sum(delta)<P
   eps=(P-sum(delta))/(4*d)
   a=rng.randrange(-8,9)*P;b=a+rng.randrange(1,8)*P
   aa=a+sum(eps*Q(rng.randrange(-99,100),100)for _ in range(d))
   bb=b+sum(eps*Q(rng.randrange(-99,100),100)for _ in range(d))
   assert bb-aa>sum(delta);n+=1
 return n
if __name__=='__main__':
 print(json.dumps(dict(automata=cert(),groups=groups(),rounded_spacing_checks=margins()),sort_keys=True))
