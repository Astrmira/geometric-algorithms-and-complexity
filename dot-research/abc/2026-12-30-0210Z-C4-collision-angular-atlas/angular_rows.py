
from itertools import combinations as Cmb,permutations
from fractions import Fraction as F
import json,sys,math
def ori(w,t,TN):return (1 if (w>>TN[tuple(sorted(t))])&1 else -1)*(-1)**sum(a>b for a,b in Cmb(t,2))
def far(w,i,j,n,TN):
 z=[ori(w,(i,j,k),TN) for k in range(n) if k!=i and k!=j]
 return -1 if all(x>0 for x in z) else 1 if all(x<0 for x in z) else 0
def make(n,rec):
 E=list(Cmb(range(n),2));T=sorted(Cmb(range(n),3),key=lambda t:(t[2],t[0]));TN={t:i for i,t in enumerate(T)};EN={t:i for i,t in enumerate(E)}
 w=rec['w'];multi=rec['multi'];p=multi[0];q=multi[1] if len(multi)==2 else min(j for j in range(n) if j!=p)
 o=lambda *t:ori(w,t,TN)
 v=lambda i,j:EN[tuple(sorted((i,j)))]
 left={r for r in range(n) if r not in (p,q) and o(p,q,r)<0};right=set(range(n))-left-{p,q}
 orderlist=[L+(p,q)+R for L in permutations(left) for R in permutations(right)]
 N=len(E)+len(multi);W=2*N+2;M=W-2;K=W-1
 Z=(0,)*W
 def u(i):return tuple(int(j==i) for j in range(W))
 def add(*A):return tuple(map(sum,zip(*A)))
 def mul(A,k):return tuple(k*a for a in A)
 def diff(A,B):return add(A,mul(B,-1))
 ONE=u(K);MAR=u(M)
 for order in orderlist:
    pos={a:i for i,a in enumerate(order)}
    sx=lambda i,j:1 if pos[i]<pos[j] else -1
    def rank(i,j,k,l): # comparison for chord directions sharing vertex provided as i->j, k->l
       # Use exact oriented signs; orient between two vectors with common endpoint.
       if i==k:s=o(i,j,l)
       elif i==l:s=-o(i,j,k)
       elif j==k:s=-o(j,i,l)
       elif j==l:s=o(j,i,k)
       else:raise RuntimeError('not incident')
       return s*sx(i,j)*sx(k,l)
    rows=[];labels=[];arcranks=set()
    def row(name,*A,strict=False):
       R=add(*A,*( [MAR] if strict else [] ));D=math.lcm(*(F(a).denominator for a in R));R=tuple(int(D*a) for a in R);g=math.gcd(*R)
       rows.append(tuple(a//g for a in R) if g>1 else R);labels.append(name)
    z=v(p,q)
    for phase,edges in enumerate((rec['X'],rec['Y'])):
       off=phase*N
       def a(i,j):return u(v(i,j)+off)
       def split(i):return u(off+len(E)+multi.index(i))
       def less(i,j,k,l):return rank(i,j,k,l)>0
       def angle(i,j,k):
          A=diff(a(k,j),a(k,i))
          if not less(k,i,k,j):A=mul(A,-1)
          return diff(ONE,A) if sx(k,i)!=sx(k,j) else A
       for i in range(N):
          A=u(off+i)
          if i==z:
             row(f'p{phase}:vertical+',A);row(f'p{phase}:vertical-',mul(A,-1))
          else:
             row(f'p{phase}:low{i}',mul(A,-1),strict=True);row(f'p{phase}:high{i}',A,mul(ONE,-1),strict=True)
       for i,j,k in Cmb(order,3):
          L=(a(i,j),a(i,k),a(j,k))[::o(i,j,k)]
          idx=[v(i,j),v(i,k),v(j,k)][::o(i,j,k)]
          for b,c in zip(idx,idx[1:]):arcranks.add((b,c))
          for A,B in zip(L,L[1:]):row(f'p{phase}:tri{i,j,k}',diff(A,B),strict=True)
       edgeSet=set(map(tuple,edges))
       triangles=[]
       for i,j,k in T:
          if not ({tuple(sorted(e)) for e in Cmb((i,j,k),2)}<=edgeSet):continue
          sig=o(i,j,k)
          if any(all(o(a,b,r)==sig for a,b in [(i,j),(j,k),(k,i)]) for r in range(n) if r not in (i,j,k)):continue
          triangles.append((i,j,k))
       assert len(triangles)==2*n-2-sum(bool(far(w,i,j,n,TN)) for i,j in edgeSet)
       ends={}
       for i,j in edgeSet:
          li=[next(r for r in tri if r not in (i,j)) for tri in triangles if i in tri and j in tri]
          assert len(li)==(1 if far(w,i,j,n,TN) else 2)
          lo=[r for r in li if o(i,j,r)<0];hi=[r for r in li if o(i,j,r)>0]
          assert len(lo)<=1 and len(hi)<=1
          ends[i,j]=(lo[0] if lo else None,hi[0] if hi else None);ends[j,i]=(hi[0] if hi else None,lo[0] if lo else None)
          if len(li)==2:row(f'p{phase}:Delaunay{i,j}',angle(i,j,li[0]),angle(i,j,li[1]),mul(ONE,-1),strict=True)
       for i,(P,sg) in zip(multi,rec['S']):
          P={int(j):L for j,L in P.items()};sg={int(j):s for j,s in sg.items()}
          j0=q if i==p else p
          s_v=sg[j0]*sx(i,j0)
          # The pivot direction p->q is negative vertical. Its opposite has sign -1 along the limiting x-order.
          # Therefore s_v is the sign of the actual x-component.
          for j in range(n):
             if j==i:continue
             s=sg[j]
             sign=s*sx(i,j)*s_v
             if sign>0:arcranks.add((v(i,j),len(E)+multi.index(i)))
             else:arcranks.add((len(E)+multi.index(i),v(i,j)))
             row(f'p{phase}:sector{i,j}',mul(diff(a(i,j),split(i)),sign),strict=True)
             if not P[j][phase]:continue
             L=P[j][phase];rr=ends[i,j]
             delta=add(diff(split(i),a(i,j)),mul(ONE,s if sx(i,j)!=s_v else 0))
             for ix,r in enumerate(rr):
                if r is None:continue
                D=add(diff(a(i,r),a(j,r)),mul(ONE,F(1 if less(i,r,j,r) else -1,2)))
                sign0=1 if L[0 if ix==0 else -1] else -1
                row(f'p{phase}:radial{i,j,r}',mul(add(mul(diff(delta,D),s),mul(ONE,F(-1,2))),sign0),strict=True)
       if len(multi)==2 and rec['order'][phase]:
          i,j=multi;deltas=[]
          for k,(P,sg) in zip(multi,rec['S']):
             sg={int(t):s for t,s in sg.items()}
             s=sg[j if k==i else i];s_v=s*sx(k,j if k==i else i)
             # pivot is vertical and theta=0, so projective phi=split directly (0,1), regardless of actual orient.
             deltas.append(split(k))
          row(f'p{phase}:switch-order',mul(add(*deltas,mul(ONE,-1)),rec['order'][phase]),strict=True)
    yield order,rows,labels,N,arcranks

