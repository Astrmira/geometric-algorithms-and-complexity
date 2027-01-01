from fractions import Fraction as F
from collections import deque
from math import gcd
import random,json
import sympy as S
checks=0
def eq(a,b):
 global checks
 assert a==b,(a,b)
 checks+=1
def ge(a,b):
 global checks
 assert a>=b,(a,b)
 checks+=1
def gt(a,b):
 global checks
 assert a>b,(a,b)
 checks+=1
# Exact algebra of left limiting biased potential difference.
n,m,b=S.symbols('n m b');a=m*b;A=a*a;B=(m-1)*b*b;C=m*b*b;E=(1-b)*A+b*C
eq(S.factor(2*a*(E-B)/(A-B)-((1-b)*2*a+2*b*b)+2*b*b*(m-1)**2/(m*m-m+1)),0)
# Perturbed mean completed square, independent q.
q,ap,H,v=S.symbols('q ap H v')
eq(S.factor(-q*H*H+(q*H+v)**2/(q+ap)-v*v/ap+q*ap/(q+ap)*(H-v/ap)**2),0)
def tree(P,T,stage=1):
 if P==1:return [(0,c,F(1,T),stage) for c in range(T)]
 a=F(P,T);n=T//P;R=T-n*P
 return [(i,n*i+j,a,stage) for i in range(P) for j in range(n)]+[(c,n*P+r,a*s,st) for r,c,s,st in tree(R,P,stage+1)]
stats=dict(phases=0,right_banks=0,left_banks=0,tiny_edges=0,decreasing_tiny_edges=0,full_psd=0,selected_actual_tables=0,perturbed_mean_penalty_banks=0)
samples=[]
for n,m in [(1,2),(1,3),(2,2),(2,4),(3,2),(4,3),(6,2)]:
 stats['phases']+=1
 a0=F(m,n*m+1);b0=F(1,n*m+1);E0=a0*(n*a0*a0+b0*b0)
 x=F(1,10000*(n*m+1)**3)
 for side in ['right','left']:
  for l in [64,128,256]:
   if side=='right':
    P=m*l+1;T=(n*m+1)*l+n;sgn=1
   else:
    P=m*l+m-1;T=(n*m+1)*l+n*(m-1)+1;sgn=-1
   a=F(P,T);b=1-n*a
   eq(a-a0,F(sgn,(n*m+1)*T))
   if side=='right':c=a-m*b;eq(c,F(1,T));eq(b,F(l,T));tiny=3
   else:c=a-(m-1)*b;d=b-c;eq(d,F(1,T));eq(c,F(l,T));eq(b,F(l+1,T));tiny=4
   ed=tree(P,T);eq(len(ed),P+T-1);energy=[F(0)]*T;adj=[[] for _ in range(P+T)]
   for i,(r,col,s,st) in enumerate(ed):
    energy[col]+=s*s;adj[r].append((P+col,i));adj[P+col].append((r,i))
   E=sum(energy)/T
   # Central root identified by its incident tiny edges.
   if side=='right':
    root=next(r for r in range(P) if sum(ed[i][3]==tiny for v,i in adj[r])==l)
    leaf=next(v-P for v,i in adj[root] if ed[i][3]==1)
    core=next(v-P for v,i in adj[root] if ed[i][3]==tiny)
    eq(energy[leaf],a*a);eq(energy[core],m*b*b+c*c)
   else:
    root=next(P+col for col in range(T) if sum(ed[i][3]==tiny for v,i in adj[P+col])==l)
    childrow=next(v for v,i in adj[root] if ed[i][3]==tiny)
    leaf=next(v-P for v,i in adj[childrow] if ed[i][3]==1)
    core=root-P
    eq(energy[leaf],a*a);eq(energy[core],(m-1)*b*b+c*d)
   pots=[None]*(P+T);pots[root]=F(0);Q=deque([root])
   while Q:
    u=Q.popleft()
    for v,i in adj[u]:
     if pots[v] is None:pots[v]=2*ed[i][2]-pots[u];Q.append(v)
     else:eq(pots[v]+pots[u],2*ed[i][2])
   ell=pots[P:];avg=sum(ell)/T
   w=(E-energy[core])/(energy[leaf]-energy[core]);gt(w,0);gt(1,w)
   eq(w*energy[leaf]+(1-w)*energy[core],E)
   potdiff=w*ell[leaf]+(1-w)*ell[core]-avg
   if side=='right':eq(potdiff,2*n*m*b*(b-c))
   gt(sgn*potdiff,0)
   # Construct actual selected-column flows and energies for two choices,
   # small edges checked individually against uniform decreasing bound.
   data=[]
   for sel in [leaf,core]:
    dem=[F(0)]*P+[F(sgn) if col==sel else F(-sgn,T-1) for col in range(T)]
    deg=[len(l0) for l0 in adj];Q=deque(i for i,e in enumerate(deg) if e==1)
    used=set();z=[None]*len(ed)
    for _ in ed:
     while Q and deg[Q[0]]!=1:Q.popleft()
     u=Q.popleft();v,i=next((v,i) for v,i in adj[u] if i not in used)
     z[i]=dem[u];dem[v]-=z[i];dem[u]=F(0);used.add(i);deg[u]-=1;deg[v]-=1
     if deg[v]==1:Q.append(v)
    for h in dem:eq(h,0)
    for h in z:ge(1,abs(h))
    for (r,col,s,st),h in zip(ed,z):
     if st==tiny:
      eq(s,F(1,T));stats['tiny_edges']+=1
      if h<0:ge(F(1+n*m,T-1),-h);stats['decreasing_tiny_edges']+=1
    B1=2*sum(s*h for (r,col,s,st),h in zip(ed,z))/T
    eq(B1,sgn*(ell[sel]-avg)/(T-1))
    B2=sum(h*h for h in z)/T
    Bpol=E+B1*x+B2*x*x
    rr=[F(0)]*P;cc=[F(0)]*T;ee=[F(0)]*T;selected=[F(0)]*P
    for (r,col,s,st),h in zip(ed,z):
     v=s+x*h;gt(v,0);rr[r]+=v;cc[col]+=v;ee[col]+=v*v
     if col==sel:selected[r]+=v
    for u in rr:eq(u,1)
    for col,u in enumerate(cc):eq(u,a+sgn*x if col==sel else a-F(sgn,T-1)*x)
    eq(Bpol,sum(ee)/T)
    data.append(dict(B=Bpol,S=ee[sel],B1=B1,B2=B2,AA=sum(t*t for t in selected)/T,AB=sum(t*(1-t) for t in selected)/T,BB=sum((1-t)**2 for t in selected)/T))
    stats['selected_actual_tables']+=1
   f1=data[0]['S']-data[0]['B'];f2=data[1]['S']-data[1]['B']
   neww=-f2/(f1-f2);gt(neww,0);gt(1,neww)
   eq(neww*f1+(1-neww)*f2,F(0))
   e=neww*data[0]['B']+(1-neww)*data[1]['B']
   eq(e,neww*data[0]['S']+(1-neww)*data[1]['S'])
   gt(e,E);gt(a,e)
   # Actual full Gram for singleton mixtures, including negative selected margin.
   AA=neww*data[0]['AA']+(1-neww)*data[1]['AA']
   AB=neww*data[0]['AB']+(1-neww)*data[1]['AB']
   BB=neww*data[0]['BB']+(1-neww)*data[1]['BB']
   eq(AA,e/T)
   for q in [0,1,100]:
    mu=q+a;ef=q+e;pi=F(1,T);mA=mu+sgn*x;mB=mu-F(sgn,T-1)*x
    pA=pi*mA;pB=(1-pi)*mB
    Faa=pA*pA/mu+ef*pi*(1-pi)-(AA+q*pi)
    Fbb=pB*pB/mu+ef*pi*(1-pi)-(BB+q*(1-pi))
    Fab=pA*pB/mu-ef*pi*(1-pi)-AB
    eq(Faa,Fbb);eq(Faa,-Fab);eq(Faa,pi*pi*(mA*mA/mu-ef));gt(Faa,0)
    stats['full_psd']+=1
   stats[side+'_banks']+=1
   if l==128:
    samples.append(dict(n=n,m=m,side=side,T=T,x=str(x),scaled_gap=str(T*(e-E)),scaled_derivative=str(T*sgn*potdiff/(T-1))))
