from fractions import Fraction as F
from itertools import product
from math import ceil
def sgn(x):return (x>0)-(x<0)
def ceilr(x):return -((-x).numerator//(-x).denominator)
def runs(W):return int(bool(W[0]))+sum(a==0 and b==1 for a,b in zip(W,W[1:]))
def rising(W,H,l,r,delta):
 N=len(W);t0=l+(r-l)/4;ts=[t0+i*delta for i in range(N)]
 P=[(l,F(H)),((l+ts[0])/2,F(H)+F(3,4))]
 P += [(t,F(H+3 if bit else H+1)+F(i,8*N)) for i,(t,bit) in enumerate(zip(ts,W))]
 if not W[-1]:P.append(((ts[-1]+r)/2,F(H)+F(3,2)))
 P.append((r,F(H+4)));return P,ts
def patch(W,H,l,r,delta,typ):
 N=len(W);t0=l+(r-l)/4;ts=[t0+i*delta for i in range(N)]
 if typ=='up':return rising(W,H,l,r,delta)
 if typ=='down':
  P,ss=rising(tuple(reversed(W)),H,l,r,delta)
  # Reflection moves the sample block toward the later part of this patch. Return the true coordinates.
  return [(l+r-x,y) for x,y in reversed(P)],[l+r-x for x in reversed(ss)]
 high=F(H+4) if typ=='low_special' else F(H)
 return [(l,high)]+[(t,F(H+3 if bit else H+1)) for t,bit in zip(ts,W)]+[(r,high)],ts
def cdf(u):assert -1<=u<=1;return F(15,16)*(u-F(2,3)*u**3+u**5/5+F(8,15))
def actual(m):
 N=2*m+1;J=1<<N;words=list(product([0,1],repeat=N));low=tuple(1-i%2 for i in range(N));high=tuple(i%2 for i in range(N))
 U=[];D=[]
 for W in words:
  if W in (low,high):continue
  r=runs(W)
  assert r<=m
  if r<=m-1 or W[-1]:U.append(W)
  else:assert W[0] and not W[-1] and r==m;D.append(W)
 # actual order along the circle, rising then descending.
 order=[(low,'low_special',1)]
 for i,W in enumerate(U):order.append((W,'up',1+5*(i+1)))
 order.append((high,'high_special',1+5*(J-1)))
 for i,W in enumerate(reversed(D)):order.append((W,'down',1+5*(len(U)+len(D)-i)))
 assert len(order)==J and len({H for _,_,H in order})==J
 delta=F(1,20*J*N);nodes=[];query=[];mx=0;mi=0;critwindows=[]
 for j,(W,typ,H) in enumerate(order):
  l=F(j,J);r=l+F(1,2*J)
  P,T=patch(W,H,l,r,delta,typ)
  assert all(x<y for (x,_),(y,_) in zip(P,P[1:])) and all(T[i+1]-T[i]==delta for i in range(N-1))
  assert not nodes or nodes[-1][0]<P[0][0]
  ns=len(nodes);nodes.extend(P);ids={x:ns+i for i,(x,y) in enumerate(P)}
  # query turn phi=T[-1], stock theta_i=i delta; their real relative direction is rational turn.
  phi=T[-1]
  for i in range(N):
   t=phi-i*delta;assert t==T[N-1-i];query.append((ids[t],H+2,bool(W[N-1-i])))
  slopes=[(v-u)/(y-x) for (x,u),(y,v) in zip(P,P[1:])]
  S=list(map(sgn,slopes));assert all(S);nmax=sum(a>0>b for a,b in zip(S,S[1:]));nmin=sum(a<0<b for a,b in zip(S,S[1:]))
  if typ=='low_special':assert nmin==m and nmax==m-1
  elif typ=='high_special':assert nmax==m and nmin==m-1
  else:assert nmax==nmin<=m-1
  mx+=nmax;mi+=nmin
  # Each true sign-flip corner remains in this exact height window.
  for i,(a,b) in enumerate(zip(S,S[1:])):
   if a!=b:
    x,h=P[i+1];assert H<h<H+4;critwindows.append((ns+i+1,H))
 # Circular last connector back to the very first entry value.
 n0=len(nodes);P=nodes+[(F(1),nodes[0][1])]
 sep=min(y-x for (x,_),(y,_) in zip(P,P[1:]));slopes=[(v-u)/(y-x) for (x,u),(y,v) in zip(P,P[1:])]
 assert all(slopes)
 assert sum(a*b<0 for a,b in zip(slopes,slopes[1:]+slopes[:1]))==mx+mi==len(critwindows)
 L=max(map(abs,slopes));rr=min(sep/5,1/(64*L));assert 4*rr<sep and L*rr<=F(1,64)
 # Exact actual value of the smoothed profile at a genuine angular PL vertex, kernel moment 5r/32.
 vals=[v+(slopes[i]-slopes[i-1])*5*rr/32 for i,(x,v) in enumerate(nodes)]
 for i,(x,v) in enumerate(nodes):assert abs(vals[i]-v)<=L*rr
 for i,lev,want in query:assert (vals[i]-F(1,8)>lev if want else vals[i]+F(1,8)<lev)
 # Exact check all true PL superlevel critical values and all intervening real height cells.
 V=[y for _,y in nodes];levels=sorted(set(V));Q=levels+[(a+b)/2 for a,b in zip(levels,levels[1:])]
 # Incremental exact circular vertex activation; grouped ties retain weak and strict counts separately.
 maxc=0;groups={}
 for i,v in enumerate(V):groups.setdefault(v,[]).append(i)
 live=[False]*len(V);count=0;boundary=0;record={}
 for r,ids in sorted(groups.items(),reverse=True):
  before=1 if count==len(V) else boundary
  for i in ids:
   boundary+=int(not live[(i-1)%len(V)])-int(live[(i+1)%len(V)])
   live[i]=True;count+=1
  after=1 if count==len(V) else boundary
  assert 0<=before<=m and 0<=after<=m;record[r]=(before,after);maxc=max(maxc,before,after)
 assert count==len(V) and boundary==0 and maxc==m
 # Separate direct brute-force cross-check across all smaller banks, and a sampled large-bank subset.
 QQ=Q if m<=2 else Q[::max(1,len(Q)//60)]
 for r in QQ:
  for closed in (True,False):
   B=[x>=r if closed else x>r for x in V]
   c=1 if all(B) else sum(not a and b for a,b in zip(B,B[1:]+B[:1]))
   if r in record:assert c==record[r][int(closed)]
   else:
    low=max(v for v in levels if v<r)
    assert c==record[low][0]
   assert c<=m
 # Actual derivative CDF interpolation gives one simple zero per sign flip, bracketed with rational endpoints.
 g1=min(map(abs,slopes));g2=None;brackets=0
 for i,H in critwindows:
  left,right=slopes[i-1],slopes[i];assert left*right<0
  def dv(u):return left+(right-left)*cdf(u)
  # choose interior ± endpoints retaining derivative signs
  e=F(1,2)
  while sgn(dv(-1+e))!=sgn(left):e/=2
  u=-1+e;e=F(1,2)
  while sgn(dv(1-e))!=sgn(right):e/=2
  v=1-e;assert -1<u<v<1 and dv(u)*dv(v)<0
  g1=min(g1,abs(dv(u)),abs(dv(v)));K=abs(right-left)*F(15,16)/rr*min((1-u*u)**2,(1-v*v)**2);assert K>0
  g2=K if g2 is None else min(g2,K)
  # Critical location within r of node, height differs from its PL node by at most 2Lr.
  assert H-F(1,8)<nodes[i][1]-2*L*rr and nodes[i][1]+2*L*rr<H+4+F(1,8)
  brackets+=1
 # Explicit Fejer degree ensuring the smoothed radial profile's C² difference is below critical margins.
 tau=min(F(1,16),g1/4,g2/4);assert tau>0
 M=max(max(map(abs,V)),L,2*L/rr,F(1));K=max(L,2*L/rr,8*L/(rr*rr),F(1))
 a=min(F(1,4),tau/(4*K));n=ceilr(2*M/(tau*a*a))+1
 assert K*a+M/(2*n*a*a)<tau/2
 lam=1/(100*(M+1));assert lam*(M+tau)<F(1,50)
 # Physical rotation stock actual rational turns; each of J queries gives reversed word, all distinct.
 bank=[]
 for j in range(J):
  B=[want for i,lev,want in query[j*N:(j+1)*N]];bank.append(tuple(B))
 assert len(set(bank))==J
 print('m',m,'dual VC',N,'all actual coded queries',J,'rational angle memberships',len(query),'PL height/strict controls',2*len(Q),'actual critical brackets',brackets,'Fejer degree bits',n.bit_length(),'max circular components',maxc,'PASS',flush=True)
 return len(query),2*len(Q),brackets
a=b=c=0
for m in (1,2,3,4):
 x,y,z=actual(m);a+=x;b+=y;c+=z
print('DUAL VC exact physical controls',a,'height levels closed/open',b,'actual smoothed Morse criticals',c,'PASS')
