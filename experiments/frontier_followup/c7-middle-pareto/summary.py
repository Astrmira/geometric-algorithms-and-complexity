from pathlib import Path
import json
expected={4: {'012':19,'013':54,'023':36,'123':4,'124':27,'134':54,'234':18},
          5: {'012':13,'013':54,'023':38,'123':5,'124':26,'134':54,'234':19}}
for k in (4,5):
 P,Q=[json.loads(x)for x in Path(f'FAST{k}.jsonl').read_text().splitlines()]
 assert P['total']==324 and P['tests']==324*135 and P['minSlackIsEOver100']
 n=324+sum(expected[k].values())
 assert Q['total']==621 and len(Q['positives'])==n-324 and len(Q['negative'])==621-n
 assert {l:z.get('yes',0)for l,z in Q['audit'].items()}==expected[k]
 assert [tuple(x['targets'])for x in Q['positives']if all(27<=j<108 for j in x['targets'])]==[
  (27+j,54+j,81+j)for j in [0,2,8,18,24][:k]]
 print(json.dumps(dict(total=n,eligible=621,endpoint=324,genuine_123=k,strict_site_tests=n*135,extra_by_layer=expected[k]),sort_keys=True))
