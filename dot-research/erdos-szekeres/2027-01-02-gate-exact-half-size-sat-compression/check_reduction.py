from pathlib import Path
from itertools import combinations,product,permutations
from collections import Counter,defaultdict
from fractions import Fraction
from random import Random
from geometry import orient,cross
from build import T,TM,MASKS,B,pair_joint_table,ordered_pair,between
import json,sys
P=Path(__file__).resolve().parent

def side_masks(arc):return [t for t in range(7)if not B[t]&~arc],[t for t in range(7)if not(B[t]^63)&~arc]
def width(U,ax):
 return (max((2+MASKS[t][0]if ax else MASKS[t][1]-1)for t in U)-min((MASKS[t][1]-3 if ax else MASKS[t][0])for t in U))if U else 0

def small():
 J=pair_joint_table();N=0;old=0;new=0;z=Counter()
 for u,w in product(range(26),repeat=2):
  A={t for t in range(7)if t in TM[u] and t in TM[w]and(u,w,t)in J};new+=1;old+=2+len(TM[u]&TM[w]-A);z[len(A)]+=1
  for t in range(7):
   b=t in TM[u]and t in TM[w]and not(t in TM[u]&TM[w]and(u,w,t)not in J)
   assert b==(t in A);N+=1
 arcs=[];S=0;rows=0;turn=0
 for g in range(2,6):
  for a in range(6):
   arc=sum(1<<((a+k)%6)for k in range(g));U,W=side_masks(arc);f,r=width(U,0),width(W,1)
   both=bool(arc&1 and arc&8)
   if not both:assert (not U or not W)and max(f,r)<g
   else:
    L=[j for j in range(6)if not arc>>j&1];eps=1 if L[0]in(1,2)else-1;assert all(j in((1,2)if eps==1 else(4,5))for j in L)
    spl=[(x,g-x)for x in range(1,f+1)if 1<=g-x<=r];assert len(spl)==1 and max(f,r)<g
    arcs.append({'size':g,'start':a,'omitted':L,'F':U,'R':W,'widths':[f,r],'switch':eps,'split':spl[0]})
   for x,y,z0 in product(range(7),repeat=3):
    if not ordered_pair(MASKS[x],MASKS[y])or not between(MASKS[x],MASKS[z0],MASKS[y]):continue
    D={(0,1):x,(1,2):y,(0,2):z0}
    signs=(1,)if MASKS[x]<MASKS[y]else(-1,)if MASKS[x]>MASKS[y]else(1,)if MASKS[x][1]-MASKS[x][0]==4 else(-1,)if MASKS[x][1]-MASKS[x][0]==2 else(-1,1)
    for s in signs:
     rows+=1
     for p,q,v in permutations(range(3)):
      if s*(-1)**((p>q)+(p>v)+(q>v))<0:continue
      t,w=D[tuple(sorted((p,q)))],D[tuple(sorted((q,v)))];e1=1 if p<q else-1;e2=1 if q<v else-1
      assert t<=w if e1==e2 else t>=w;turn+=1
      if t not in(U if e1==1 else W)or w not in(U if e2==1 else W):continue
      if e1!=e2:assert both and e1==eps;S+=1
 return {'pair_literal_tests':N,'type_pair_allowed_counts':dict(z),'arc_shape_table':arcs,'mask_rows_over_arcs':rows,'positive_turn_checks':turn,'actual_compatible_switch_rows':S}

def graph_controls():
 r=Random(69142);cases=0;success=0;path_tests=0
 n=5;E0=list(combinations(range(n),2))
 for k in range(1<<len(E0)):
  E=[p for i,p in enumerate(E0)if k>>i&1];V=set(x for p in E for x in p)
  A=[[-999]*n for i in range(n)]
  for i in range(n):A[i][i]=0
  for a,b in E:
   for j in range(n):A[b][j]=max(A[b][j],A[a][j]+1 if A[a][j]>=0 else-999)
  for case in range(12):
   L=[r.randrange(5)for i in range(n)];U=[r.randrange(L[i],5)for i in range(n)]
   if case==0:L=[0]*n;U=[3]*n
   elif case==1:L=[1]*n;U=[4]*n
   lo=case%2;hi=lo+3
   for i in V:L[i]=max(L[i],lo);U[i]=min(U[i],hi)
   old=all(L[i]+A[j][i]<=U[j]for j in range(n)for i in range(n)if A[j][i]>=0)and max(map(max,A))<=3
   R=L.copy()
   for a,b in E:R[b]=max(R[b],R[a]+1)
   new=all(R[i]<=U[i]for i in range(n))
   assert old==new;cases+=1;success+=new;path_tests+=sum(v>=0 for row in A for v in row)
 return {'graphs':1<<len(E0),'boundary_tests':cases,'feasible':success,'path_inequalities':path_tests}

