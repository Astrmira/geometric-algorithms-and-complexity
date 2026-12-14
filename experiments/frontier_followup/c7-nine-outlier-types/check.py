from common import *
from collections import defaultdict
from itertools import combinations
weights={
 '012':(2,0,0,0),'013':(1,0,0,2),'014':(0,0,0,4),'023':(2,0,0,0),
 '024':(2,0,0,0),'034':(0,4,0,0),'123':(2,0,0,0),'124':(2,0,0,0),
 '134':(1,2,0,0),'234':(2,0,0,0)}
R=[0]*len(E); rec=[[]for _ in range(135)];hit=[[]for i in range(135)]
for i,e in enumerate(E):
 for M in (3,7):
  R[i]+=2*(bool(M>>(e[0]//27)&1)!=bool(M>>(e[1]//27)&1))
for k,g,b in hard_blocks():
 w=(4,2,4)[k]
 for e in b:R[ei[e]]+=w
 for i in {i for e in b for i in e}:
  hit[i].append((k,g,w,b))
for i,t in enumerate(T):
 a,*w=weights[''.join(str(i//27)for i in t)]
 for l,v in enumerate(t):
  p=tuple(j for j in t if j!=v); k=ei[p]
  old=a+sum(w)-w[l]; R[k]-=old
  rec[v].append((i,p,k,4-old))
assert min(R)==0
def calc(O):
 z=set(O); buckets={}; mult=set(); hb={}
 for i in z:
  for k,p,j,new in rec[i]:
   if z.isdisjoint(p):buckets[j]=buckets.get(j,0)+new
   else:mult.add(k)
  for k,g,w,b in hit[i]:hb[k,g]=(w,b)
 cusp=sum(max(0,u-R[j]) for j,u in buckets.items())
 loss=sum(w*max(0,11-sum(z.isdisjoint(e)for e in b))for w,b in hb.values())
 return 2054-8*len(z)-loss+4*len(mult)+cusp
allpairs=Counter()
typ={}
for k,t in enumerate(T):
 a,*w=weights[''.join(str(i//27)for i in t)]
 sv=[]
 for l,v in enumerate(t):
  edge=tuple(i for i in t if i!=v);var=ei[edge]
  raw=4-(a+sum(w)-w[l])
  sv.append(max(0,raw-R[var]))
 assert sum(sv)<=8
 assert tuple(sv)==typ.setdefault(tuple(i//27 for i in t),tuple(sv))
 for i,j in combinations(range(3),2):allpairs[t[i],t[j]]+=4-sv[i]-sv[j]
assert all((R[j]==0 or q==1) for j,q in enumerate(Counter(e for t in T for e in combinations(t,2))[e] for e in E))
for (i,j),v in allpairs.items():
 a,b=i//27,j//27; u,w=i%27,j%27
 expected=0
 if (a,b) in ((0,1),(3,4)):expected=22 if u==w else 0
 if (a,b) in ((1,2),(2,3)):expected=6 if u==w else 0
 if (a,b) in ((0,2),(1,3),(2,4)):
  pos=a
  expected=({0:6,1:2,2:6}[a] if all((x!=y)==(k==pos)for k,(x,y)in enumerate(zip(W[u],W[w])))else 0)
 assert v==expected
 if v==2:
  assert (u,i,j)in T and (i,j,108+w)in T
  assert sum(typ[0,1,3])==4 and sum(typ[1,3,4])==4
blocks=list(hard_blocks())
S=[{v for e in B for v in e}for k,g,B in blocks]
assert all(len(A)==9 for A in S)
assert max(len(a&b)for a,b in combinations(S,2))==2
def rank(V,B):
 C={v:v for v in V}
 def p(k):
  while k!=C[k]:k=C[k]
  return k
 s=0
 for i,j in B:
  if i not in V or j not in V:continue
  x,y=p(i),p(j)
  if x==y:s+=1
  else:C[x]=y
 return s
for idx,(k,g,B) in enumerate(blocks):
 for l,r in ((4,0),(5,1),(8,3),(9,4)):
  assert max(rank(set(v),B)for v in combinations(S[idx],l))==r
for i in range(135):assert calc((i,))-2054==[16,-2,-22,-2,16][i//27]
summary=[]
for k in range(9):
 highs=[]
 for e in range(k+1):
  for m in range(k-e+1):
   c=k-e-m
   b=0 if k<=4 else (8 if k<=7 else 12)
   if (c==0 and m<=5)or(c==1 and m<=3):b=0
   v=16*e+20*min(e,m)-22*c+6*min(4*c,2*e,e*c)+6*min(2*c,m)+b
   highs.append(v)
 summary.append((k,max(highs),(2054+max(highs))//4))
assert summary[-1]==(8,144,549) and max(x[2]for x in summary)==549
import json
print(json.dumps(dict(k_values=summary,traces=len(T),edges=len(E),blocks=len(blocks),checked_small_rank_profiles=4*len(blocks)),sort_keys=True))
for z,z1 in combinations(blocks,2):
 k,g,B=z;l,h,C=z1
 V={v for e in B for v in e};U={v for e in C for v in e}
 assert len(V&U)<=max(0,3-abs(k-l)) if k!=l else not V&U
for k,g,B in blocks:
 U={v for e in B for v in e}
 assert max(rank(set(v),B)for v in combinations(U,6))<=2
for z in range(54,81):
 word=z%27
 L=[i for i in range(27)if all((a!=b)==(j==0)for j,(a,b)in enumerate(zip(W[i],W[word])))]
 RR=[108+i for i in range(27)if all((a!=b)==(j==2)for j,(a,b)in enumerate(zip(W[i],W[word])))]
 assert len(L)==len(RR)==2
 l,r=27+word,81+word
 for T0 in (((word,l,z),(z,r,108+word))+tuple((i,z,j)for i in L for j in RR)+tuple((i,z,r)for i in L)+tuple((l,z,j)for j in RR)):
  assert T0 in T
  assert sum(typ[tuple(i//27 for i in T0)]) in (4,6)
assert max(6*(a+b)+4*(l+r)-4*(a*b+a*r+l*b)for a,b,l,r in product(range(3),range(3),range(2),range(2)))==16
def U(e,m,c,p):
 return 16*e-2*m-22*c+22*p+2*(m-p)+6*min(4*c,2*e,e*c,e+1 if c==2 else 135)+6*min(m,2*c)
ok=[]
for e,m,c in product(range(10),repeat=3):
 if e+m+c!=9:continue
 for p in range(min(e,m)+1):
  b=U(e,m,c,p)
  # One middle carrier vertex allows at most one cyclic block with rank 1 when m<=4.
  # If c=0, m<=5 center-free middles cannot form a 6-cycle.
  d=0 if (c==0 and m<=5)or(c==1 and m<=3)else 2 if c==1 and m==4 else 16
  if b+d<146:continue
  if c==1:
   assert p==m and m<=4
   b=16*e+20*m-22+16
   assert b+d<146
  else:ok.append((e,m,c,p,b+d))
assert ok==[(5,4,0,4,160),(6,3,0,3,156),(7,2,0,2,152),(8,1,0,1,148)]
z=(0,1,2,12,13,27,28,29,39)
assert calc(z)==2214 and calc((0,1,2,12,27,28,29,39))==2198
print(json.dumps(dict(nine_outlier_necessary=ok,max_integer_upper=553,example=list(z),projected_numerator_example=calc(z)),sort_keys=True))
