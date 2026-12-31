"""Optional rebind: full independent parent replay (including every pre-existing leaf).
Usage: python3 bind-parent.py SIDE/MANIFEST.json FULL_OLD_PACKET_TREE [2 or 3].
The captured historical packets need not be present for selective self-contained replay.py.
Map packet paths under FULL_OLD_PACKET_TREE by the inventory, or place concatenated, whitespace-separated base64 at FULL_OLD_PACKET_TREE / (xz_sha256 + ".b64"). No NumPy or LP solver.
"""
import sys,json,pathlib,hashlib
from replay import digest,readpacket,hole_digest
if not __debug__:raise RuntimeError('Do not run with -O')
mf=pathlib.Path(sys.argv[1]);D=mf.parent;root=pathlib.Path(sys.argv[2]);only=int(sys.argv[3]) if len(sys.argv)>3 else None
m=json.loads(mf.read_text());I=json.loads((D/'parent-source-inventory.json').read_text())
s=''.join((D/x).read_bytes().decode() for x in m['native_core_parts']);assert digest(s.encode())=='be57082a1534b04b82f53125e8d2bee0caab70561beb7763d3ddc36402e962df'
ref={2:(9894,5958,760073),3:(11814,7112,834201)}
for bank in I['classes']:
 c=bank['class']
 if only is not None and only!=c:continue
 rows={}
 for p in bank['packets']:
  h=p['xz_sha256']+'.b64'
  if (root/h).is_file():p={**p,'parts':[h]}
  for line in readpacket(root,p).splitlines():
   r=json.loads(line);assert r['path'] not in rows;rows[r['path']]=r
 prefix=s[:s.index('while True:\n line=sys.stdin.readline()',s.index('def pathok(p):'))];g={};exec(compile(prefix,'original-auditor','exec'),g)
 w,base,arcs,comps=g['class_rows'](c);parent=json.loads(readpacket(D,next(v for v in m['classes'] if v['class']==c)['parent_context']))
 assert parent['cl']==c and g['base_digest'](base)==parent['base']
 branch={p:r['branch'] for p,r in rows.items() if r['kind']=='branch'};leaves={p:r['cert'] for p,r in rows.items() if r['kind']=='leaf'}
 assert len(branch)+len(leaves)==len(rows) and all(g['pathok'](p) for p in rows)
 holes=g['CURRENT_HOLES']={};S=set();L=set();g['walk'](g['RowBank'](base),arcs,comps,{'s':str(w),'cls':c,'bank':leaves,'branches':branch},'root',S,L)
 assert set(branch)==S and set(leaves)==L
 assert (g['leaves'],g['splits'],g['terms'])==ref[c] and set(holes)==set(parent['parent_holes']) and hole_digest(holes)==parent['hole_sha']
 ancestors=set()
 for p in holes:
  while '.' in p:p=p.rsplit('.',1)[0];ancestors.add(p)
 assert {p:branch[p] for p in ancestors}==parent['parent_ancestor_branches']
 print('verified parent context binding:',c,ref[c],len(holes),parent['hole_sha'])
