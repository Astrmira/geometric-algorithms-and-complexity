"""Independent triple-centric fixed-insertion certificate verifier, standard library only."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import row,kernel,dot,catalogue,mask
import math,json
D=Path(__file__).parent
P0=[[F(x)for x in z.split()]for z in (D/'alternative16.txt').read_text().splitlines()[1:]]
def signs(P):
 n=len(P);Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]];T={}
 # independent triple-centric dictionaries: every compatible extreme cap is saved per old 2/3-set.
 for I in C(range(n+1),4):
  w=kernel([Y[i]for i in I]);a=[dot(w,y)for y in Y]
  for e in(-1,1):
   if e*a[-1]>0:continue
   S=[i for i in range(n)if e*a[i]>0];Z=[i for i in range(n)if a[i]==0]
   v=tuple(e*x//math.gcd(*w)for x in w)
   assert v[-1]<=0
   for k in(2,3):
    if len(S)<=k:
     for J in C(Z,k-len(S)):T.setdefault(mask(S+list(J)),set()).add(v)
 return T
def all_paths(paths):
 S=set(paths);assert len(S)==len(paths);n=0
 def walk(p):
  nonlocal n;n+=1
  if p in S:S.remove(p);return
  assert any(q.startswith(p+'0')for q in S)and any(q.startswith(p+'1')for q in S)
  walk(p+'0');walk(p+'1')
 walk('');assert not S
 return n
def box(path,face=None,sg=None):
 if face is None:lo=[F(-4)]*3;hi=[F(4)]*3;axes=list(range(3))
 else:
  lo=[F(-1)]*3;hi=[F(1)]*3;lo[face]=hi[face]=F(sg);axes=[i for i in range(3)if i!=face]
 for k,b in enumerate(path):
  j=axes[k%len(axes)];m=(lo[j]+hi[j])/2
  if b=='0':hi[j]=m
  else:lo[j]=m
 return lo,hi
def cubic_extrema(v,lo,hi):
 *a,b,c=v;minimum=F(b);maximum=F(b)
 for x,l,h in zip(a,lo,hi):
  def f(t):return x*t+c*t*t
  minimum+=min(f(l),f(h))
  if c:
   z=min(h,max(l,F(-x,2*c)));maximum+=f(z)
  else:maximum+=max(f(l),f(h))
 return minimum,maximum
def local_extrema(v,p,lo,hi,e):
 *a,b,c=v;f0=dot(a,p)+b+c*dot(p,p);g=[x+2*c*y for x,y in zip(a,p)]
 mn=sum(min(x*l,x*h)for x,l,h in zip(g,lo,hi));mx=sum(max(x*l,x*h)for x,l,h in zip(g,lo,hi))
 u2=sum(max(l*l,h*h)for l,h in zip(lo,hi))
 if not f0:
  # Divide by rho>0, valid only for distinct insertion.
  return mn+c*e*u2,mx
 return f0+e*min(F(0),mn)+c*e*e*u2,f0+e*max(F(0),mx)
def one(deleted):
 P=P0[:deleted]+P0[deleted+1:];s=max(abs(x)for p in P for x in p);P=[[x/s for x in p]for p in P];n=len(P)
 A=signs(P);T,_,_=catalogue(P);assert T=={t for t in A if t.bit_count()==3}
 H=json.load(open(D/f'full{deleted}-header.json'));K=json.load(open(D/f'local{deleted}-50000.json'))
 H['leaves']=[z for name in H['leaves_files']for z in json.load(open(D/name))]
 assert H['found'] is None and H['root_bound']==4
 f4=H['exterior_F4'];assert len(f4)==4 and all(mask(J)not in T for J in C(f4,3))
 ext=0
 for J in C(f4,2):
  for v in A.get(mask(J),()):
   *a,b,c=v;assert c<0
   d=[F(x,-2*c)for x in a];r2=dot(d,d)-F(b,c);assert r2>=0
   bound=math.isqrt(r2.numerator//r2.denominator)+1
   assert max(abs(x)for x in d)+bound<4;ext+=1
 assert ext
 assert all_paths([p for p,S in H['leaves']]+[z['path']for z in H['unknown']])==H['nodes']
 counts=[0,0]
 def check(S,oracle):
  J=[i for i in range(n+1)if S>>i&1];assert len(J)==5
  for Q in C(J,3):
   mixed=n in Q;t=mask(i for i in Q if i!=n)
   for v in A.get(t,()):
    lo,hi=oracle(v)
    if mixed:assert hi<=0;counts[0]+=1
    else:assert lo>=0;counts[1]+=1
 for path,S in H['leaves']:
  lo,hi=box(path);check(S,lambda v:cubic_extrema(v,lo,hi))
 boxes=counts.copy();counts=[0,0];locnodes=0;locleaves=0
 by={}
 for z in K:
  assert not z['unknown'];p=z['site'];e=F(z['epsilon']);by[p]=e;tot=0
  for f in range(3):
   for sg in(-1,1):
    R=[(path,S)for axis,side,path,S in z['leaves']if axis==f and side==sg];tot+=all_paths([a for a,b in R])
    for path,S in R:
     lo,hi=box(path,f,sg);check(S,lambda v:local_extrema(v,P[p],lo,hi,e))
  assert tot==z['nodes'];locnodes+=tot;locleaves+=len(z['leaves'])
 assignments=[]
 for z in H['unknown']:
  lo,hi=box(z['path']);matches=[i for i,e in by.items()if max(max(abs(a-x),abs(b-x))for a,b,x in zip(lo,hi,P[i]))<=e]
  assert matches;assignments.append(dict(path=z['path'],site=matches[0]))
 return dict(deleted=deleted,base_pairs=sum(t.bit_count()==2 for t in A),base_triples=len(T),closed_global_nodes=H['nodes'],direct_box_leaves=len(H['leaves']),old_collision_boxes=len(H['unknown']),exterior_caps=ext,global_positive_cap_checks=boxes[0],global_negative_cap_checks=boxes[1],local_nodes=locnodes,local_leaves=locleaves,local_positive_cap_checks=counts[0],local_negative_cap_checks=counts[1],collision_box_assignments=assignments,conclusion='all distinct insertion positions on R3 have a safe five')
if __name__=='__main__':
 out=[]
 for i in(13,15):
  z=one(i);out.append(z);print({k:v for k,v in z.items()if k!='collision_box_assignments'},flush=True)
 (D/'independent.json').write_text(json.dumps(out,indent=2,sort_keys=True))
