from fractions import Fraction as F
from math import gcd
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
def cf(P,T):
 out=[]
 while P:
  out.append(T//P);T,P=P,T%P
 return out
def euclid(P,T):
 if P==1:return [(0,c,F(1,T)) for c in range(T)]
 a=F(P,T);n=T//P;R=T-n*P;assert R>0
 leaf=[(i,n*i+j,a) for i in range(P) for j in range(n)]
 core=[(c,n*P+r,a*s) for r,c,s in euclid(R,P)]
 return leaf+core
def one(P,T):
 a=F(P,T);depth=len(cf(P,T));assert depth>=3
 edges=euclid(P,T);eq(len(edges),P+T-1)
 massr=[F(0)]*P;massc=[F(0)]*T;energy=[F(0)]*T;adj=[[] for _ in range(P+T)]
 for j,(r,c,s) in enumerate(edges):
  gt(s,0);massr[r]+=s;massc[c]+=s;energy[c]+=s*s
  adj[r].append((P+c,j));adj[P+c].append((r,j))
 for r in massr:eq(r,1)
 for c in massc:eq(c,a)
 E0=sum(energy)/T;gt(a,E0)
 # independently evaluate Euclidean scalar recursion
 def E(P,T):
  if P==1:return F(1,T*T)
  aa=F(P,T);n=T//P;R=T-n*P
  return aa**3*(n+E(R,P))
 eq(E0,E(P,T))
 pots=[None]*(P+T);pots[0]=F(0);queue=deque([0])
 while queue:
  u=queue.popleft()
  for v,j in adj[u]:
   if pots[v] is None:pots[v]=2*edges[j][2]-pots[u];queue.append(v)
   else:eq(pots[v]+pots[u],2*edges[j][2])
 for z in pots:assert z is not None;checks_inc=0
 ell=pots[P:];aves=sum(ell)/T
 leaves=[j for j,e in enumerate(energy) if e==a*a];core=[j for j,e in enumerate(energy) if e<a*a]
 gt(len(core),0);gt(len(leaves),1)
 hi=max(leaves,key=lambda c:ell[c]);lo=min(leaves,key=lambda c:ell[c]);gt(ell[hi],ell[lo]);eq(energy[hi],energy[lo])
 I=leaves[0];J=core[0];gt(energy[I],energy[J])
 # tree leaf elimination derivatives for each selected column
 flows=[];B=[];S=[]
 for C in range(T):
  demand=[F(0)]*P+[F(1) if j==C else -F(1,T-1) for j in range(T)]
  deg=[len(l) for l in adj];queue=deque(i for i,d in enumerate(deg) if d==1)
  D=[None]*len(edges);used=[False]*len(edges)
  for _ in range(len(edges)):
   while queue and deg[queue[0]]!=1:queue.popleft()
   assert queue
   u=queue.popleft()
   v,j=next((v,j) for v,j in adj[u] if not used[j])
   D[j]=demand[u];demand[v]-=D[j];demand[u]=F(0)
   used[j]=True;deg[u]-=1;deg[v]-=1
   if deg[v]==1:queue.append(v)
  for r in demand:eq(r,0)
  # actual derivative of total/selected energy
  dr=[F(0)]*P;dc=[F(0)]*T
  for (r,c,s),z in zip(edges,D):dr[r]+=z;dc[c]+=z
  for z in dr:eq(z,0)
  for c,z in enumerate(dc):eq(z,F(1) if c==C else -F(1,T-1))
  B1=2*sum(s*z for (r,c,s),z in zip(edges,D))/T
  eq(B1,(ell[C]-aves)/(T-1))
  B2=sum(z*z for z in D)/T
  S1=2*sum(s*z for (r,c,s),z in zip(edges,D) if c==C)
  S2=sum(z*z for (r,c,s),z in zip(edges,D) if c==C)
  flows.append(D);B.append((E0,B1,B2));S.append((energy[C],S1,S2))
 w=[F(1,T)]*T;bias=F(1,4*T);w[hi]+=bias;w[lo]-=bias
 eq(sum(w),1);eq(sum(z*e for z,e in zip(w,energy)),E0)
 derivative=sum(z*b0[1] for z,b0 in zip(w,B));eq(derivative,bias*(ell[hi]-ell[lo])/(T-1));gt(derivative,0)
 # rational x, all actual edge entries positive, exact fair probability adjustment
 x=F(1,200*T**5);halves=0
 val=lambda coeff,x:sum(c*x**j for j,c in enumerate(coeff))
 while True:
  bs=[val(z,x) for z in B];ss=[val(z,x) for z in S];f=[s-b for s,b in zip(ss,bs)]
  if f[I]==f[J]:x/=2;halves+=1;continue
  theta=-sum(z*t for z,t in zip(w,f))/(f[I]-f[J]);ww=w[:];ww[I]+=theta;ww[J]-=theta
  e=sum(z*b for z,b in zip(ww,bs))
  if min(ww)>0 and e>E0 and all(s+x*z>0 for D in flows for (r,c,s),z in zip(edges,D)):break
  x/=2;halves+=1;assert halves<100
 eq(sum(ww),1);eq(sum(z*t for z,t in zip(ww,f)),0);eq(sum(z*s for z,s in zip(ww,ss)),e);gt(e,E0);ge(a,e);ge(e-E0,F(1,800*T**8));eq(halves,0)
 # Build every actual candidate as sparse physical table with exact masses.
 # Aggregate type row Gram directly from every actual row and selected label.
 BAA=0;BAB=0;BBB=0
 for C,D in enumerate(flows):
  rr=[F(0)]*P;cc=[F(0)]*T;ee=[F(0)]*T;selected=[F(0)]*P
  for (r,c,s),z in zip(edges,D):
   f=s+x*z;gt(f,0);rr[r]+=f;cc[c]+=f;ee[c]+=f*f
   if c==C:selected[r]+=f
  for r in rr:eq(r,1)
  for c,z in enumerate(cc):eq(z,a+x if c==C else a-x/(T-1))
  eq(ee[C],ss[C]);eq(sum(ee)/T,bs[C])
  BAA+=ww[C]*sum(z*z for z in selected)/T
  BAB+=ww[C]*sum(z*(1-z) for z in selected)/T
  BBB+=ww[C]*sum((1-z)**2 for z in selected)/T
  # Fair energy high type separately
  eq(sum(ee[c] for c in range(T) if c!=C),T*bs[C]-ss[C])
 eq(BAA,e/T);eq(BAA+BAB,(a+x)/T)
 eq(BBB+BAB,(a-x/(T-1))*(T-1)/T)
 eq(BAA+2*BAB+BBB,a)
 for q in [0,1,2,100]:
  mu=q+a;ef=q+e;pi=F(1,T);mA=mu+x;mB=mu-x/(T-1)
  pA=pi*mA;pB=(1-pi)*mB
  GAA=BAA+q*pi;GBB=BBB+q*(1-pi);GAB=BAB
  FAA=pA*pA/mu+ef*pi*(1-pi)-GAA
  FBB=pB*pB/mu+ef*pi*(1-pi)-GBB
  FAB=pA*pB/mu-ef*pi*(1-pi)-GAB
  eq(FAA,FBB);eq(FAA,-FAB)
  eq(FAA,pi*pi*(mA*mA/mu-ef));gt(FAA,0)
 return {'a':str(a),'depth':depth,'x':str(x),'gap':str(e-E0),'derivative':str(derivative),'halves':halves}
out=[];depthmax=0
for T in range(2,28):
 for P in range(1,T):
  if gcd(P,T)!=1 or len(cf(P,T))<3:continue
  out.append(one(P,T))
for P,T in [(17,41),(29,67)]:
 if gcd(P,T)==1 and len(cf(P,T))>=3:out.append(one(P,T))
counts={}
for z in out:counts[z['depth']]=counts.get(z['depth'],0)+1
examples=[z for z in out if z['a'] in ['3/5','4/7','5/8','3/8','5/13','7/19','58/149']]
print(json.dumps(dict(ratios=len(out),depth_counts=counts,examples=examples,max_halvings=max(z['halves'] for z in out),checks=checks),separators=(',',':')))
