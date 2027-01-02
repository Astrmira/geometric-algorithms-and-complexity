from pathlib import Path
from collections import Counter
import json
from flow_lift import lift,cert
P=Path(__file__).resolve().parent;A=json.loads((P/'lift-controls.json').read_text());R=[]
for r in A:
 Q,S=lift(r['parent'],r['child'],r['old_n'],r['rows'],r['split']);assert Q is not None
 z=cert(r['child'],r['old_n']+1,Q['rows']);R.append({'name':r['name'],'new_rows':len(Q['rows']),'new_multiplicities_each_side':z,'maxflow_cases_tested':Q['case_count'],'ratio_edges':Q['edges'],'stats':S})
 print('MATCH exact integral circulation',R[-1],flush=True)
O=json.loads(json.dumps(R));f=P/'result.json'
if f.exists():assert O==json.loads(f.read_text())
else:f.write_text(json.dumps(O,indent=2)+'\n')
print('MATCH all integer lift flow certificates',len(R),flush=True)
