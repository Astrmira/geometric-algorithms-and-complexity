import json
from pathlib import Path
def read(n):return json.loads(Path(n).read_text())
d=read('candidate-index.json');d['families']=read('candidate-families-0.json')+read('candidate-families-1.json')
assert len(d['families'])==320 and len(d['badpairs'])==245 and len(d['triangulations'])==1430
Path('candidate.json').write_text(json.dumps(d,separators=(',',':'))+'\n')
v=read('dual-summary.json');v['triples']=read('dual-triples.json');v['tri_combinations']=read('dual-tri-0.json')+read('dual-tri-1.json')
assert len(v['triples'])==245 and len(v['tri_combinations'])==325
Path('dual-certificate.json').write_text(json.dumps(v,separators=(',',':'))+'\n')
