import json,sys,subprocess
from pathlib import Path
from fractions import Fraction as F
from math import ceil
here=Path(__file__).resolve().parent
base=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else here.parent/'c7-549-full-012-234'
emit=base.joinpath('site.cjs').read_text()+"\ntext({D:String(D),vertices:[...M].sort((a,b)=>a[0]-b[0]).map(([j,p])=>p.map(String))});\n"
rows=subprocess.check_output(['node'],input=emit,text=True,cwd=base).splitlines()
P=[tuple(map(int,v))for v in json.loads(rows[-1])['vertices']]
assert len(P)==len(set(P))==135
targets={tuple(z['targets'])for z in json.loads(base.joinpath('FAST.jsonl').read_text().splitlines()[-1])['negative']}
assert len(targets)==72
def cert(x):
 T=set(x['targets']);S=x['support'];w=list(map(F,x['weights']))
 assert tuple(x['targets'])in targets and len(S)==len(set(S))==len(w)<=5 and all(0<=i<135 for i in S)
 assert all(v>0 for v in w)
 sign=[1 if i in T else -1 for i in S]
 assert sum(a for a,s in zip(w,sign)if s==1)==sum(a for a,s in zip(w,sign)if s==-1)==1
 assert all(sum(a*s*P[i][j]for i,a,s in zip(S,w,sign))==0 for j in range(3))
 h=sum(a*s*sum(z*z for z in P[i])for i,a,s in zip(S,w,sign))
 assert h>=0 and h==F(x['slack'])
J=json.loads(here.joinpath('DISJOINT.json').read_text());Z=[i for x in J for i in x['support']]
assert len(Z)==len(set(Z)); list(map(cert,J))
X=json.loads(here.joinpath('PACKED.json').read_text());M=X['packing']; list(map(cert,M))
caps=[sum(F(x['packing'])for x in M if i in x['support'])for i in range(135)]
assert max(caps)<=1
W=F(X['weight']);assert W==sum(F(x['packing'])for x in M)
print(json.dumps(dict(disjoint=len(J),disjoint_sites=len(Z),fractional_supports=len(M),fractional_weight=str(W),movement_lower=ceil(W)),sort_keys=True))
old=here.parent/'c7-544-two-middle-full-234'
oldemit=old.joinpath('site.cjs').read_text()+"\ntext([...M].sort((a,b)=>a[0]-b[0]).map(([j,p])=>p.map(String)));\n"
Pold=[tuple(map(int,v)) for v in json.loads(subprocess.check_output(['node'],input=oldemit,text=True,cwd=old).splitlines()[-1])]
assert [i for i in range(135) if P[i]!=Pold[i]]==[64,65,67,68,70,71]
upper=here.parent/'c7-544-deletion-relaxation-exact'
assert {64,65,67,68,70,71} <= set(json.loads((upper/'DELETE.json').read_text()))
assert subprocess.check_output(['python','-B',str(upper/'check.py')],cwd=upper,text=True).strip()==(upper/'CHECK.txt').read_text().strip()
print('deletion relaxation optimal value 25 also for 549 layout, with identical surviving labelled sites')
