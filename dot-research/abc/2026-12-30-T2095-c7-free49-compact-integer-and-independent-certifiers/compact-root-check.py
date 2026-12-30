import json
from pathlib import Path
a=json.loads(Path('compact-ordinary-cert.json').read_text())
D=a['D']; P=a['points']; balls=a['balls']; assert D>0 and len(P)==len(set(map(tuple,P)))==21 and len(balls)==49
assert {(r['i'],r['j']) for r in balls}=={(i,j) for i in range(7) for j in range(7)}
mn=None;count=0
for r in balls:
 i,j=r['i'],r['j']; c=r['center']; R=r['radius2D']; assert R>0
 ids={i,7+j,14+4*(i+j)%7}; assert set(r['labels'])==ids
 for z,p in enumerate(P):
  power=R*D-sum((x-y)**2 for x,y in zip(p,c))
  assert power!=0 and (power>0)==(z in ids)
  mn=abs(power) if mn is None else min(mn,abs(power)); count+=1
assert mn==a['min_int_slack'] and count==a['good']==1029
print(json.dumps({'sites':len(P),'balls':len(balls),'signs':count,'min_int_slack':mn,'denominator':D,'all_exact':True},indent=2))
