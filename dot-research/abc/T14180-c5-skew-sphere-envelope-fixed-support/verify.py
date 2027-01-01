#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
import random,json
def det3(A):
 return sum((-1)**i*A[0][i]*(A[1][(i+1)%3]*A[2][(i+2)%3]-A[1][(i+2)%3]*A[2][(i+1)%3])*(-1)**i for i in range(3))
def sq(v):return sum(x*x for x in v)
def grad_shape(ct,st,p):
 x,y,z=p;L=x-y*ct/st;K=y/st;h=sq(p)-z
 # homogeneous conic matrix
 M=[[1-z,0,-L],[0,z,-K],[-L,-K,h]]
 D=det3(M)
 # independently closed determinant expression
 assert D==(1-z)*z*h-(1-z)*K*K-z*L*L
 oldA=z==0 and y==0
 oldB=z==1 and L==0
 assert (D==0)==(oldA or oldB)
 if z!=0 and z!=1:
  a=L/(1-z);b=K/z
  assert h-(1-z)*a*a-z*b*b==-z*(1-z)*(a*a+b*b-2*ct*a*b+1)
  assert a*a+b*b-2*ct*a*b+1>0
 def coeff_der(v):
  a,b,c0=v
  return (-c0,c0,-2*(a-b*ct/st),-2*b/st,2*sum(q*w for q,w in zip(p,v))-c0)
 ncheck=0
 for v in [(F(1),F(0),F(0)),(F(0),F(1),F(0)),(F(0),F(0),F(1)),(F(3),F(-2),F(7))]:
  E=coeff_der(v);assert E[0]+E[1]==0 and any(E);ncheck+=1
 return D,ncheck
def rot(u,v):
 c=(1-u*u)/(1+u*u);s=2*u/(1+u*u)
 return (c*v[0]-s*v[1],s*v[0]+c*v[1],v[2])
def curve(u,v=None):
 radial=(F(3,10),F(4,10),F(0));w=(F(-4,5),F(3,5),F(0))
 q=tuple(radial[i]+u*w[i]+(v if v is not None and i==2 else 0) for i in range(3))
 q=rot(u,q);p=(q[0],q[1],q[2]+F(1,2))
 assert sq((p[0],p[1],p[2]-F(1,2)))==F(1,4)+u*u+(0 if v is None else v*v)
 return p
def power(ct,st,t,s,p):
 x,y,z=p
 return (1-z)*t*t+z*s*s-2*(x-y*ct/st)*t-2*y*s/st+sq(p)-z
def control(ct,st,m,surf):
 delta=F(1,4*m);T=[F(2*j+1,2)*delta for j in range(-m,m)]
 if surf:
  params=[(u,v*delta) for u in T for v in range(-m+1,m) if (u,v*delta)!=(-delta/2,F(0))]
 else:params=[(u,None) for u in T if u!=-delta/2]
 P=[curve(u,v) for u,v in params];assert len(P)==len(set(P))
 assert all(0<p[2]<1 for p in P)
 for p in P:assert grad_shape(ct,st,p)[0]
 rows=[];retained=0;excluded=0;checks=0
 for i in range(len(T)-1):
  for j in range(len(T)-1):
   t=(T[i]+T[i+1])/2;s=(T[j]+T[j+1])/2
   c=(t,(s-ct*t)/st,(1+t*t-s*s)/2);rho=sq(c)-t*t+delta*delta/4
   A=[sq([p[k]-c[k] for k in range(3)])-rho for p in P]
   assert all(v==power(ct,st,t,s,p)-delta*delta/4 for p,v in zip(P,A))
   checks+=len(A)
   if min(A)<0:excluded+=1;continue
   retained+=1;zero=[i for i,a in enumerate(A) if a==0]
   if zero:rows.append(dict(t=str(t),s=str(s),labels=[i for i in zero],params=[[str(params[i][0]),str(params[i][1])] for i in zero]))
 assert any(r['t']=='0' and r['s']=='0' for r in rows)
 # limit central envelope check: contact p at u=v=0 has stationarity along support,
 # but F parameter gradient not zero.
 p=curve(F(0),F(0) if surf else None)
 assert power(ct,st,F(0),F(0),p)==0
 assert any([-2*(p[0]-p[1]*ct/st),-2*p[1]/st])
 return dict(angle=[str(ct),str(st)],m=m,delta=str(delta),surface=surf,grid=(len(T)-1)**2,added=len(P),excluded=excluded,retained=retained,enriched=len(rows),power_checks=checks,rows=rows)
def run():
 SM=[];nchecks=0;rng=random.Random(538116)
 for ct,st in [(F(0),F(1)),(F(3,5),F(4,5)),(F(-5,13),F(12,13))]:
  P=[(F(i),F(j),F(k,2)) for i,j,k in product(range(-2,3),range(-2,3),range(-2,5))]+[(i*ct,i*st,F(1)) for i in range(-3,4)]
  for p in P:
   D,c=grad_shape(ct,st,p);nchecks+=c
   SM.append(dict(angle=[str(ct),str(st)],p=list(map(str,p)),det=str(D)))
 out=[]
 for ct,st in [(F(0),F(1)),(F(3,5),F(4,5))]:
  for surf in [False,True]:
   for m in [3,5,8]:out.append(control(ct,st,m,surf))
 print(json.dumps(dict(conic=SM,stocks=out,totals={'conic_tests':len(SM),'derivative_checks':nchecks,**{k:sum(r[k] for r in out) for k in ('grid','added','excluded','retained','enriched','power_checks')}}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

