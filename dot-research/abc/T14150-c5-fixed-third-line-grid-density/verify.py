#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
import json
def add(*P):
 Q={}
 for a in P:
  for k,v in a.items():Q[k]=Q.get(k,F(0))+v
 return {k:v for k,v in Q.items() if v}
def mul(A,B):
 Q={}
 for (i,j),a in A.items():
  for (k,l),b in B.items():
   p=(i+k,j+l);Q[p]=Q.get(p,F(0))+a*b
 return {k:v for k,v in Q.items() if v}
def sc(a,P):return {k:a*v for k,v in P.items() if a*v}
def co(a):return {(0,0):F(a)} if a else {}
def sq(x):return sum(a*a for a in x)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def poly_ctr(ct,st):return [{(1,0):F(1)},{(0,1):1/st,(1,0):-ct/st},{(0,0):F(1,2),(2,0):F(1,2),(0,2):F(-1,2)}]
def fpoly(ct,st,p,w):
 c=poly_ctr(ct,st)
 X=add({(2,0):F(1)},*[sc(-2*a,b) for a,b in zip(p,c)],co(sq(p)))
 L=add(*[sc(a,b) for a,b in zip(w,c)],co(-dot(w,p)))
 return add(X,sc(-1,mul(L,L)))
def qpoly(ct,st,p):
 x,y,z=p
 return {(2,0):1-z,(0,2):z,(1,0):-2*(x-y*ct/st),(0,1):-2*y/st,(0,0):sq(p)-z}
def val(poly,t,s):return sum(x*t**i*s**j for (i,j),x in poly.items())
def polytext(P):return [[i,j,str(x)] for (i,j),x in sorted(P.items()) if x]
def classify():
 rows=[]
 for ct,st in [(F(0),F(1)),(F(3,5),F(4,5)),(F(-5,13),F(12,13))]:
  ww=[(F(1),F(0),F(0)),(ct,st,F(0)),(F(0),F(1),F(0)),(F(0),F(0),F(1)),(F(0),F(3,5),F(4,5)),(F(3,5),F(4,5),F(0)),(F(4,5),F(-3,5),F(0))]
  for w in ww:
   for p in product([F(0),F(1,2),F(1)],repeat=3):
    P=fpoly(ct,st,p,w)
    oldA=w[1]==w[2]==0 and p[1]==p[2]==0
    oldB=w[2]==0 and w[0]*st==w[1]*ct and p[2]==1 and p[0]*st==p[1]*ct
    assert bool(P)==not_(oldA or oldB)
    if w[2]:assert P[(0,4)]==-w[2]**2/4
    else:assert all(i+j<=2 for i,j in P)
    assert any(qpoly(ct,st,p).values())
    rows.append(dict(angle=[str(ct),str(st)],p=list(map(str,p)),w=list(map(str,w)),F=polytext(P),Q=polytext(qpoly(ct,st,p)),old=bool(oldA or oldB)))
 return rows
def not_(x):return not x
def control(ct,st,p,w,m):
 # Fixed A/B/C on compact segments. Each grid has central A and B interval
 # [-delta/2,+delta/2]. Fixed third line tangent to its limiting sphere.
 # C samples include +delta/2, omit -delta/2, dense O(delta) mesh.
 D=F(1,m);T=[F(2*i+1,2)*D for i in range(-m,m)]
 U=[t for t in T if t!=-D/2]
 assert U[0]==T[0] and U[-1]==T[-1]
 q=[tuple(p[i]+a*w[i] for i in range(3)) for a in U]
 mesh=max(a-b for a,b in zip(U[1:],U))
 Fp=fpoly(ct,st,p,w);assert Fp
 s0=F(0);t0=F(0);rows=[];neg=0;powerchecks=0;interior=0;end=0
 for i in range(len(T)-1):
  for j in range(len(T)-1):
   t=(T[i]+T[i+1])/2;s=(T[j]+T[j+1])/2
   c=(t,(s-t*ct)/st,(1+t*t-s*s)/2)
   rho=sq(c)-t*t+D*D/4
   Q=[sq(tuple(a-b for a,b in zip(site,c)))-rho for site in q]
   powerchecks+=len(Q)
   if min(Q)<0:neg+=1;continue
   hits=[a for a,x in enumerate(Q) if x==0]
   if not hits:continue
   tau0=dot(w,tuple(a-b for a,b in zip(c,p)));res=val(Fp,t,s)
   assert res==min(Q[a]-(U[a]-tau0)**2 for a in range(len(U)))+D*D/4
   for k in hits:
    # exact F_t residual and endpoint conditions.
    if k in (0,len(U)-1):
     assert val(qpoly(ct,st,q[k]),t,s)==D*D/4
     end+=1
    else:
     assert abs(U[k]-tau0)<=mesh/2
     assert D*D/4-mesh*mesh/4<=res<=D*D/4
     interior+=1
   rows.append(dict(i=i,j=j,contact=[str(U[a]) for a in hits],t=str(t),s=str(s),F_t=str(res),rho=str(rho)))
 assert any(F(r['t'])==0 and F(r['s'])==0 and str(D/2) in r['contact'] for r in rows)
 return dict(angle=[str(ct),str(st)],p=list(map(str,p)),w=list(map(str,w)),m=m,delta=str(D),grid_size=(len(T)-1)**2,excluded=neg,enriched=len(rows),interior_contacts=interior,endpoint_contacts=end,mesh=str(mesh),power_checks=powerchecks,rows=rows)
def run():
 C=classify()
 out=[]
 for ct,st in [(F(0),F(1)),(F(3,5),F(4,5)),(F(-5,13),F(12,13))]:
  for p,w in [((F(3,10),F(4,10),F(1,2)),(F(-4,5),F(3,5),F(0))),((F(1,2),F(0),F(1,2)),(F(0),F(3,5),F(4,5)))]:
   assert sq(w)==1 and sq(tuple(a-b for a,b in zip(p,(0,0,F(1,2)))))==F(1,4) and dot(w,(p[0],p[1],p[2]-F(1,2)))==0
   for m in (3,5,9,15):out.append(control(ct,st,p,w,m))
 print(json.dumps(dict(classifications=C,stocks=out,totals={'polynomials':len(C),**{k:sum(r[k] for r in out) for k in ('grid_size','excluded','enriched','interior_contacts','endpoint_contacts','power_checks')}}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

