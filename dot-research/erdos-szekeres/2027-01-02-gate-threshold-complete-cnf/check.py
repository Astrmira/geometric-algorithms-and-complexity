from pathlib import Path
from tempfile import TemporaryDirectory
import json,hashlib
from build import build
from physical import physical_positive
P=Path(__file__).resolve().parent;M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
q=physical_positive();assert q=={'priority':[6,9,0,2,4,3,5,1,7,8],'inner':26,'triples':4960,'chi':6}
print('PHYSICAL MATCH',q,flush=True)
with TemporaryDirectory()as t:
 r=build(Path(t)/'positive.cnf',26,True,True)
 assert r==json.loads((P/'positive.json').read_text())
print('MATCH: complete physical-priority CNF positive reference; all 4307625 clauses checked.')
