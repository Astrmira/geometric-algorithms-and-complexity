
from itertools import combinations as C
import collections,time,hashlib,json,base64,gzip,sys
from pysat.card import CardEnc,EncType
from pathlib import Path
p=Path(sys.argv[1]if len(sys.argv)>1 else 'manifest.json');MAN=json.loads(p.read_text());root=p.parent
b=''.join((root/c['file']).read_text().strip()for c in MAN['chunks'])
for c in MAN['chunks']:
 q=(root/c['file']).read_text().strip();assert len(q)==c['length'] and hashlib.sha256(q.encode()).hexdigest()==c['sha256']
assert len(b)==MAN['base64_length'];raw=gzip.decompress(base64.b64decode(b,validate=True));assert len(raw)==MAN['raw_bytes'] and hashlib.sha256(raw).hexdigest()==MAN['raw_sha256']
REC=json.loads(raw);assert REC['case']==MAN['case'];want={i for i,c in REC['mapped_core']};SAVE={}
hh=hashlib.sha256();hf=hashlib.sha256(('p cnf %d %d\n'%(REC['base_vars'],REC['base_clauses'])).encode())

from itertools import combinations as C
from collections import Counter,defaultdict
from copy import deepcopy
import json,hashlib
B0=[[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,4,6],[0,3,4,7],[0,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,2,5,6],[0,2,6,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[2,3,5,6],[2,3,6,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,4,5,6],[0,2,4,6],[0,2,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,4,5,6],[0,4,6,7],[0,2,4,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[0,2,6,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[2,3,6,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[0,3,7,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[0,6,7,8],[0,2,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[0,6,7,8],[0,2,7,8],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[3,6,7,8],[2,3,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,3,6,7],[3,6,7,8],[2,3,7,8],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,5,6,7],[0,2,5,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,5,6,7],[0,2,6,7],[0,2,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,5,6,7],[0,6,7,8],[0,2,6,8],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[0,5,6,7],[0,6,7,8],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[2,3,5,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[2,3,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[3,6,7,8],[2,3,6,8],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[3,6,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,2,4,6],[0,2,6,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[1,3,4,6],[1,3,4,7],[1,3,7,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[0,1,6,7],[0,1,6,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[0,2,6,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[1,3,6,7],[1,3,6,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[2,3,6,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[0,3,7,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[0,6,7,8],[0,2,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[0,6,7,8],[0,1,7,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[3,6,7,8],[2,3,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,3,6,7],[3,6,7,8],[1,3,7,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,2,4,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,1,6,7],[0,1,7,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,2,6,7],[0,2,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,4,7,8],[0,2,7,8],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,4,7,8],[0,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,6,7,8],[0,1,6,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,6,7,8],[0,2,6,8],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[0,4,6,7],[0,6,7,8],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[1,3,6,7],[1,3,7,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[2,3,6,7],[2,3,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[3,4,7,8],[0,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[3,4,7,8],[2,3,7,8],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[3,6,7,8],[1,3,6,8],[0,1,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[3,6,7,8],[2,3,6,8],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[3,6,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[0,2,5,6],[0,2,5,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[2,3,5,6],[2,3,5,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[0,3,6,7],[0,6,7,8],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[0,3,6,7],[3,6,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[0,5,6,7],[0,2,6,7],[0,2,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[0,5,6,7],[0,6,7,8],[0,2,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[3,5,6,7],[3,6,7,8],[2,3,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,3,6],[0,3,6,7],[0,3,7,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,3,5,6],[0,3,5,7],[0,3,7,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,3,5,6],[0,3,6,7],[0,3,7,8],[0,3,8,9],[0,1,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,3,6,7],[0,3,6,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,1,7,8],[0,1,8,9],[0,1,9,10],[0,1,3,10]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,1,7,8],[0,7,8,9],[0,2,7,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,1,7,8],[0,7,8,9],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[0,2,6,8],[0,2,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[0,3,7,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[2,6,7,8],[2,3,6,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[3,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[0,6,8,9],[0,2,8,9],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[0,6,8,9],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,1,6,7],[0,6,7,8],[0,7,8,9],[0,3,8,9],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,6],[2,3,5,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,7],[2,3,5,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,7],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,6,7],[2,3,6,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,6,7],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,5,6,8],[2,3,6,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,5,7,8],[2,3,5,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,5,7,8],[1,2,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,5,7,8],[2,3,7,8],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,5,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,6,7,8],[2,3,6,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,6,7,8],[1,2,7,8],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[2,3,5,6],[2,3,6,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[2,3,6,7],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[3,5,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[3,6,7,8],[2,3,6,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[3,6,7,8],[1,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[3,6,7,8],[2,3,7,8],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[3,6,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,5,7,8],[0,3,7,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,5,7,8],[2,5,7,8],[2,3,7,8],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,5,7,8],[3,5,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,5,7,8],[0,7,8,9],[0,3,7,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,6,7,8],[0,3,6,8],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,6,7,8],[2,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,6,7,8],[3,6,7,8],[1,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,6,7,8],[3,6,7,8],[2,3,7,8],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[0,6,7,8],[0,7,8,9],[0,3,8,9],[0,2,3,9]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[5,6,7,8],[2,5,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[5,6,7,8],[3,5,7,8],[2,3,7,8],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[5,6,7,8],[3,5,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[5,6,7,8],[3,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[3,4,7,8],[0,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[3,4,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[3,6,7,8],[1,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[3,6,7,8],[2,3,7,8],[0,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,5,6,7],[3,5,7,8],[1,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,5,6,7],[3,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[0,5,6,7],[3,5,6,7],[3,5,7,8],[1,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[0,5,6,7],[3,5,6,7],[3,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[0,5,6,7],[5,6,7,8],[3,5,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[0,5,6,7],[5,6,7,8],[2,6,7,8],[2,3,7,8],[1,2,3,8]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[4,5,6,7],[5,6,7,8],[3,6,7,8],[2,3,7,8],[1,2,3,8]]];BOUNDS={"2":0,"6":0,"10":0,"16":1,"17":0,"19":1,"21":0,"24":0,"25":0,"29":0,"30":1,"39":1,"40":0,"41":0,"42":0,"43":1,"44":0,"45":0,"47":0,"49":1,"52":1,"53":1,"63":0,"64":0,"68":0,"69":0,"70":0,"71":0,"72":0,"73":0,"74":1,"75":1,"76":1,"77":1,"78":0,"79":0,"80":0,"81":0,"82":0,"83":0,"84":1,"85":1,"86":0,"87":0,"89":0,"90":0,"93":1,"94":2,"95":1,"97":0,"98":1,"99":1,"100":0,"101":0,"102":1,"103":1,"104":0,"105":2,"106":2,"107":2,"108":2,"109":1,"110":0,"111":0};BOUNDS={int(k):v for k,v in BOUNDS.items()}
ACTIVE=sorted(BOUNDS)
class Stop(Exception):pass
import sys
for ci in [REC['case']]:
 F=[tuple(q)for q in B0[ci]];ti=[tuple(x for x in q if not(x in F[(i-1)%9]and x in F[(i+1)%9]))for i,q in enumerate(F)];FA=dict(zip(F,ti))
 def closure(Q,S,L,ext,new):
  todo=[]
  def put(e,s):
   e=tuple(sorted(e))
   if e in S and S[e]!=s:raise Stop("edge_status")
   S[e]=s
  def addQ(q,e):
   q=tuple(sorted(q))
   if q in FA:
    if tuple(e)!=FA[q]:raise Stop("bad_wrong_tight")
    hh={tuple(e)}
   else:hh={tuple(e),tuple(x for x in q if x not in e)}
   Q.add(q)
   for p in C(q,2):put(p,1 if p in hh else 0)
   for t in hh:
    before=len(L[t]);L[t].update(x for x in q if x not in t)
    if len(L[t])>3:raise Stop("tight_link_overflow")
    if t in ext and len(L[t])>2 and all(x<9 for x in L[t]):raise Stop("external_forced_internal")
    if len(L[t])==3 and before<3:todo.append(t)
  for q,e in new:addQ(q,e)
  while todo:
   t=todo.pop()
   for p in C(sorted(L[t]),2):addQ(t+p,t)
  rind=Counter(x for q in Q for x in C(q,3))
  if max(rind.values())>2:raise Stop("ridge_overfull")
  # If whole known Q component closed, all actual P facets lie in it.
  if set(rind.values())=={2}:raise Stop("component_closes_on8")

 # enumerate complete internal statuses as before then all canonical external partitions.
 intstates=[]
 def sub(Q,S,L,ext):
  i=next((e for e in ti if len(L[e])<3 and e not in ext),None)
  if i is None:intstates.append((Q,S,L,ext));return
  sub(set(Q),dict(S),deepcopy(L),ext|{i})
  for w in range(9):
   if w in L[i]or w in i:continue
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:closure(q,s,l,ext,[(i+(a,w),i)for a in L[i]])
   except Stop:continue
   sub(q,s,l,ext)
 Q=set();S={};L=defaultdict(set);closure(Q,S,L,set(),list(zip(F,ti)));sub(Q,S,L,set())
 cnt=Counter();reject=Counter();nodes=0;result=[]
 def assign(Q,S,L,ext,ls,pmax):
  global nodes
  nodes+=1
  i=next((e for e in ti if e in ext and len(L[e])<3),None)
  if i is None:
   # derive group actual assigned labels; each t-ext link third must outside, check
   lab=[(e,next(v for v in L[e]if v>=9))for e in sorted(ls)]
   # All currently-known W d/r/status can be extended to allowed degree pair?
   for v in range(9,16):
    d=sum(v in e for e in S);h=sum(v in e and x for e,x in S.items());n=d-h
    choices=[(11,6),(14,8)]+([(8,4)]if BOUNDS[ci]>0 else[])
    if not any(D>=d and H>=h and D-H>=n for D,H in choices):
     reject["exterior_degree_capacity"]+=1;return
   # exact delta-based degrees for U
   for v in range(9):
    delta=sum(v in q and v not in FA[q]for q in F)
    d=sum(v in e for e in S);h=sum(v in e and x for e,x in S.items());n=d-h
    if not any((2*D-4-delta)%3==0 and (2*D-4-delta)//3>=h and D-(2*D-4-delta)//3>=n for D in range(max(5,d),16)):
     reject["internal_degree_capacity"]+=1;return
   # If an entirely known true-edge five-clique contains no possible true
   # triangle given H-status and saturated links, it is a safe five.
   badT={tuple(sorted(set(F[i])&set(F[(i+1)%9])))for i in range(9)}
   for J in C(range(16),5):
    if any(e not in S for e in C(J,2)):continue
    possible=False
    for t in C(J,3):
     he=[e for e in C(t,2)if S[e]]
     if len(he)>1:continue
     if not he:
      if t in badT:possible=True;break
     else:
      e=he[0];v=next(x for x in t if x not in e)
      if len(L[e])<3 or v in L[e]:possible=True;break
    if not possible:reject["known_safe5"]+=1;return
   z=dict(assign=lab,Q=sorted(Q),H=sorted(e for e,x in S.items()if x),N=sorted(e for e,x in S.items()if not x))
   result.append(z);cnt[(len(ls),pmax-8)]+=1;return
  for w in range(9,min(pmax+2,16)):
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:closure(q,s,l,ext-{i},[(i+(a,w),i)for a in L[i]])
   except Stop as e:reject[e.args[0]]+=1;continue
   assign(q,s,l,ext-{i},ls,max(pmax,w))
 for Q,S,L,ext in intstates:assign(set(Q),dict(S),deepcopy(L),set(ext),set(ext),8)
 result.sort(key=lambda z:(len(z["assign"]),z["assign"],z["Q"]))
 raw=(json.dumps(result,separators=(',',':'),sort_keys=True)+'\n').encode()
 print("PARTITIONS",ci,"intstates",len(intstates),"nodes",nodes,"count",len(result),"dist",sorted(cnt.items()),"rejections",reject,"SHA",len(raw),hashlib.sha256(raw).hexdigest(),flush=True)


from itertools import combinations as C
import collections,time,hashlib,json,base64,gzip,sys
from pysat.card import CardEnc,EncType
from pysat.solvers import Solver
V=tuple(range(16));U=tuple(range(9));W=tuple(range(9,16));P={k:list(C(V,k))for k in (2,3,4,5)}
badQ=list(F);badT={tuple(sorted(set(badQ[i])&set(badQ[(i+1)%9])))for i in range(9)}
tt=[tuple(x for x in q if not(x in badQ[(i-1)%9]and x in badQ[(i+1)%9]))for i,q in enumerate(badQ)];FA=dict(zip(badQ,tt));t0=time.time();

assert len(result)==REC['partition_count'] and hashlib.sha256(raw).hexdigest()==REC['partition_sha256']
top=0;nc=0;occ=0
def new():
 global top
 top+=1;return top
def add(c):
 global nc,occ
 c=list(dict.fromkeys(c));
 if nc in want:SAVE[nc]=tuple(c)
 nc+=1;occ+=len(c);bb=(' '.join(map(str,c))+' 0\n').encode();hh.update(bb);hf.update(bb)
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=list(v),bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard]if guard else []))
def AND(xs):
 z=new()
 for x in xs:add([-z,x])
 add([z,*[-x for x in xs]])
 return z
E={e:new()for e in P[2]};H={e:new()for e in P[2]};N={e:new()for e in P[2]};T={t:new()for t in P[3]};Q={q:new()for q in P[4]};A={t:new()for t in P[3]}
def e(a,b):return E[tuple(sorted((a,b)))]
def h(a,b):return H[tuple(sorted((a,b)))]
def n(a,b):return N[tuple(sorted((a,b)))]
for e0 in P[2]:
 z=E[e0];a=H[e0];b=N[e0];add([-a,z]);add([-b,z]);add([-a,-b]);add([-z,a,b])
DG={}
for v in V:
 if v<9:
  delta=sum(v in q and v not in FA[q]for q in badQ);choices=[(d,(2*d-4-delta)//3)for d in range(5,16)if (2*d-4-delta)%3==0 and (2*d-4-delta)//3>=2]
 else:choices=[(11,6),(14,8)]+([(8,4)]if BOUNDS[ci]>0 else[])
 zlist=[]
 for d,r in choices:
  z=new();DG[v,d]=z;zlist.append(z);card([e(v,u)for u in V if u!=v],d,'equals',-z);card([h(v,u)for u in V if u!=v],r,'equals',-z)
 card(zlist,1,'equals')
if BOUNDS[ci]>0:card([DG[v,8]for v in W],BOUNDS[ci],'atmost')
# H edge links reconstructed exactly.
L={}
for u in V:
 for f in C([v for v in V if v!=u],2):
  z=new();L[u,f]=z;add([-z,H[f]]);add([-z,n(u,f[0])]);add([-z,n(u,f[1])])
for f in P[2]:card([L[u,f]for u in V if u not in f],3,'equals',-H[f])
for t in P[3]:
 z=T[t];he=[H[f]for f in C(t,2)]
 for f in C(t,2):add([-z,E[f]])
 for a,b in C(he,2):add([-z,-a,-b])
 if t in badT:add([z]);[add([-a])for a in he]
 else:
  add([-z,*he])
  for f in C(t,2):
   v=next(v for v in t if v not in f);add([-z,-H[f],L[v,f]]);add([-L[v,f],z])
 q=[Q[tuple(sorted((*t,v)))]for v in V if v not in t];card(q,2,'equals',-z)
 for a in q:add([-a,z])
for q in P[4]:
 z=Q[q]
 if q in FA:
  add([z])
  for f in C(q,2):add([H[f]if f==FA[q]else N[f]])
 else:
  for v in q:add([-z,*[h(v,u)for u in q if u!=v]])
 for v in q:
  for a,b in C([h(v,u)for u in q if u!=v],2):add([-z,-a,-b])
 for f in C(q,2):
  a,b=[v for v in q if v not in f];add([-z,-H[f],L[a,f]]);add([-z,-H[f],L[b,f]]);add([-L[a,f],-L[b,f],z])
 for t in C(q,3):add([-z,T[t]])
 add([z,*[-T[t]for t in C(q,3)]])
for f in P[2]:add([-E[f],*[T[tuple(sorted((*f,v)))]for v in V if v not in f]])
# All-good W contracted B5/B6 necessities; don't impose on possible W8.
for w in W:
 zz=[];mm=[]
 for a,b in C([v for v in V if v!=w],2):
  zz.append(AND([n(w,a),n(w,b),-h(a,b)]));mm.append(AND([n(w,a),n(w,b),-e(a,b)]))
 card(zz,1,'equals',-DG[w,11]);card(mm,1,'equals',-DG[w,11])
 card(zz,3,'atmost',-DG[w,14]);card(mm,2,'atleast',-DG[w,14])
 # Tight B links exact count9/12 (degree8 has tetra B4 all six true tight).
 ls=[L[w,f]for f in P[2]if w not in f]
 card(ls,9,'equals',-DG[w,11]);card(ls,12,'equals',-DG[w,14])
 if BOUNDS[ci]>0:card(ls,6,'equals',-DG[w,8])
 # at least two genuine disjoint missing pairs among B6; redundant cardinal 
 pairs=list(C([v for v in V if v!=w],2))
 for i,f in enumerate(pairs):
  for j in range(i):
   g0=pairs[j]
   if not(set(f)&set(g0)):continue
   other=[mm[k]for k,q in enumerate(pairs)if k not in (i,j)and(not(set(q)&set(f))or not(set(q)&set(g0)))]
   add([-DG[w,14],-mm[i],-mm[j],*other])
# cap and actual no-safe necessary constraints
for t in P[3]:
 a=A[t];z=T[t];es=[E[f]for f in C(t,2)]
 for p,q in C(es,2):add([-a,p,q])
 add([-z,a]);add([z,-a,*[-x for x in es]])
for J in P[5]:
 add([A[t]for t in C(J,3)]);add([-T[t]for t in C(J,3)])
for f in P[2]:
 out=[v for v in V if v not in f];rep=[A[tuple(sorted((*f,v)))]for v in out]
 card(rep,3,'atmost',E[f])
 for a,b in C(out,2):add([E[f],-A[tuple(sorted((*f,a)))],-A[tuple(sorted((*f,b)))],e(a,b)])
 for r in C(out,3):
  pre=[E[f],*[-A[tuple(sorted((*f,v)))]for v in r]]
  add(pre+[T[r]])
  for v in f:add(pre+[Q[tuple(sorted((*r,v)))]])
 bb={v:AND([-e(v,f[0]),-e(v,f[1])])for v in out}
 card(list(bb.values()),5,'atmost')
 for r in C(out,3):add([A[r],*[-bb[v]for v in r]])

# Every actual exterior-degree-eight realization uses a screened local state,
# modulo permutation of its fresh exterior labels.
from itertools import permutations as PERM
W8_BANK={"2":[],"6":[],"10":[],"16":[[5,7,[3,5,2,4],[1,8,6,7],["remains",30,[[6,7],[7,8]]]],[5,7,[3,5,2,10],[1,8,6,7],["remains",26,[[6,7],[7,8]]]]],"17":[],"19":[[5,7,[3,6,8,1],[10,2,5,7],["remains",26,[[2,7],[5,7]]]]],"21":[],"24":[],"25":[],"29":[],"30":[[4,6,[3,0,7,10],[11,8,4,6],["remains",26,[[4,6],[6,8]]]]],"39":[[5,7,[3,6,1,10],[11,8,4,7],["remains",26,[[4,7],[7,8]]]]],"40":[],"41":[],"42":[],"43":[[6,8,[3,6,1,10],[11,0,7,8],["remains",26,[[0,8],[7,8]]]]],"44":[],"45":[],"47":[],"49":[[2,4,[0,4,3,10],[11,6,1,5],["remains",26,[[1,5],[5,6]]]],[4,6,[3,0,7,10],[11,8,5,6],["remains",26,[[5,6],[6,8]]]]],"52":[[5,7,[3,6,2,10],[11,8,5,7],["remains",26,[[5,7],[7,8]]]]],"53":[[6,8,[3,6,2,4],[10,0,7,8],["remains",30,[[0,8],[7,8]]]],[6,8,[3,6,2,10],[11,0,7,8],["remains",26,[[0,8],[7,8]]]]],"63":[],"64":[],"68":[],"69":[],"70":[],"71":[],"72":[],"73":[],"74":[[4,6,[5,6,2,10],[11,8,0,7],["remains",26,[[0,7],[7,8]]]],[6,8,[2,5,3,10],[11,1,7,8],["remains",26,[[1,8],[7,8]]]]],"75":[[6,8,[2,7,1,10],[11,3,5,8],["remains",26,[[3,8],[5,8]]]]],"76":[[0,7,[2,1,7,10],[11,8,0,3],["remains",26,[[0,3],[3,8]]]]],"77":[[0,7,[2,0,8,10],[11,7,1,3],["remains",26,[[1,3],[3,7]]]]],"78":[],"79":[],"80":[],"81":[],"82":[],"83":[],"84":[[4,6,[6,5,3,4],[10,8,0,7],["remains",27,[[0,7],[7,8]]]],[4,6,[6,5,3,10],[11,8,0,7],["remains",26,[[0,7],[7,8]]]],[6,8,[3,6,2,4],[10,1,7,8],["remains",27,[[1,8],[7,8]]]],[6,8,[3,6,2,10],[11,1,7,8],["remains",26,[[1,8],[7,8]]]]],"85":[[1,8,[1,0,3,10],[11,8,4,2],["remains",26,[[2,4],[2,8]]]],[6,8,[3,7,1,10],[11,2,6,8],["remains",26,[[2,8],[6,8]]]]],"86":[],"87":[],"89":[],"90":[],"93":[[2,4,[0,1,6,10],[11,7,4,5],["remains",26,[[4,5],[5,7]]]]],"94":[[1,8,[1,0,3,10],[11,8,4,2],["remains",26,[[2,4],[2,8]]]],[2,4,[0,1,6,10],[11,7,4,5],["remains",26,[[4,5],[5,7]]]]],"95":[[2,4,[0,1,6,10],[11,7,4,5],["remains",26,[[4,5],[5,7]]]]],"97":[],"98":[[3,5,[5,0,7,10],[11,8,1,6],["remains",26,[[1,6],[6,8]]]],[5,7,[7,5,3,10],[11,2,6,8],["remains",26,[[2,8],[6,8]]]]],"99":[[3,5,[5,0,7,10],[11,8,1,6],["remains",26,[[1,6],[6,8]]]]],"100":[],"101":[],"102":[[3,5,[4,5,3,10],[11,7,0,6],["remains",26,[[0,6],[6,7]]]],[5,7,[3,4,8,10],[11,2,6,7],["remains",26,[[2,7],[6,7]]]]],"103":[[1,8,[1,0,3,10],[11,8,4,2],["remains",26,[[2,4],[2,8]]]],[6,8,[3,7,1,10],[11,2,6,8],["remains",26,[[2,8],[6,8]]]]],"104":[],"105":[[1,8,[1,0,3,10],[11,8,4,2],["remains",26,[[2,4],[2,8]]]],[3,5,[5,4,3,10],[11,7,0,6],["remains",26,[[0,6],[6,7]]]],[5,7,[3,5,8,10],[11,1,6,7],["remains",26,[[1,7],[6,7]]]],[6,8,[3,7,1,10],[11,2,5,8],["remains",26,[[2,8],[5,8]]]]],"106":[[5,7,[3,6,8,0],[10,2,5,7],["remains",30,[[2,7],[5,7]]]],[5,7,[3,6,8,10],[11,2,5,7],["remains",26,[[2,7],[5,7]]]],[6,8,[3,7,2,4],[10,1,6,8],["remains",30,[[1,8],[6,8]]]],[6,8,[3,7,2,10],[11,1,6,8],["remains",26,[[1,8],[6,8]]]]],"107":[[1,3,[0,1,5,10],[11,6,2,4],["remains",26,[[2,4],[4,6]]]],[1,8,[1,0,3,10],[11,8,4,2],["remains",26,[[2,4],[2,8]]]],[3,5,[5,0,7,10],[11,3,4,6],["remains",26,[[3,6],[4,6]]]],[6,8,[3,7,1,10],[11,2,5,8],["remains",26,[[2,8],[5,8]]]]],"108":[[1,3,[0,1,5,10],[11,6,2,4],["remains",26,[[2,4],[4,6]]]],[6,8,[3,7,2,10],[11,1,6,8],["remains",26,[[1,8],[6,8]]]]],"109":[[1,3,[0,1,5,10],[11,6,2,4],["remains",26,[[2,4],[4,6]]]],[3,5,[5,0,7,10],[11,8,4,6],["remains",26,[[4,6],[6,8]]]]],"110":[],"111":[]}
W8_BANK={int(k):v for k,v in W8_BANK.items()}
if BOUNDS[ci]>0:
 for w in W:
  zs=[]
  for i,j,AA,BB,info in W8_BANK[ci]:
   used=sorted({v for v in AA+BB if v>=10})
   for imgs in PERM([v for v in W if v!=w],len(used)):
    mp=dict(zip(used,imgs));a0=[mp.get(v,v)for v in AA];b0=[mp.get(v,v)for v in BB]
    z=new();zs.append(z);add([-z,DG[w,8]])
    for v in a0:add([-z,h(w,v)])
    for v in b0:add([-z,n(w,v)])
    for v in V:
     if v!=w and v not in a0 and v not in b0:add([-z,-e(w,v)])
    add([-z,T[tuple(sorted(a0[:3]))]])
    for k in range(4):
     for p in C([b0[l]for l in range(4)if k!=l],2):add([-z,Q[tuple(sorted((w,a0[k],*p)))]] )
  add([-DG[w,8],*zs])


COL_BANK=json.loads("[{\"id\":2,\"a\":3,\"virtual\":[0,1],\"val\":4,\"c\":{\"0\":0,\"1\":0,\"2\":1,\"4\":1,\"5\":1,\"6\":0,\"7\":0,\"8\":0},\"B\":[3,4],\"m\":[2,0],\"kappa\":2,\"dn\":1,\"nA\":8,\"nB\":7,\"valid\":true,\"tri\":[[[0,1,2],[1,0,0],0,true],[[0,1,5],[1,0,0],0,true],[[0,5,6],[1,0,1],1,true],[[2,5,6],[0,0,1],0,false],[[2,6,7],[0,1,1],1,true],[[2,7,8],[0,1,1],1,true],[[0,2,8],[1,0,1],1,true]]},{\"id\":16,\"a\":3,\"virtual\":[0,1],\"val\":4,\"c\":{\"0\":0,\"1\":0,\"2\":1,\"4\":1,\"5\":1,\"6\":0,\"7\":0,\"8\":0},\"B\":[3,4],\"m\":[2,0],\"kappa\":2,\"dn\":1,\"nA\":8,\"nB\":7,\"valid\":true,\"tri\":[[[0,1,2],[1,0,0],0,true],[[0,1,5],[1,0,0],0,true],[[0,5,6],[1,0,1],1,true],[[5,6,7],[0,1,1],1,true],[[2,5,7],[0,0,1],0,false],[[2,7,8],[0,1,1],1,true],[[0,2,8],[1,0,1],1,true]]}]")
if ci in (2,16):
 R=next(x for x in COL_BANK if x['id']==ci);a=R['a'];ve=tuple(R['virtual']);CV=[v for v in V if v!=a];CL={v:new()for v in CV}
 for k,z in R['c'].items():add([CL[int(k)]if z else -CL[int(k)]])
 card([-CL[v]for v in CV],8,'equals')
 for f in C(CV,2):
  x,y=f;u,v=CL[x],CL[y];h0,n0=H[f],N[f]
  if f==ve:
   add([n0]);add([-u,v]);add([u,-v])
  else:
   add([-h0,-u,v]);add([-h0,u,-v]);add([-n0,u,v]);add([-n0,-u,-v])
 # Exact color-class edge budgets from cap cover.
 XA=[AND([E[f],-CL[f[0]],-CL[f[1]]])for f in C(CV,2)]
 XB=[AND([E[f],CL[f[0]],CL[f[1]]])for f in C(CV,2)]
 card(XA,20,'atmost');card(XB,16,'atmost')
 for f in C(CV,2):
  for z,w in C([v for v in CV if v not in f],2):
   q=[E[f],-A[tuple(sorted((*f,z)))],-A[tuple(sorted((*f,w)))]]
   add(q+[CL[v]for v in (*f,z,w)]);add(q+[-CL[v]for v in (*f,z,w)])
 # An all-good vertex not a-neighbor must have ≥6 genuine same-color tight neighbors;
 # virtual e has closed support U, so all local completions avoid e and a.
 for w in W:card([h(w,v)for v in V if v!=w],6,'atleast',e(w,a))

sels=[]
for st in result:
 z=new();sels.append(z)
 for x in [H[tuple(e)]for e in st['H']]+[N[tuple(e)]for e in st['N']]+[Q[tuple(q)]for q in st['Q']]:add([-z,x])
add(sels)
assert (top,nc,occ)==(REC['base_vars'],REC['base_clauses'],REC['literal_occurrences'])
assert hh.hexdigest()==REC['body_sha256'] and hf.hexdigest()==REC['full_sha256']
assert set(SAVE)==want
print('ORIGINAL_CNF',ci,top,nc,occ,hh.hexdigest(),hf.hexdigest(),len(want),flush=True)
C0=[]
for i,c in REC['mapped_core']:
 assert sorted(c)==sorted(SAVE[i]),(i,c,SAVE[i]);C0.append(c)
class ROOT_WATCH:
 def __init__(self,clauses):
  self.cl=[];self.W=collections.defaultdict(list);self.val={};self.trail=[];self.head=0;self.empty=False
  for c in clauses:self.add(c)
 def state(self,x):
  y=self.val.get(abs(x),0)
  return 0 if not y else (1 if y==x else -1)
 def put(self,x):
  st=self.state(x)
  if st:return st==1
  self.val[abs(x)]=x;self.trail.append(x);return True
 def prop(self):
  while self.head<len(self.trail):
   x=-self.trail[self.head];self.head+=1;L=self.W[x];i=0
   while i<len(L):
    k=L[i];c=self.cl[k]
    if c[0]!=x:
     assert c[1]==x;c[0],c[1]=c[1],c[0]
    y=c[1]
    if self.state(y)==1:i+=1;continue
    found=False
    for j in range(2,len(c)):
     if self.state(c[j])!=-1:
      z=c[j];c[0],c[j]=z,x;L[i]=L[-1];L.pop();self.W[z].append(k);found=True;break
    if found:continue
    if self.state(y)==-1 or not self.put(y):return True
    i+=1
  return False
 def add(self,c):
  if self.empty:return
  c=list(dict.fromkeys(c))
  if any(-x in c for x in c):return
  if any(self.state(x)==1 for x in c):return
  c=[x for x in c if self.state(x)==0]
  if not c:self.empty=True;return
  if len(c)==1:
   if not self.put(c[0]) or self.prop():self.empty=True
   return
  k=len(self.cl);self.cl.append(c);self.W[c[0]].append(k);self.W[c[1]].append(k)
 def conflict(self,ass):
  if self.empty:return True
  assert self.head==len(self.trail)
  n=len(self.trail);res=False
  for x in ass:
   if not self.put(x):res=True;break
  if not res:res=self.prop()
  for x in self.trail[n:]:del self.val[abs(x)]
  del self.trail[n:];self.head=n
  return res

U=ROOT_WATCH(C0);assert len(C0)==MAN['core_clauses'] and len(REC['rup'])==MAN['rup_steps'] and REC['rup'][-1]==[]
for j,c in enumerate(REC['rup']):
 assert U.conflict([-x for x in c]),('RUP failed',j,c);U.add(c)
print('INDEPENDENT_RUP_VERIFIED',ci,len(C0),len(REC['rup']),flush=True)
