"""Independently verify every upper threshold and the universal finite profile basis."""
import itertools,json,collections
from independent import partition,check
from scan import scan
TH={(1,0):7,(1,1):7,(2,0):9,(2,1):8,(3,0):10,(3,1):10,(4,0):12,(4,1):11,(5,0):13,(5,1):13,(6,0):15,(6,1):15}
out=[]
for (r,ap),n in TH.items():
 easy=0;hard=[]
 for L in partition(n-ap,r):
  if sum(sorted(((k+1)//2 for k in L),reverse=True)[:2])>=5:easy+=1;continue
  A=scan(L,ap);B=check(L,ap)
  assert A['safe'] and B['badword'] is None
  assert min(B['hist'])==A['min_safe']
  hard.append(dict(L=L,words=B['words'],min_safe=min(B['hist']),hist=B['hist']))
 out.append(dict(r=r,ap=ap,n=n,profiles=easy+len(hard),easy=easy,hard=hard));print(r,ap,n,easy,len(hard),sum(x['words'] for x in hard),flush=True)
basis=[]
for L in [(2,2,5),(2,4,4),(2,2,3,4),(2,2,3,3,3),(3,3,3,3),(2,3,3,3)]:
 A=scan(L,0);B=check(L,0);assert A['safe']==(B['badword'] is None)
 basis.append(dict(L=L,words=B['words'],min_safe=min(B['hist']),hist=B['hist'],badword=B['badword']))
with open('threshold.replay.json','w') as f:json.dump(dict(thresholds=out,basis=basis),f,indent=2,sort_keys=True)