# Independent exact perturbed-mean reciprocal penalty controls near
# n>=3 phases; no actual candidate PSD bank is fabricated.
for n,m in [(3,2),(3,4),(4,2),(5,7),(10,2)]:
 b=F(1,n*m+1);a=m*b;K=n*a*a+b*b;E0=a*K;Rs=F(2,n+2);Rh=F(2,n+1)
 gg=Rs/a+(Rs-a)**2/(a*(Rh-Rs));gh=Rh/a
 lo=F(1,n+1);hi=a
 for _ in range(20):
  mid=(lo+hi)/2
  if mid*mid>=E0:hi=mid
  else:lo=mid
 rmin=hi
 for sg in [-1,1]:
  for eps in [F(1,100000),F(1,1000000)]:
   delta=sg*eps;ap=a+delta
   for rH in [(Rs+Rh)/2,Rh,F(2),F(10000)]:
    p=(rH-ap)/(rH-rmin);rr=[rmin,rH];pi=[p,1-p]
    gt(p,0);gt(1,p);eq(sum(z*r for z,r in zip(pi,rr)),ap)
    RR=[r if r<=Rs else Rs if r<Rh else Rh for r in rr]
    ag=sum(z*(r-Rs)/Rs for z,r in zip(pi,rr) if Rs<r<Rh)
    ah=sum(z*(r-Rh)/Rh for z,r in zip(pi,rr) if r>=Rh);A=ag+ah
    H=a*sum(z/R for z,R in zip(pi,RR))-1;HH=H+delta/a
    ge(HH,gg*ag+gh*ah);gt(b/2,A)
    ge(E0*((1+HH)**2-1),2*a*b*A+2*a*a*ag+a*A*A)
    for q in [0,1,1000]:
     v=a*A-delta
     eq(-q*H*H+(q*H+v)**2/(q+ap),v*v/ap-q*ap/(q+ap)*(H-v/ap)**2)
    stats['perturbed_mean_penalty_banks']+=1
print(json.dumps(dict(stats,samples=samples,checks=checks),separators=(',',':')))
