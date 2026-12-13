import json,subprocess
from fractions import Fraction as F
from pathlib import Path
here=Path(__file__).resolve().parent
base=here.parent/'c7-544-two-middle-full-234'
lower=here.parent/'c7-544-moving-site-lower'
receipt=subprocess.check_output(['python','-B',str(lower/'check.py')],cwd=lower,text=True)
assert json.loads(receipt)['movement_lower']==25
src=(base/'site.cjs').read_text()+"\ntext([...M].sort((a,b)=>a[0]-b[0]).map(([j,p])=>p.map(String)));\n"
P=[tuple(map(int,v)) for v in json.loads(subprocess.check_output(['node'],input=src,cwd=base,text=True).splitlines()[-1])]
assert len(P)==135 and len(set(P))==135
S=set(map(int,json.loads((here/'DELETE.json').read_text())))
assert len(S)==25 and S<=set(range(135))
data=json.loads((base/'FAST.jsonl').read_text().splitlines()[-1])
need={tuple(r['targets']) for r in data['negative']}
assert len(need)==77 and len(data['positives'])==220 and data['total']==621
L=list(set(range(135))-S); verifies=0;empty=0
for line in subprocess.check_output(['node',str(here/'generate.cjs')],text=True).splitlines():
 row=json.loads(line);T=tuple(row['targets']);need.remove(T)
 A,B,C,D=map(int,row['center']); radius,sdiv=map(int,row['sqrad'])
 assert sdiv>0 and radius>0 and D>0
 R=F(radius,sdiv)*D*D
 for i in L:
  t=sum((v*D-u)**2 for v,u in zip(P[i],(A,B,C)))
  assert t!=R and (t<R)==(i in T)
  verifies+=1
 empty+=not any(i in L for i in T)
assert not need and verifies==77*110
print(f"25 deletions, {len(L)} unchanged sites, 77 recovered restricted traces, {verifies} exact comparisons, {empty} empty traces")