def stock(S):
 H=S[:6];Q=S[6:];d=(H[0][0]-H[3][0],H[0][1]-H[3][1]);X=lambda p:cross(p,d);Y=lambda p:p[0]*d[0]+p[1]*d[1];Q=sorted(Q,key=X);n=len(Q);M={};sl={};C0={}
 for i,j in combinations(range(n),2):
  Z=[h for h in range(6)if orient(Q[i],Q[j],H[h])<0]
  if not Z or Z!=list(range(Z[0],Z[-1]+1))or (Z[0]-1,Z[-1])not in MASKS:return None
  M[i,j]=MASKS.index((Z[0]-1,Z[-1]));sl[i,j]=Fraction(Y(Q[j])-Y(Q[i]),X(Q[j])-X(Q[i]))
 for i,j,k in combinations(range(n),3):C0[i,j,k]=orient(Q[i],Q[j],Q[k]);
 def C(i,j,k):return C0[tuple(sorted((i,j,k)))]*(-1)**((i>j)+(i>k)+(j>k))
 cnt=Counter();good=True
 for ax in(0,1):
  F=[0]*n
  for t,(a,b)in enumerate(MASKS):
   E=F.copy();W=sorted((p for p,x in M.items()if x==t),key=lambda p:sl[p]);I=set(i for p in W for i in p);lo,hi=((b-3,2+a)if ax else(a,b-1))
   for i in I:E[i]=max(E[i],lo)
   R=E.copy()
   for u,v in W:
    if ax:u,v=v,u
    R[v]=max(R[v],R[u]+1)
   if b-a!=3 and ax==(0 if b-a==4 else 1):
    V=E.copy();A=sorted(W,reverse=bool(ax))
    for u,v in A:
     if ax:u,v=v,u
     V[v]=max(V[v],V[u]+1)
    # reverse lex order may not place all outgoing edges for reverse axis by source v;
    # use explicit vertex topological traversal rather than relying on tuple order.
    V=E.copy()
    for u in(range(n-1,-1,-1)if ax else range(n)):
     for v in(range(u-1,-1,-1)if ax else range(u+1,n)):
      if M[tuple(sorted((u,v)))]==t:V[v]=max(V[v],V[u]+1)
    if R!=V:return None # mixed mono turn must be correct for base-compatible stocks
    cnt['static_rank_points']+=n
   if any(R[i]>hi for i in I):good=False
   F=R
 if not good:return None
 # A base-compatible actual rank schedule. Enumerate old full walk flags vs compact single-switch flags.
 for g in range(2,6):
  for a in range(6):
   arc=sum(1<<((a+k)%6)for k in range(g));U,W=side_masks(arc);D=[set(),set()]
   for (i,j),t in M.items():
    if t in U:D[0].add((i,j))
    if t in W:D[1].add((j,i))
   def run(E,k,suf=False):
    F=set(E);L=defaultdict(list)
    for u,v in E:L[u if suf else v].append(v if suf else u)
    for _ in range(2,k+1):
     if suf:F={(u,v)for u,v in E if any(w!=u and(v,w)in F and C(u,v,w)>0 for w in L[v])}
     else:F={(u,v)for u,v in E if any(w!=v and(w,u)in F and C(w,u,v)>0 for w in L[u])}
    return F
   old=bool(run(D[0]|D[1],g));new=False
   if arc&1 and arc&8:
    f,r=width(U,0),width(W,1);x,y=next((x,g-x)for x in range(1,f+1)if 1<=g-x<=r);eps=0 if any(not arc>>j&1 for j in(1,2))else 1
    l0,l1=(x,y)if eps==0 else(y,x);L=run(D[eps],l0);R=run(D[1-eps],l1,True);Z=defaultdict(list)
    for v,w in R:Z[v].append(w)
    new=any(u!=w and C(u,v,w)>0 for u,v in L for w in Z[v]);cnt['prefix_suffix_pairs']+=sum(len(Z[v])for u,v in L)
   assert old==new;cnt['arc_comparisons']+=1;cnt['forbidden_arcs']+=old
 return dict(cnt)
if __name__=='__main__':
 A=small();G=graph_controls();R=[];tot=Counter()
 S=json.loads((P/'raw-stocks.json').read_text());Z=json.loads((P/'depth10.json').read_text());S.append({'name':'depth10-rank-valid-convex7','coordinates_hex':Z['actual_coordinates_hex']})
 for s in S:
  V=stock([tuple(int(x,16)for x in p)for p in s['coordinates_hex']]);
  if V is not None:R.append({'name':s['name'],'counts':V});tot.update(V)
 print('local',A,'graph',G,'actual',len(R),tot,flush=True)
 O={'local':A,'static_graphs':G,'stocks':R,'actual_totals':dict(tot),'n_input':len(S)}
 f=P/'reduction-result.json'
 if '--make'in sys.argv:f.write_text(json.dumps(O,separators=(',',':'))+'\n')
 else:assert json.loads(f.read_text())==json.loads(json.dumps(O))
 print('MATCH compact pair, static long-axis and unique switch reductions')
