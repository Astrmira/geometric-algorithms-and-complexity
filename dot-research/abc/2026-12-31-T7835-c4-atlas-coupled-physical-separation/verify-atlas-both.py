"""Stdlib-only checker: reconstruct every dyadic metric split, rational outward chord bound and exact normalized-gap cycle contradiction."""
import math,itertools,sys,json
from fractions import Fraction as F
from fractions import Fraction as F
from functools import lru_cache
def at_lohi(x):
 s=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(22));return s,s+x**45/45
a,b=at_lohi(F(1,5));c,d=at_lohi(F(1,239));ten=10**18
pl=F(3141592653589793238,ten);ph=pl+F(1,ten)
assert pl<16*a-4*d<16*b-4*c<ph
def floorF(x):return x.numerator//x.denominator
def roundbounds(x,r):
 scale=10**24
 return F(floorF((x-r)*scale),scale),F(-floorF(-(x+r)*scale),scale)
@lru_cache(None)
def cb(t):
 assert 0<t<1
 if t==F(1,2):return F(0),F(0)
 if t>F(1,2):
  l,h=cb(1-t);return -h,-l
 x=(pl+ph)*t/2;dr=(ph-pl)*t/2
 # Taylor's inequality on the exact rational midpoint, and the Lipschitz
 # error dr for replacing the unknown true angle by that midpoint.
 sin0=sum((-1)**j*x**(2*j+1)/math.factorial(2*j+1) for j in range(15))
 cos0=sum((-1)**j*x**(2*j)/math.factorial(2*j) for j in range(15))
 sl,sh=roundbounds(sin0,dr+x**30/math.factorial(30))
 cl,ch=roundbounds(cos0,dr+x**29/math.factorial(29))
 assert sl>0
 values=[v/h for v in (cl,ch) for h in (sl,sh)]
 return min(values),max(values)


def f(x):return F(x)
def times(A,B):return (min(x*y for x in A for y in B),max(x*y for x in A for y in B))
def bounds(r1,r2,t1,t2,rev,global_hi):
 def co(u):return (1-u*u)/(1+u*u)
 def sn(u):return 2*u/(1+u*u)
 near=0 if t1<=0<=t2 else min(abs(t1),abs(t2));far=max(abs(t1),abs(t2))
 C=(co(far),co(F(near)));S=(sn(t1),sn(t2))
 if rev:C=(-C[1],-C[0])
 M=(r1+1/r1,r2+1/r2);N=(r1-1/r1,r2-1/r2)
 X=times(N,C);Y=times(N,S)
 aa=(max(1/global_hi,(M[0]+X[0])/2),min(global_hi,(M[1]+X[1])/2))
 cc=(max(1/global_hi,(M[0]-X[1])/2),min(global_hi,(M[1]-X[0])/2))
 return aa,cc,(Y[0]/2,Y[1]/2)
def leaf(data,mb,cert):
 n,J,caps=data['n'],data['gaps'],data['caps'];a,c,b=mb
 assert all(x>0 for x in (a[0],c[0]))
 T={j:F(0) for j in J}
 for circ,w in cert:
  weight=F(w);assert weight>0 and 2<=len(circ)<=n
  V=[]
  for idx in circ:
   assert type(idx)==int and 0<=idx<len(caps)
   i,j,fr,upper,value=caps[idx];assert 0<=i<j<n and i!=j and fr in (0,1,2) and upper in (0,1)
   # Direction of site-potential arc is low -> high for upper, reversed for lower.
   u,v=(i,j) if upper else (j,i);V.append((u,v));y=F(value)
   if fr==0:co=(y,y)
   elif fr==1:co=times((y-b[1],y-b[0]),(1/c[1],1/c[0]))
   else:co=times((y+b[0],y+b[1]),(1/a[1],1/a[0]))
   cost=(co[1] if upper else -co[0])*weight
   for h in J:
    if i<=h<j:T[h]+=cost
  assert len({u for u,v in V})==len(V) and all(x[1]==y[0] for x,y in zip(V,V[1:]+V[:1]))
 return max(T.values())<0

def arbitrary_replay(d,l,u,cert):
 l,u=F(l),F(u)
 def rec(box,chart,node,depth):
  x,y,t,T=box
  if set(node)=={'witness'}:
   assert leaf(d,bounds(x,y,t,T,chart,u),node['witness'])
   return 1,depth,{k for C,W in node['witness'] for k in C}
  ax=node['axis'];assert type(ax)==int and ax in (0,1) and len(node['children'])==2
  if ax:m=(t+T)/2;X=(x,y,t,m);Y=(x,y,m,T)
  else:m=(x+y)/2;X=(x,m,t,T);Y=(m,y,t,T)
  s=rec(X,chart,node['children'][0],depth+1);z=rec(Y,chart,node['children'][1],depth+1)
  return s[0]+z[0],max(s[1],z[1]),s[2]|z[2]
 assert type(cert)==list and len(cert)==2
 a,b=[rec((l,u,F(-1),F(1)),j,t,0) for j,t in enumerate(cert)]
 return a[0]+b[0],max(a[1],b[1]),sorted(a[2]|b[2])

