import sys,json,math,itertools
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

from itertools import combinations
def verify(data,rec):
 E=list(combinations(range(8),2));ei={e:i for i,e in enumerate(E)}
 tie=E[data['vertical']];assert tie[1]==tie[0]+1
 live=[j for j in range(7) if j!=tie[0]];assert len(live)==6
 row=next(x for x in data['rows'] if x['path']==rec['path']);centers=row['centers']
 scale=10**8;w=rec['grid_halfwidth'];assert type(w)==int and w>0
 T=[F(0) for j in live];cycles=rec['cycles'];assert 1<=len(cycles)<=len(live)
 for cyc in cycles:
  frame=cyc['frame'];vv=cyc['sites'];alpha=F(cyc['weight'])
  assert alpha>0 and type(frame)==int and 0<=frame<3 and 2<=len(vv)<=8 and len(set(vv))==len(vv)
  assert all(type(v)==int and 0<=v<8 for v in vv)
  for u,v in zip(vv,vv[1:]+vv[:1]):
   ij=tuple(sorted((u,v)));assert ij!=tie
   C=centers[frame][ei[ij]];assert type(C)==int and 0<=C<=scale
   if u<v:
    # Arc u->v uses the upper slope = -cot(pi h). Round it upwards.
    h=F(min(scale,C+w),scale);assert h<1
    upper=-cb(h)[0]
   else:
    # Arc u->v uses -lower-slope = cot(pi l). Round this upwards too.
    l=F(max(0,C-w),scale);assert l>0
    upper=cb(l)[1]
   for idx,j in enumerate(live):
    if ij[0]<=j<ij[1]:T[idx]+=alpha*upper
 assert max(T)<0,('failed rigorous six-gap certificate',max(T))
 return len(cycles),min(-t for t in T)
if __name__=='__main__':
 for name in sys.argv[1:]:
  d=json.load(open(name));r=d['certificates'];C=[];width=[]
  for z in r:n,h=verify(d,z);C.append(n);width.append(z['grid_halfwidth']/10**8)
  print('class',d['class'],'sample roots',len(d['rows']),'verified full angle boxes',len(r),'cycles',sum(C),'max per proof',max(C,default=0),'widths',min(width,default=0),max(width,default=0))
