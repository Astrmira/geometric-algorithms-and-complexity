from axis_order_cone import *
from joint_axis_order import joint_cases,choose,verify_cover
from fractions import Fraction as F
from math import atan2,pi
from pathlib import Path
import ast,json
# Actual stock and fixed chart normalization independently pinned in replay.py.
P=[[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]]
Z=[3,0,6,2,4,1,5,7];P=[P[i] for i in Z]
sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);dot=lambda a,b:a[0]*b[0]+a[1]*b[1];cr=lambda a,b:a[0]*b[1]-a[1]*b[0]
sign=lambda x: 1 if x>0 else -1 if x<0 else 0
w=30328992650626643;e=7;bound=1
v=sub(P[E[e][1]],P[E[e][0]]);u=(v[1],-v[0]);Q0=[(dot(p,u),dot(p,v)) for p in P];assert sum((cr(sub(Q0[b],Q0[a]),sub(Q0[c],Q0[a]))>0)<<k for k,(a,b,c) in enumerate(T))==w

def det4(w,zz):
 a,b,c,d=w;U,V,W=(sub(Q0[i],Q0[d]) for i in (a,b,c));x,y,z=(zz[i]-zz[d] for i in (a,b,c));return cr(U,V)*z+cr(V,W)*x+cr(W,U)*y
Dx,Dy,_=determinants(w);d0={q:sign(det4(q,[p[0]**2 for p in P])) for q in Q};d1={q:sign(det4(q,[p[1]**2 for p in P])) for q in Q}
if d0==Dx:assert d1==Dy;coords=P
else:assert d0==Dy and d1==Dx;coords=[(p[1],-p[0]) for p in P]
# Actual reciprocal endpoint forms, not hypothetical rank-one limits.
r=1000;assert all(sign(det4(q,[r*r*x*x+y*y for x,y in coords]))==Dx[q] and sign(det4(q,[x*x+r*r*y*y for x,y in coords]))==Dy[q] for q in Q)
Dr=[sub(Q0[j],Q0[i]) for i,j in E]+[(0,-1)];theta=[atan2(a,-b)/pi for a,b in Dr[:-1]];theta[e]=float(bound)
# Raw D_i exact signs and aligned angle vectors via principal-coordinate transforms.
DS=[];U=[];V=[]
for i,j in E:
 a,b=sub(coords[j],coords[i]);p=(r*a,b);q=(a,r*b);d=(a,b);c=cr(q,p);assert dot(q,p)>0 and c and sign(c)==-sign(a*b)
 DS.append(sign(c));U.append(atan2(cr(d,p),dot(d,p))/pi);V.append(atan2(cr(d,q),dot(d,q))/pi)
D=[x-y for x,y in zip(U,V)];assert all(sign(z)==s for z,s in zip(D,DS));assert choose(w,e,bound,theta,D) is None

def cmp(a,b):
 c=cr(b,a)
 if c:return sign(c)
 if a[0]==b[0]==0:return int(a[1]>0)-int(b[1]>0)
 assert dot(a,b)>0;return 0

def checkrow(z):
 t,i,j,a=z
 if t:return j*DS[i]>0
 A,B=Dr[i],Dr[j];c=cmp(A,B)
 if a==0:return c<0
 if a==1:return c<=0 or dot(A,B)>0
 if a==-1:return c<0 and dot(A,B)<0
 raise AssertionError(z)
R,_,_=joint_cases(w,e,bound);valid=[rr for rr in R if all(checkrow(z) for z in rr)];assert valid
# Directly reconstruct the native aligned frame variables and verify row mapping.
x=theta+[a+b-U[e] for a,b in zip(theta,U)]+[a+b-V[e] for a,b in zip(theta,V)]+[1-U[e],1-V[e],0,1]
for i,d in enumerate(D):assert abs(x[28+i]-x[56+i]-x[84]+x[85]-d)<1e-12
print('actual strict reciprocal K8 r',r,'charts valid',len(valid),'real 140 endpoint determinant signs and 28 raw signs PASS')
# Synthetic exact cover selected against artificial raw signs, then independently test the source row converter.
from random import Random
rng=Random(532);A=direction_poset(w);P0=[];rem=set(range(C));pred=[{i for i,S in enumerate(A) if j in S} for j in range(C)]
while rem:
 avail=sorted(j for j in rem if not pred[j]&rem);j=rng.choice(avail);P0.append(j);rem.remove(j)
T0=[F(P0.index(i),C-1) for i in range(C)];selected=None
for k in range(1,100):
 D0=[F(1 if rng.randrange(2) else -1,10) for i in range(C)];S=choose(w,e,bound,T0,D0)
 if S:selected=S[1];break
assert selected and verify_cover(w,e,bound,selected)
source=Path(__file__).with_name('c4-amplitude-partial-checker-memory-sinebox-sinelog-slopejoint-coupled-reciprocalbox-v2-axisjoint.py').read_text()
node=ast.parse(source);f=next(n for n in node.body if isinstance(n,ast.FunctionDef) and n.name=='joint_axis_order_rows')
# Independent literal rational row primitive, not the source normalizer.
unit=lambda i:((i,F(1)),);times=lambda r,k=-1:tuple((i,k*v) for i,v in r)
def form(*args):
 v=[F(0)]*88
 for rr in args:
  for i,z in rr:v[i]+=z
 return v
ns=dict(F=F,unit=unit,times=times,form=form,one0=unit(87),verify_joint_axis_order=verify_cover)
exec(compile(ast.Module(body=[f],type_ignores=[]),'<row-map>','exec'),ns)
rr=ns['joint_axis_order_rows'](w,e,bound,selected);fake=T0+D0+[F(0)]*28+[F(0),F(0),F(0),F(1)]
for z,row in zip(selected,rr):
 t,i,j,a=z;TT=T0+[F(0)];expect=TT[i]-TT[j]-F(a,2) if not t else -j*D0[i]
 assert sum(a*b for a,b in zip(row,fake))==expect>0
assert any(sum(a*b for a,b in zip(row,x))<=1e-12 for row in rr)
print('independent native row mapping exact',len(rr),'and physical disjunction PASS')
# Supply a branch-only checker smoke packet. This has no leaves, and proves no lower bound.
for cls,w,e,b in [(2,562937067976513,18,1),(3,3588788773021710,22,1)]:
 A=direction_poset(w);rem=set(range(C));P0=[];pred=[{i for i,S in enumerate(A) if j in S} for j in range(C)]
 while rem:
  a=min(j for j in rem if not pred[j]&rem);P0.append(a);rem.remove(a)
 theta=[F(P0.index(i),C-1) for i in range(C)];ss=None
 for k in range(100):
  ds=[F(1 if rng.randrange(2) else -1,10) for i in range(C)];v=choose(w,e,b,theta,ds)
  if v:ss=v[1];break
 assert ss and verify_cover(w,e,b,ss);Path(__file__).with_name('smoke-class'+str(cls)+'.jsonl').open('x').write(json.dumps({'kind':'branch','path':'root','branch':['joint_axis_order_prefix',ss]})+'\n')
 print('smoke certificate class',cls,'rows',len(ss),flush=True)
