from fractions import Fraction as F
from collections import deque
import json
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
def tree(P,T,stage=1):
 if P==1:return [(0,c,F(1,T),stage) for c in range(T)]
 a=F(P,T);n=T//P;R=T-n*P
 return [(i,n*i+j,a,stage) for i in range(P) for j in range(n)]+[(c,n*P+r,a*s,st) for r,c,s,st in tree(R,P,stage+1)]
stats=dict(banks=0,tiny_edges=0,psd=0,upper_slope_margin_banks=0)
samples=[]
for n in [1,2,3,4,8,12]:
 kappa=F(1,1000*n*n)
 for m in [16,32,64,128,256]:
  P=2*m+1;T=2*(n*m+1)+n;a=F(P,T);b=F(2,T);c=F(1,T)
  eq(1-n*a,b);eq(a-m*b,c)
  ed=tree(P,T);eq(len(ed),P+T-1);energy=[F(0)]*T;adj=[[] for _ in range(P+T)]
  for i,(r,col,s,st) in enumerate(ed):
   energy[col]+=s*s;adj[r].append((P+col,i));adj[P+col].append((r,i))
  E=sum(energy)/T;root=next(r for r in range(P) if sum(ed[i][3]==3 for v,i in adj[r])==2)
  leaf=next(v-P for v,i in adj[root] if ed[i][3]==1);core=next(v-P for v,i in adj[root] if ed[i][3]==3)
  eq(energy[leaf],a*a);eq(energy[core],m*b*b+c*c)
  p=1-b;eq(p*energy[leaf]+b*energy[core],E)
  pots=[None]*(P+T);pots[root]=F(0);Q=deque([root])
  while Q:
   u=Q.popleft()
   for v,i in adj[u]:
    if pots[v] is None:pots[v]=2*ed[i][2]-pots[u];Q.append(v)
    else:eq(pots[u]+pots[v],2*ed[i][2])
  ell=pots[P:];avg=sum(ell)/T;pdiff=p*ell[leaf]+b*ell[core]-avg;eq(pdiff,n*m*b*b)
  x=kappa*b;data=[]
  for sel in [leaf,core]:
   dem=[F(0)]*P+[F(1) if col==sel else -F(1,T-1) for col in range(T)]
   deg=[len(v) for v in adj];Q=deque(i for i,d in enumerate(deg) if d==1)
   used=set();z=[None]*len(ed)
   for _ in ed:
    while Q and deg[Q[0]]!=1:Q.popleft()
    u=Q.popleft();v,i=next((v,i) for v,i in adj[u] if i not in used)
    z[i]=dem[u];dem[v]-=z[i];dem[u]=F(0);used.add(i);deg[u]-=1;deg[v]-=1
    if deg[v]==1:Q.append(v)
   for h in dem:eq(h,0)
   rr=[F(0)]*P;cc=[F(0)]*T;ee=[F(0)]*T;selvec=[F(0)]*P
   for (r,col,s,st),h in zip(ed,z):
    ge(1,abs(h));w=s+x*h;gt(w,0)
    if st==3:ge(w,c/2);stats['tiny_edges']+=1
    rr[r]+=w;cc[col]+=w;ee[col]+=w*w
    if col==sel:selvec[r]+=w
   for v in rr:eq(v,1)
   for col,v in enumerate(cc):eq(v,a+x if col==sel else a-x/(T-1))
   B1=2*sum(s*h for (r,col,s,st),h in zip(ed,z))/T
   eq(B1,(ell[sel]-avg)/(T-1))
   B2=sum(h*h for h in z)/T;ge(2,B2)
   eq(sum(ee)/T,E+B1*x+B2*x*x)
   data.append(dict(S=ee[sel],B=sum(ee)/T,AA=sum(t*t for t in selvec)/T,AB=sum(t*(1-t) for t in selvec)/T,BB=sum((1-t)**2 for t in selvec)/T))
  f=[d['S']-d['B'] for d in data];w=-f[1]/(f[0]-f[1])
  gt(w,0);gt(1,w);ge(b/2,abs(w-p));e=w*data[0]['B']+(1-w)*data[1]['B'];eq(e,w*data[0]['S']+(1-w)*data[1]['S']);gt(e,E)
  AA=w*data[0]['AA']+(1-w)*data[1]['AA'];AB=w*data[0]['AB']+(1-w)*data[1]['AB'];BB=w*data[0]['BB']+(1-w)*data[1]['BB']
  eq(AA,e/T)
  for q in [0,1,100]:
   mu=q+a;ef=q+e;pi=F(1,T);pA=pi*(mu+x);pB=(1-pi)*(mu-x/(T-1))
   Faa=pA*pA/mu+ef*pi*(1-pi)-(AA+q*pi)
   Fbb=pB*pB/mu+ef*pi*(1-pi)-(BB+q*(1-pi))
   Fab=pA*pB/mu-ef*pi*(1-pi)-AB
   eq(Faa,Fbb);eq(Faa,-Fab);gt(Faa,0);stats['psd']+=1
  stats['banks']+=1
  if m==256:samples.append(dict(n=n,m=m,T=T,step=str(x),scaled_cubic_gap=str((e-E)/b**3)))
# Independent deterministic checks for refined upper slope near n>=3,
# using margin distributions with mean A+δ and admissible lower cap.
for n in [3,4,8,20]:
 for m in [16,64,256]:
  b=F(1,n*m+1);A=m*b;K=n*A*A+b*b;E0=A*K;Rs=F(2,n+2);Rh=F(2,n+1)
  gg=Rs/A+(Rs-A)**2/(A*(Rh-Rs));gh=Rh/A
  lo=F(1,n+1);hi=A
  for _ in range(20):
   mid=(lo+hi)/2
   if mid*mid>=E0:hi=mid
   else:lo=mid
  rmin=hi
  for dfrac in [F(1,5),F(1,2),F(1)]:
   delta=dfrac*(F(m+1,n*(m+1)+1)-A);a=A+delta
   for rH in [(Rs+Rh)/2,Rh,F(2),F(1000)]:
    pi=[(rH-a)/(rH-rmin),(a-rmin)/(rH-rmin)];rr=[rmin,rH];eq(sum(z*r for z,r in zip(pi,rr)),a)
    R=[r if r<=Rs else Rs if r<Rh else Rh for r in rr]
    ag=sum(z*(r-Rs)/Rs for z,r in zip(pi,rr) if Rs<r<Rh)
    ah=sum(z*(r-Rh)/Rh for z,r in zip(pi,rr) if r>=Rh);al=ag+ah
    H=A*sum(z/Ri for z,Ri in zip(pi,R))-1;Hp=H+delta/A
    gt(b/2,al);ge(Hp,gg*ag+gh*ah)
    ge(E0*((1+Hp)**2-1),2*A*b*al+2*A*A*ag+A*al*al)
    v=A*al-delta
    up=(E0+(K-2*b)*delta+2*A*b*al+2*A*A*ag+v*v/a)/(1+H)**2
    # A deliberately generous diagnostic slope constant; proof gives
    # some n-dependent C, not this sampled numerical constant.
    ge(E0+(F(3,n)+100*n*b)*delta,up)
    stats['upper_slope_margin_banks']+=1
print(json.dumps(dict(stats,samples=samples,checks=checks),separators=(',',':')))
