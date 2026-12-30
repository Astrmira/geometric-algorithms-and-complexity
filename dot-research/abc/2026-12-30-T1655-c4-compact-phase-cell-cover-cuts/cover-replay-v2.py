from cover import *
from find_cover import Finder
import numpy as np
RL=F(15811,5000);RH=F(8101,2500);D=data_exact(2,1,RL,RH,4)
assert len(D['cells'])==8
# Single support package covering all cells.
H=max(d['support'][0][1] for d in D['cells'])
R=rows_cover(D,[['support',0,0,1,H]]);assert len(R)==1
# Conditional endpoints. Exact full coverage with one transfer package.
for sg in (-1,1):
 for end in (0,1):
    k=4;B=[d['transfer'][k][end][1 if sg==1 else 0] for d in D['cells']]
    b=max(B) if sg==1 else min(B)
    R=rows_cover(D,[['transfer',0,k,end,sg,b]]);assert len(R)==2
# Deliberate omission must be refused.
try:rows_cover(D,[['support',0,0,1,H-1]])
except AssertionError:pass
else:raise AssertionError('accepted uncovered cell')
# Numerically inconsistent candidate, then exact cell coverage independently checked.
x=np.zeros(87);x[:28]=.5;x[28:56]=.99;x[56:84]=.01;x[84:86]=0 # deliberately impossible raw shifts, for a guaranteed synthetic rejection
f=Finder(D);best,miss=f.find(x);assert best is not None and not miss
v,P,R=best;assert R==rows_cover(D,P)
y=np.r_[x,1.]
assert all(sum(float(a)*y[i] for i,a in r)>0 for r in R)
print('exact regenerated cells',len(D['cells']),'full support/transfer packages',5,'incomplete cover rejected','synthetic covering rows',len(R),'packages',len(P))
