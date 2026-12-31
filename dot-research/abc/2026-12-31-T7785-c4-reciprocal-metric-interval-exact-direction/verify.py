"""Standalone exact metric certification replay. Independent integer LP child proofs are a separate step."""
import math,itertools,json,sys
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


def lift_domain():
 l,u=F(32403,10000),F(33167,10000);tl,tu=l+1/l,u+1/u;B=(u-1/u)/2
 D=[(-1,0,0,0,1/u),(1,0,0,0,-u),(0,-1,0,0,1/u),(0,1,0,0,-u),(-1,-1,0,0,tl),(1,1,0,0,-tu),(0,0,1,0,-B),(0,0,-1,0,-B)]
 D.extend([(-B,-B,tl,-1,B*tl),(B,B,tu,-1,-B*tu),(B,B,-tu,1,-B*tu),(-B,-B,-tl,1,B*tl)])
 Q=set()
 for j in range(9):
  t=F(j,8);xx=(1-t*t)/(1+t*t);yy=2*t/(1+t*t)
  for sx,sy in itertools.product((-1,1),repeat=2):Q.add((sx*xx,sy*yy))
 for r in [l,(l+u)/2,u]:
  T,R=r+1/r,r-1/r;k=T/R
  for x,y in sorted(Q):D.append((x-k,-x-k,2*y,0,4/R))
 return D,[(1/u,u),(1/u,u),(-B,B),(-B*tu,B*tu)]
_MET_D,_MET_BOX=lift_domain()
def metrow(f,g,L,U):
 # L = slope lower bound in f; U = slope upper bound in g.
 if (f,g)==(0,1):return (0,L,1,0,-U)
 if (f,g)==(1,0):return (0,-U,-1,0,L)
 if (f,g)==(0,2):return (L,0,-1,0,-U)
 if (f,g)==(2,0):return (-U,0,1,0,L)
 if (f,g)==(1,2):return (L,-U,0,-1,0)
 if (f,g)==(2,1):return (-U,L,0,1,0)
 raise AssertionError

def lift_children(code,cl,arg):
 assert G0==F(11) and F(32403,10000)**2<F(21,2)<G0<F(33167,10000)**2
 W,et,flag=AT[cl][1][0];assert code==W
 caps,universals,mixed=arg;assert 1<=len(mixed)<=5 and 1<=len(caps)<=10
 C={};pre=[];child=[]
 for f,e,k,t in caps:
  assert type(f)==type(e)==type(k)==int and f in range(3) and e in range(28) and e!=et and k in (0,1)
  ix=(f,e,k);assert ix not in C and type(t)==str and 0<F(t)<1;C[ix]=F(t);v=unit(28*f+e)
  r=form(times(v),times(one0,F(t))) if k else form(v,times(one0,-F(t)))
  child.append(pre+[r]);pre=pre+[tuple(-z for z in r)]
 vals=[F(0)]*5;use=set();seen=set()
 def add(r,w):
  assert type(w)==str and F(w)>0
  for i,value in enumerate(r):vals[i]+=F(w)*value
 for k,w in universals:
  assert type(k)==int and 0<=k<len(_MET_D) and k not in seen;seen.add(k);add(_MET_D[k],w)
 for f,g,e,w in mixed:
  assert type(f)==type(g)==type(e)==int and f in range(3) and g in range(3) and f!=g and e in range(28) and e!=et
  k=(f,e,0);j=(g,e,1);assert k in C and j in C;use.update([k,j])
  low=-cb(C[k])[1];high=-cb(C[j])[0];add(metrow(f,g,low,high),w)
 assert use==set(C)
 lower=vals[4]+sum(min(vals[i]*a,vals[i]*b) for i,(a,b) in enumerate(_MET_BOX))
 assert lower>0
 return child

G0=F(11)
AT={2:[None,[(562937067976513,18,1)]],3:[None,[(3588788773021710,22,1)]]}
def unit(k):return {k:F(1)}
one0=unit(87)
def times(v,c=-1):return {k:x*c for k,x in v.items()}
def form(*a):return tuple(sum(v.get(i,0) for v in a) for i in range(88))
def verify(d):
 c=d['class'];v=AT[c][1][0];assert d['vertical']==v[1];nn=0;nnn=0;ww=[]
 for row in d['items']:
  cap,uu,tt=row['cert'];ch=lift_children(v[0],c,[cap,uu,tt]);assert len(ch)==len(cap)
  assert all(len(x)==1+i for i,x in enumerate(ch));nn+=len(cap);nnn+=len(tt);ww.append(row['halfwidth'])
 return (c,len(d['items']),nn,nnn,min(ww),max(ww))
if __name__=='__main__':
 for n in sys.argv[1:]:print(verify(json.load(open(n))))
