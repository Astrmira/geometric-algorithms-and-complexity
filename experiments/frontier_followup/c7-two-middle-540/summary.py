from pathlib import Path
import sys,json
P,Q=[json.loads(x)for x in Path(sys.argv[1]).read_text().splitlines()]
assert P['want']=={'1':108,'2':108,'3':108} and P['total']==324 and P['minSlackIsEOver100']
assert Q['total']==621 and len(Q['positives'])==216 and len(Q['negative'])==81
expected={'012':19,'013':54,'023':35,'123':2,'124':27,'134':54,'234':25}
actual={k:v.get('yes',0)for k,v in Q['audit'].items()}
assert actual==expected
if len(sys.argv)>2:
 R,S=[json.loads(x)for x in Path(sys.argv[2]).read_text().splitlines()]
 assert P==R
 for field in ('positives','negative'):
  assert {tuple(q['targets'])for q in S[field]}=={tuple(q['targets'])for q in Q[field]}
print(json.dumps(dict(total=540,target=621,endpoints=324,nonendpoint=216,negative=81,nonendpoint_by_layer=actual,
  strict_site_checks=540*135),sort_keys=True))
