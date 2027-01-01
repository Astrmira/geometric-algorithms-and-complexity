from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
import math,random,json

def rank_constraints(n,prefix):
 return [(j,i,1,1)for k,i in enumerate(prefix)for j in range(n)if j not in prefix[:k+1]]
def level_rays(n,prefix):
 h=0;H=[];rem=[i for i in range(n)if i not in prefix]
 for i in prefix:h|=1<<i;H.append(h)
 for k in range(1,1<<len(rem)):
  a=h
  for j,i in enumerate(rem):
   if k>>j&1:a|=1<<i
  H.append(a)
 return {tuple(int(h>>i&1)for i in range(n))for h in H}
def linear(v,a):
 i,j,p,q=a;return q*v[i]-p*v[j]
def primitive(v):
 d=math.gcd(*v);assert d>0 and min(v)>=0;return tuple(t//d for t in v)
def intersect_generators(R,c):
 neg=[];pos=[];out=set()
 for v in R:
  f=linear(v,c)
  if f<=0:out.add(v)
  if f<0:neg.append((f,v))
  if f>0:pos.append((f,v))
 for a,u in pos:
  for b,v in neg:out.add(primitive(tuple(-b*x+a*y for x,y in zip(u,v))))
 return out
def active_connected(v,constraints):
 S={i for i,x in enumerate(v)if x>0}
 if not S:return False
 H={i:set()for i in S}
 for i,j,p,q in constraints:
  if i in S and j in S and q*v[i]==p*v[j]:H[i].add(j);H[j].add(i)
 vis={min(S)};todo=list(vis)
 while todo:
  i=todo.pop()
  for j in H[i]-vis:vis.add(j);todo.append(j)
 return vis==S
def rational_rank(A,n):
 rows=[list(map(F,row))for row in A];r=0
 for j in range(n):
  p=next((k for k in range(r,len(rows))if rows[k][j]),None)
  if p is None:continue
  rows[r],rows[p]=rows[p],rows[r];z=rows[r][j];rows[r]=[x/z for x in rows[r]]
  for k in range(r+1,len(rows)):
   if rows[k][j]:
    a=rows[k][j];rows[k]=[x-a*y for x,y in zip(rows[k],rows[r])]
  r+=1
 return r
def active_rank(v,C):
 n=len(v);A=[]
 for i,x in enumerate(v):
  if x==0:
   r=[0]*n;r[i]=1;A.append(r)
 for i,j,p,q in C:
  if q*v[i]==p*v[j]:
   r=[0]*n;r[i]=q;r[j]=-p;A.append(r)
 return rational_rank(A,n)
def cone(n,prefix,cuts,control=False):
 C=rank_constraints(n,prefix);R=level_rays(n,prefix);stats=Counter()
 if control:
  for v in R:assert all(linear(v,a)<=0 for a in C)
 for cut in cuts:
  C.append(cut);A=intersect_generators(R,cut)
  if control:
   for v in A:
    assert all(linear(v,a)<=0 for a in C)
    assert active_connected(v,C)==(active_rank(v,C)==n-1);stats['rank_checks']+=1
  R={v for v in A if active_connected(v,C)};stats['raw_rays']+=len(A);stats['extreme_rays']+=len(R)
 return tuple(sorted(R)),stats
def positive_ratio(R,a,b):
 A=[sum(v[i]for i in a)for v in R];B=[sum(v[i]for i in b)for v in R]
 if any(x>0 and y==0 for x,y in zip(A,B)):return None
 return max((F(x,y)for x,y in zip(A,B)if y),default=F(0))
def product_coeff(R,a,b):
 A=[sum(v[i]for i in a)for v in R];B=[sum(v[i]for i in b)for v in R]
 return [A[i]*B[j]+(A[j]*B[i]if i!=j else 0)for i in range(len(R))for j in range(i,len(R))]
def product_ratio(R,a,b,c,d):
 A=product_coeff(R,a,b);B=product_coeff(R,c,d)
 if any(x>0 and y==0 for x,y in zip(A,B)):return None
 return max((F(x,y)for x,y in zip(A,B)if y),default=F(0))
def main():
 rng=random.Random(9417);ct=Counter()
 for n in range(3,8):
  intervals=[tuple(range(i,j))for i,j in combinations(range(n+1),2)]
  for k in range(16):
   x=[F(rng.randrange(1,200),rng.randrange(1,200))for i in range(n)]
   order=tuple(sorted(range(n),key=lambda i:x[i],reverse=True));pref=order[:rng.randrange(1,n+1)];cuts=[]
   for j in range(4):
    i,l=rng.sample(range(n),2)
    c=x[i]/x[l]*F(rng.randrange(101,200),100);cuts.append((i,l,c.numerator,c.denominator))
   R,z=cone(n,pref,cuts,True);ct.update(z);ct['stocks']+=1
   assert R
   for v in R:assert active_connected(v,rank_constraints(n,pref)+cuts)
   for a,b in product(intervals,repeat=2):
    r=positive_ratio(R,a,b);aa=sum(x[i]for i in a);bb=sum(x[i]for i in b)
    if r is None:ct['unbounded']+=1;continue
    assert aa<=r*bb;ct['finite_interval_checks']+=1
   for j in range(20):
    a,b,c,d=[rng.choice(intervals)for _ in range(4)];r=product_ratio(R,a,b,c,d)
    if r is None:ct['unbounded_product']+=1;continue
    assert sum(x[i]for i in a)*sum(x[i]for i in b)<=r*sum(x[i]for i in c)*sum(x[i]for i in d);ct['finite_product_checks']+=1
 print('WEIGHTED CONE MATCH',dict(ct))
if __name__=='__main__':main()
