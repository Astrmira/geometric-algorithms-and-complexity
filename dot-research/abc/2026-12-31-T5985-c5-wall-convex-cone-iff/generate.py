from pathlib import Path
from fractions import Fraction as F
import json,random,sys
from verify import check
D=Path(__file__).resolve().parent
old=[]
for p in (sys.argv[1:] or ['/tmp/c5_wall_frontier/input.json','/tmp/c5_plane_frontier/input.json']):
 for x in json.load(open(p)):x['tag']='sharp-frontier-control';old.append(x)
R=random.Random(125191)
# Additional ordinary wall stocks, not chosen for good safe-five coverage, seek non-sufficiency.
for t in (1,4):
 K=([[1,0,0],['-3/5','4/5',0],['-3/5','-4/5',0],[0,0,1],[0,0,-1]]if t==1 else [[1,0,0],['-3/5','4/5',0],['-3/5','-4/5',0],[0,0,0]])
 best=None
 for it in range(100):
  P=K[:]
  while len(P)<16:
   q=[F(R.randrange(-28,29),7),F(R.randrange(-28,29),7),F((R.randrange(-28,29)if t==1 else -R.randrange(1,29)),7)]
   if (t==4 or sum(x*x for x in q)>1) and [str(x)for x in q]not in P:P.append([str(x)for x in q])
  S=dict(type=t,P=[[str(x)for x in p]for p in P],tag='extrema-insufficiency-control')
  try:r=check(S)
  except AssertionError:continue
  if r['extra_count']>0:
   print('extra',t,it,r['forced'],r['actual'],flush=True);old.append(S);break
 else:raise AssertionError('no extra control')
(D/'input.json').write_text(json.dumps(old,indent=2)+'\n')
