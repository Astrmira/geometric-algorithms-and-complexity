#!/usr/bin/env python3
"""Fixed E7 all proper normal flats rank<=5, exact full closure Boolean hull."""
import json,sys,time,math,itertools
from collections import Counter
from pathlib import Path
import numpy as np
from sympy import Matrix,ilcm,isprime
from sympy.matrices.normalforms import hermite_normal_form
P=1000003
CAP=101584
SECONDS=300
START=time.monotonic()
path=Path(sys.argv[1]) if len(sys.argv)>1 else Path('/tmp/graph_e7_base_fixed.json')
outpath=Path(sys.argv[2]) if len(sys.argv)>2 else Path('/tmp/graph_e7_proper_flat_hull_result.json')
base=json.loads(path.read_text())
LB=Matrix(base['lattice_basis_columns_double']).T
Q=LB.inv()*Matrix(base['base']['vertices_double']).T
anchor=LB.inv()*Matrix(base['p1'])
assert anchor[6]==1 and all(x.q==1 for x in Q) and all(x.q==1 for x in anchor)
M0=(Q[:6,:]-anchor[:6,:]*Q[6,:]).T
assert all(x.q==1 for x in M0)
M=Matrix([[int(M0[i,j]) for j in range(6)] for i in range(27)])
a=[int(x) for x in Q[6,:]]
rows=[tuple(int(x) for x in M.row(i)) for i in range(27)]
maxabs=max(abs(x) for row in rows for x in row)
assert isprime(P) and P>(6*maxabs**2)**3 and maxabs==4
# all r x r minors bounded (r*M^2)^(r/2), max r=6
vmod=[tuple(x%P for x in r) for r in rows]
def reduce_row(v,key):
 v=list(v)
 for pivot,r in key:
  t=v[pivot]
  if t:
   v=[(x-t*y)%P for x,y in zip(v,r)]
 return v
def add(key,v):
 rr=reduce_row(v,key)
 if not any(rr):return None
 piv=next(i for i,x in enumerate(rr) if x)
 inv=pow(rr[piv],-1,P);rr=tuple(x*inv%P for x in rr)
 out=[]
 for j,s in key:
  t=s[piv]
  out.append((j,tuple((x-t*y)%P for x,y in zip(s,rr))) if t else (j,s))
 out.append((piv,rr));return tuple(sorted(out))
def closure(key):
 return tuple(i for i,v in enumerate(vmod) if not any(reduce_row(v,key)))
def scaled(mat):
 D=int(ilcm(*[int(x.q) for x in mat],1))
 return np.array([int(x*D) for x in mat],dtype=np.int64).reshape(mat.rows,mat.cols),D
def colmask(C):return sum(1<<j for j in C)
hist=Counter()
records=[]
failure=[]
flatcounts=[]
processed=0
def dump(status):
 ans={'status':status,'seconds':time.monotonic()-START,'rank_counts':flatcounts,'processed':processed,'hist':[list(key)+[val] for key,val in sorted(hist.items())],'failures':failure,'records':records,'maxabs':maxabs,'prime_exact':P,'generating_subset_cap':CAP,'seconds_cap':SECONDS}
 outpath.write_text(json.dumps(ans,separators=(',',':')))
def test(key,ids,C):
 global processed
 r=len(ids)
 if r==0:
  # no actual zero normals in this base
  assert not C
  hist[(0,0,1,1,1)]+=1;records.append([0,0,[],[0],1,True]);processed+=1;return
 MM=M[list(ids),:]
 offs=np.array([a[i] for i in ids],dtype=np.int64)
 # pivot columns from modular exact RREF rank: independent original column set
 col=[i for i,_ in key]
 inv=MM[:,col].inv()
 dep=M[list(C),col]*inv
 Adep,Ddep=scaled(dep)
 HH=hermite_normal_form(MM)
 assert HH.rows==r and HH.cols==r
 Ainv,Dinv=scaled(HH.inv())
 patt=np.array(list(itertools.product((0,1),repeat=r)),dtype=np.int64)
 X=patt-offs
 # integer solution in full projection lattice
 ok_int=np.all((X@Ainv.T)%Dinv==0,axis=1)
 # all simultaneous closure labels true Boolean, not just basis
 vals=X@Adep.T+Ddep*np.array([a[i] for i in C],dtype=np.int64)
 ok_dep=np.all((vals==0)|(vals==Ddep),axis=1)
 goodid=np.nonzero(ok_int&ok_dep)[0].tolist()
 ok=patt[goodid,:]
 if len(ok):
  dif=Matrix((ok[1:,:]-ok[0,:]).T.tolist()) if len(ok)>1 else Matrix.zeros(r,0)
  H2=hermite_normal_form(dif)
  sat=(H2==HH)
  rank_h=H2.cols
 else:
  sat=False;rank_h=-1
 idx=abs(int(HH.det()))
 hist[(r,len(C),idx,len(ok),int(sat))]+=1
 records.append([r,colmask(C),list(ids),goodid,idx,bool(sat)])
 processed+=1
 if not sat:
  fail={'rank':r,'closure':list(C),'basis':list(ids),'HNF':[[int(x) for x in row] for row in HH.tolist()],'good_words':ok.tolist(),'hull_rank':rank_h,'hull_HNF':[[int(x) for x in row] for row in H2.tolist()] if len(ok) else None}
  failure.append(fail);print('FAIL',fail,flush=True)
 print('',end='')
def main():
 global processed
 current={():()}
 for rank in range(6):
  flatcounts.append(len(current));print('rank',rank,'flats',len(current),'time',time.monotonic()-START,flush=True)
  nxt={}
  for key,ids in current.items():
   if time.monotonic()-START>SECONDS:dump('TIME_CAP');return
   C=closure(key)
   assert len(key)==len(ids)==rank
   test(key,ids,C)
   if processed>CAP:dump('COUNT_CAP');return
   if rank<5:
    cset=set(C)
    for i,v in enumerate(vmod):
     if i in cset:continue
     new=add(key,v)
     assert new is not None
     nxt.setdefault(new,ids+(i,))
  print('rank done',rank,'processed',processed,'failures',len(failure),'time',time.monotonic()-START,flush=True)
  current=nxt
 dump('COMPLETE')
 print('DONE',flatcounts,processed,len(failure),time.monotonic()-START)
 print('hist',[(key,val) for key,val in sorted(hist.items())])
if __name__=='__main__':main()
