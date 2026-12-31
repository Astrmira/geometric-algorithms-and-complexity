"""Exact local insertion direction faces around old sites, retaining score curvature."""
from fractions import Fraction as F
from pathlib import Path
from fast_insert import make
from itertools import combinations as C
from core import mask,dot
import math,json,sys
D=Path(__file__).parent
def prepare(Caps,p):
 R=[]
 for *a,b,c in Caps:
  f=dot(a,p)+b+c*dot(p,p);g=[x+2*c*y for x,y in zip(a,p)]
  v=[f,*g,F(c)];d=math.lcm(*(x.denominator for x in v));v=[int(x*d)for x in v];R.append(v)
 return R
def signs(v,lo,hi,L,E,needp,needn):
 f,*g,c=v
 mx=sum(x*(hi[j]if x>0 else lo[j])for j,x in enumerate(g))
 mn=sum(x*(lo[j]if x>0 else hi[j])for j,x in enumerate(g))
 u2=sum(max(abs(a),abs(b))**2 for a,b in zip(lo,hi))
 if f==0:
  p=needp and mx>0
  n=needn and mn*E*L+c*u2<0
 else:
  p=needp and f*E*L+max(0,mx)>0
  n=needn and f*E*E*L*L+min(0,mn)*E*L+c*u2<0
 return p,n
def run(i,labels,EE=50000,limit=42,budget=120000):
 Q,scale,M,Caps,pos,neg,N=make(i);FULL=(1<<N)-1;F5=[mask(I)for I in C(range(16),5)]
 P0=sum(1<<j for j,x in enumerate(pos)if x);N0=sum(1<<j for j,x in enumerate(neg)if x)
 O=[]
 for k in labels:
  V=prepare(Caps,Q[k]);leaves=[];unknown=[];nodes=0;maxdepth=0
  def walk(lo,hi,L,P,Nm,path,faxis,sg):
   nonlocal nodes,maxdepth
   dep=len(path);maxdepth=max(maxdepth,dep)
   if nodes>=budget:unknown.append(dict(face=faxis,sign=sg,path=path,reason='budget'));return
   nodes+=1;PP=0;NN=0;c=0;t=P|Nm
   while t:
    a=t&-t;t-=a;j=a.bit_length()-1
    x,y=signs(V[j],lo,hi,L,EE,P&a!=0,Nm&a!=0)
    if x:PP|=a;c|=pos[j]
    if y:NN|=a;c|=neg[j]
   if c!=FULL:
    m=FULL^c;h=(m&-m).bit_length()-1;leaves.append([faxis,sg,path,F5[h]]);return
   if dep>=limit:unknown.append(dict(face=faxis,sign=sg,path=path,reason='maxdepth'));return
   j=[a for a in range(3)if a!=faxis][dep%2];m=lo[j]+hi[j];a=[2*x for x in lo];b=[2*x for x in hi]
   aa=b.copy();aa[j]=m;walk(a,aa,2*L,PP,NN,path+'0',faxis,sg)
   bb=a.copy();bb[j]=m;walk(bb,b,2*L,PP,NN,path+'1',faxis,sg)
  for a in range(3):
   for s in(-1,1):
    lo=[-1]*3;hi=[1]*3;lo[a]=hi[a]=s
    walk(lo,hi,1,P0,N0,'',a,s)
  z=dict(deleted=i,site=k,epsilon=str(F(1,EE)),nodes=nodes,leaves=leaves,unknown=unknown,maxdepth=maxdepth)
  O.append(z);print('LOCAL',i,k,EE,nodes,len(leaves),len(unknown),maxdepth,flush=True)
  (D/f'local{i}-{EE}.json').write_text(json.dumps(O,indent=2,sort_keys=True))
if __name__=='__main__':
 i=int(sys.argv[1]);e=int(sys.argv[2]);labels=[int(x)for x in sys.argv[3:]]
 run(i,labels,e)
