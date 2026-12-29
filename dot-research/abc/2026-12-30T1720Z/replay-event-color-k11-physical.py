"""Exact 3+1 contact event and 2+2 threshold replay in genuine guarded S3 banks."""
from fractions import Fraction as F
from itertools import combinations
from functools import reduce
from math import lcm
from collections import Counter
import json
C=Counter()
def det(a):
    a=[list(r) for r in a];n=len(a);prev=1;sg=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if a[i][k]),None)
        if i is None:return 0
        if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
        piv=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=a[i][j]*piv-a[i][k]*a[k][j]
                assert v%prev==0
                a[i][j]=v//prev
        for i in range(k+1,n):a[i][k]=0
        prev=piv
    return sg*a[-1][-1]
def normal(A):
    return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def ff(t):return F(2,3)*t**3,t**4/6
def fp(t):return 2*t*t,F(2,3)*t**3
def pars(u,v):
    D=u*u+4*u*v+v*v
    return 3*(u+v)/D,6/D,D

from math import isqrt
def dd(x,A,T):
 a,b,c=T
 return ((A[c]-A[b])/(x[c]-x[b])-(A[b]-A[a])/(x[b]-x[a]))/(x[c]-x[a])
def brackets(x,I,s,pw):
 a,b,c=(x[i] for i in I)
 D=(a+c)*b+a*c
 z=isqrt((D.numerator<<(2*pw))//D.denominator)
 lo=F(z,1<<pw);hi=lo+F(1,1<<pw)
 return (a+b+c+lo,a+b+c+hi) if s==1 else (a+b+c-hi,a+b+c-lo)
from fractions import Fraction as F
from itertools import combinations
from math import isqrt
import json
def sgn(x):return (x>0)-(x<0)
def algsign(a,b,D):
 if not b:return sgn(a)
 if not a or sgn(a)==sgn(b):return sgn(b)
 return sgn(a)*sgn(a*a-b*b*D)
def bracket(B,G,s,pw=320):
 D=B*B-4*G
 z=isqrt((D.numerator<<(2*pw))//D.denominator)
 lo=F(z,1<<pw);hi=lo+F(1,1<<pw)
 return ((-B+lo)/2,(-B+hi)/2) if s==1 else ((-B-hi)/2,(-B-lo)/2)
def dd(x,A,T):
 a,b,c=T
 return ((A[c]-A[b])/(x[c]-x[b])-(A[b]-A[a])/(x[b]-x[a]))/(x[c]-x[a])
def test(x,A,C):
 k=len(x)
 x=list(map(F,x));A=list(map(F,A));C=list(map(F,C))
 tr=[(I,dd(x,A,I),dd(x,C,I)) for I in combinations(range(k),3)]
 ev=[];signs=0;zero_checks=0
 for I,Bc,Gc in tr:
  D=Bc*Bc-4*Gc
  if D<=0:continue
  i,j,l=I
  for s in [-1,1]:
   ok=True
   for q in range(k):
    if q in I:continue
    w=(x[q]-x[i])/(x[l]-x[i])
    aa=x[q]**2-(1-w)*x[i]**2-w*x[l]**2
    bb=A[q]-(1-w)*A[i]-w*A[l]
    cc=C[q]-(1-w)*C[i]-w*C[l]
    r=bb-aa*Bc;t=cc-aa*Gc
    z=algsign(t-r*Bc/2,s*r/2,D)
    signs+=1
    zero_checks+=int(z==0)
    if z<=0:ok=False
   if ok:ev.append((I,Bc,Gc,s,bracket(Bc,Gc,s)))
 ev.sort(key=lambda e:e[-1][0])
 assert all(a[-1][1]<b[-1][0] for a,b in zip(ev,ev[1:]))
 E=sorted(set(e[0] for e in ev))
 masks=[sum(1<<i for i in e) for e in E]
 full=(1<<k)-1
 inds=[m for m in range(1<<k) if all(m&e!=e for e in masks)]
 maxind=max(m.bit_count() for m in inds)
 colorings=[m for m in inds if full^m in inds]
 assert not colorings
 bads=[sum(1<<i for i,e in enumerate(masks) if m&e==e or (full^m)&e==e) for m in range(1<<(k-1))]
 # Find minimum non2-colorable subinventory.
 critical=list(range(len(masks)))
 for i in list(critical):
  q=[j for j in critical if j!=i]
  if all(sum(1<<j for j in q)&w for w in bads):critical=q
 assert critical
 assert all(any((sum(1<<i for i in critical if i!=j)&w)==0 for w in bads) for j in critical)
 out={"k":k,"abscissas":[int(v) for v in x],"beta":[int(v) for v in A],"gamma":[int(v) for v in C],"all_triples":E,"strict_events":len(ev),"exact_signs":signs,"zero_residuals_at_triple_roots":zero_checks,"max_independent":maxind,"maximum_independent_sets":[[i for i in range(k) if m>>i&1] for m in inds if m.bit_count()==maxind],"all_two_colorings_checked":1<<k,"two_colorings":len(colorings),"deletion_minimal_obstruction_edges":[E[i] for i in critical],"three_coloring":None}
 import itertools
 for col in itertools.product(range(3),repeat=k):
  if all(len({col[j] for j in e})>1 for e in E):out["three_coloring"]=col;break
 assert out["three_coloring"]
 return ev,out
x=list(map(F,range(11)));A0=list(map(F,[-103,1198,45,660,-60,-250,-109,928,-198,-346,443]));C0=list(map(F,[44,687,-65,60,-202,801,-307,556,-204,-26,-540]))
ev,out=test(x,A0,C0)
shift=F(2);scale=F(2048);u=F(1)
beta=[a/scale-2*b*b*shift for a,b in zip(A0,x)]
gam=[c/scale**2-a*shift/scale+b*b*shift*shift for a,b,c in zip(A0,x,C0)]
Bu={b:((4*u*b*b-a)/3,(c-u*u*b*b+u*(4*u*b*b-a))/6) for b,a,c in zip(x,beta,gam)}
success=False
for pw in range(24,121,8):
 delta=F(1,2**pw);lam=delta**4
 prec=16*pw+100
 bs=[]
 for I,B,G,s,w in ev:
    a,b=bracket(B,G,s,prec)
    bs.append((shift+a/scale,shift+b/scale))
 assert all(a[1]<b[0] for a,b in zip(bs,bs[1:]))
 assert bs[0][0]>u
 if any(a[1]+4*delta>=b[0] for a,b in zip(bs,bs[1:])):continue
 banks={u:Bu};pred=[]
 for t,(I,_,_,s,_) in enumerate(ev):
    l,m,r=I;a,b,c=[x[i] for i in I]
    v=(bs[t][0]+bs[t][1])/2
    p,q,D=pars(u,v)
    du=2*u+4*v;dv=4*u+2*v
    pu=3/D-3*(u+v)*du/D**2;pv=3/D-3*(u+v)*dv/D**2
    qu=-6*du/D**2;qv=-6*dv/D**2
    X=Bu[b][0]-(Bu[a][0]*(c-b)+Bu[c][0]*(b-a))/(c-a)
    Y=Bu[b][1]-(Bu[a][1]*(c-b)+Bu[c][1]*(b-a))/(c-a)
    ru=-pu*X+qu*Y;rv=-pv*X+qv*Y
    assert rv
    h=lambda z:z*z-p*Bu[z][0]+q*Bu[z][1]
    slope=(h(c)-h(a))/(c-a)
    ss=-slope*ru/rv
    d=F(2)
    Hv={F(z):F((z-2)**2)+ss*z for z in range(1,4)}
    Bv={z:(z**3,(Hv[z]-z*z+p*z**3)/q) for z in Hv}
    assert v not in banks
    banks[v]=Bv
    pred.append([(u,a),(u,b),(u,c),(v,d)])
 rows=[];tags=[]
 for z,B in banks.items():
    f=ff(z);fpz=fp(z)
    for h in B:
       X=z+lam*h;Z=tuple(x+lam*h*y+lam*lam*w for x,y,w in zip(f,fpz,B[h]))
       rows.append((F(1),X,Z[0],Z[1],X*X+lam**4*dot(Z,Z)));tags.append((z,h))
    for i in [-1,1]:
       t=z+i*delta;Z=ff(t)
       rows.append((F(1),t,Z[0],Z[1],t*t+lam**4*dot(Z,Z)));tags.append((z,'guard'+str(i)))
 A=[]
 for row in rows:
    den=lcm(*(v.denominator for v in row))
    A.append(tuple(int(v*den) for v in row))
 lookup={tag:j for j,tag in enumerate(tags)}
 checks=0;good=True
 for f in pred:
    ids=[lookup[z] for z in f]
    n=normal([A[i] for i in ids])
    if n[4]<0:n=tuple(-z for z in n)
    if not n[4]:good=False;break
    vals=[dot(n,z) for z in A];checks+=len(vals)
    if any(v<=0 for j,v in enumerate(vals) if j not in ids) or any(vals[j] for j in ids):good=False;break
 if good:
    success=True
    print(json.dumps(dict(guard_exponent=pw,root_bracket_bits=prec,actual_sites=len(rows),true_simultaneous_three_plus_one_facets=len(pred),exact_support_comparisons=checks,source_non2_color_obstruction=out),sort_keys=True))
    break
assert success
