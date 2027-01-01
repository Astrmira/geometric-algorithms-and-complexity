from pathlib import Path
from core import setup,mindel,hull_hist
from cells import enumerate_insert
import json,hashlib
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
A=json.loads((P/'stocks.json').read_text())
expected=[{3:357,4:2058,5:931,6:86},{3:857,4:3872,5:1556,6:150},{3:1754,4:6791,5:2626,6:269},{3:3369,4:11312,5:4317,6:450},{3:5773,4:18468,5:6887,6:696}]
for i,R in enumerate(A):
 H=list(map(tuple,R['H']));Q=list(map(tuple,R['Q']));S=setup(H,Q)
 h=hull_hist(H+Q,7);assert h==expected[i]
 forced=sorted(set(S[-1][0]['un'])&set(S[-1][1]['un']));assert forced==R['forced']
 k,d,L=mindel(H,Q,S);assert k==i+2==R['minimum']
 if i:
  # Each stock retains the entire old configuration up to a common positive scale.
  old=[tuple(p)for p in A[i-1]['H']+A[i-1]['Q']];new=H+Q[:-1]
  s=new[0][0]//old[0][0];assert s>0 and all((x*s,y*s)==(u,v)for(x,y),(u,v)in zip(old,new))
 print('chain',len(Q),'minbad',k,'forced',forced,'delete',d,'labels',L,'seven-hist',h,flush=True)
stat,_=enumerate_insert(H,Q,forced)
assert dict(stat)==dict(cells=9609,inside=8264,gate=6462,safe=263,minbad_6=263)
print('MATCH: nested true stocks with two through six forced bad labels and all 263 safe one-insertion cells of last stock remain minbad6.')
