"""Exact interval bounds on both mixed and surviving old-triple coverage for fixed insertion."""
from fractions import Fraction as F
from pathlib import Path
from itertools import combinations as C
from fast_insert import make,exact_eval
from core import catalogue,mask
import json,sys
D=Path(__file__).parent
def shape(w):
 a=list(w[:3]);b=w[3];d=-w[4];assert d>=0
 if not d:return(0,a,b)
 return(1,a,2*d,sum(x*x for x in a)+4*d*b)
def bounds(v,lo,hi,L,need_pos,need_neg):
 if v[0]==0:
  _,a,b=v
  p=(b*L+sum(x*(hi[j]if x>0 else lo[j])for j,x in enumerate(a))>0) if need_pos else False
  q=(b*L+sum(x*(lo[j]if x>0 else hi[j])for j,x in enumerate(a))<0) if need_neg else False
  return p,q
 _,a,D2,r=v
 R=r*L*L
 s=0;t=0
 for j,x in enumerate(a):
  p=x*L;l=D2*lo[j];h=D2*hi[j]
  if need_pos:
   if p<l:s+=(l-p)**2
   elif p>h:s+=(p-h)**2
  if need_neg:t+=max((l-p)**2,(h-p)**2)
 return need_pos and s<R,need_neg and t>R
def run(i,budget=160000,limit=60):
 Q,scale,M,Caps,pos,neg,N=make(i);caps=list(map(shape,Caps));FULL=(1<<N)-1
 F5=[mask(I)for I in C(range(16),5)];assert len(F5)==N
 P0=sum(1<<j for j,x in enumerate(pos)if x);N0=sum(1<<j for j,x in enumerate(neg)if x)
 B=json.load(open(D/f'bank{i}.json'));assert F(B['R'])<4
 nodes=0;leaves=[];unknown=[];maxdepth=0;found=None
 def walk(lo,hi,L,P,Nm,path):
  nonlocal nodes,maxdepth,found
  if found is not None:return
  dep=len(path);maxdepth=max(maxdepth,dep)
  if nodes>=budget:
   unknown.append(dict(path=path,reason='node budget'));return
  nodes+=1;c=0;PP=0;NN=0;t=P|Nm
  while t:
   v=t&-t;t-=v;j=v.bit_length()-1
   a,b=bounds(caps[j],lo,hi,L,P&v!=0,Nm&v!=0)
   if a:PP|=v;c|=pos[j]
   if b:NN|=v;c|=neg[j]
  if c!=FULL:
   miss=FULL^c;idx=(miss&-miss).bit_length()-1;leaves.append([path,F5[idx]]);return
  if dep%4==0:
   x=[F(a+b,2*L)for a,b in zip(lo,hi)]
   if exact_eval(x,Caps,pos,neg,len(F5))==0:
    # Actual no-safe-five independently verifies any full-cover midpoint.
    P=Q+[x]
    if len(set(map(tuple,P)))==16:
     T,_,_=catalogue(P);assert all(any(mask(J)in T for J in C(I,3))for I in C(range(16),5))
     found=dict(path=path,x=list(map(str,x)),traces=len(T),P=[[str(a)for a in p]for p in P]);print('FOUND',i,path,x,flush=True);return
  if dep>=limit:
   unknown.append(dict(path=path,reason='maxdepth'));return
  j=dep%3;lo2=[2*x for x in lo];hi2=[2*x for x in hi];mid=lo[j]+hi[j]
  aa=hi2.copy();aa[j]=mid;walk(lo2,aa,2*L,PP,NN,path+'0')
  bb=lo2.copy();bb[j]=mid;walk(bb,hi2,2*L,PP,NN,path+'1')
  if nodes%5000==0:print('STEP',i,nodes,len(leaves),len(unknown),maxdepth,flush=True)
 walk([-4]*3,[4]*3,1,P0,N0,'')
 out=dict(deleted=i,nodes=nodes,leaves=leaves,unknown=unknown,maxdepth=maxdepth,found=found,exterior_row=B['bounded_row'])
 (D/f'full{i}.json').write_text(json.dumps(out,indent=2,sort_keys=True))
 print('DONE',i,nodes,len(leaves),len(unknown),maxdepth,found is not None,flush=True)
if __name__=='__main__':run(int(sys.argv[1]))