def check(d):
 n=d['data']['n'];E=list(itertools.combinations(range(n),2));cls=d['class'];vert={2:18,3:22}[cls];tie=E[vert]
 assert tie[0]+1==tie[1] and d['data']['gaps']==[i for i in range(n-1) if i!=tie[0]] and n==8
 A=d['angular_caps'];C=d['data']['caps'];assert len(A)==len(C) and len({(f,e,k) for f,e,k,t in A})==len(A)
 for (f,e,k,t),(i,j,ff,kk,v) in zip(A,C):
  assert E[e]==(i,j) and e!=vert and k==kk and f==ff
  l,h=cb(F(t));assert F(v)==(-l if k else -h)
 l,u=F(32403,10000),F(33167,10000);assert l*l<F(21,2)<11<u*u
 N,H,I=arbitrary_replay(d['data'],l,u,d['tree'])
 return cls,d['path'],d['halfwidth'],N,H,len(I)

def positive(d):
 n=8;E=list(itertools.combinations(range(n),2));J=d['data']['gaps'];H=list(map(F,d['positive_controls']['common']['H']));Y=[list(map(F,z)) for z in d['positive_controls']['common']['Y']]
 assert len(H)==len(J) and H and min(H)>0 and sum(H)==1 and len(Y)==3 and all(len(z)==n for z in Y)
 X=[sum(v for j,v in zip(J,H) if j<i) for i in range(n)];et=d['vertical'];i,j=E[et]
 assert X[i]==X[j] and all((z[j]-z[i])*(1 if d['bound']==1 else -1)>0 for z in Y)
 mt=d['positive_controls']['metric'];r,t=F(mt['r']),F(mt['t']);assert F(21,2)<r*r<11 and -1<=t<=1 and type(mt['reverse'])==bool
 a=(r*r+t*t)/(r*(1+t*t));c=(1+r*r*t*t)/(r*(1+t*t));b=(r*r-1)*t/(r*(1+t*t))
 if mt['reverse']:a,c=c,a
 assert a>0 and c>0 and a*c-b*b==1 and a+c==r+1/r
 dat=d['center_grid'];W=d['halfwidth'];den=d['scale'];want=[];inter={};uses=0
 assert len(dat)==3 and all(len(rr)==28 for rr in dat) and den==10**8
 for f,C in enumerate(dat):
  for e,(i,j) in enumerate(E):
   if e==et:continue
   assert X[j]>X[i];m=(Y[f][j]-Y[f][i])/(X[j]-X[i])
   for side,pol in [(0,max(0,C[e]-W)),(1,min(den,C[e]+W))]:
    if pol in (0,den):continue
    tt=F(pol,den);want.append([f,e,side,str(tt)]);z0,z1=cb(tt);s=-z1 if side else -z0
    assert m<s if side else m>s
    bank=inter.setdefault(e,[[],[]]);bank[side].append(s if f==0 else (s-b)/c if f==1 else (s+b)/a);uses+=1
 assert want==d['angular_caps']
 slacks=[min(up)-max(lo) for lo,up in inter.values() if lo and up];assert min(slacks)>0
 return d['class'],uses,str(r),str(t),mt['reverse'],('strict positive common sites, strict positive true reciprocal labelled gauges, joint sites impossible')

def strict_atlas(d):
 cls=d['class'];P=d['positive_controls'];n=8;E=list(itertools.combinations(range(n),2));J=d['data']['gaps'];H=list(map(F,P['common']['H']))
 X=[sum(h for t,h in zip(J,H) if t<i) for i in range(n)]
 G=P['metric'];r,t=F(G['r']),F(G['t']);a=(r*r+t*t)/(r*(1+t*t));c=(1+r*r*t*t)/(r*(1+t*t));b=(r*r-1)*t/(r*(1+t*t))
 if G['reverse']:a,c=c,a
 S={int(e):F(v) for e,v in G['base_slope_by_edge'].items()};assert set(S)==set(range(28))-{d['vertical']}
 for f,e,k,tt in d['angular_caps']:
  lo,hi=cb(F(tt));s=(S[e],c*S[e]+b,a*S[e]-b)[f]
  assert s<-hi if k else s>-lo
 word={2:562937067976513,3:3588788773021710}[cls];count=0;metric=0
 for j,(i,g,k) in enumerate(sorted(itertools.combinations(range(8),3),key=lambda v:(v[2],v[0]))):
  sign=1 if word>>j&1 else -1
  for yc in P['common']['Y']:
   Y=list(map(F,yc));area=(X[g]-X[i])*(Y[k]-Y[i])-(X[k]-X[i])*(Y[g]-Y[i])
   assert area*sign>0;count+=1
  Z=[E.index(pair) for pair in [(i,g),(i,k),(g,k)] if E.index(pair) in S]
  assert len(Z)>=2 and all((S[v]-S[u])*sign>0 for u,v in zip(Z,Z[1:]));metric+=1
 return cls,count,metric
if __name__=='__main__':
 for path in sys.argv[1:]:
  d=json.load(open(path));print(check(d));print(positive(d));print('atlas',strict_atlas(d))
