#!/usr/bin/env python3
from pathlib import Path
import sys,hashlib,json,runpy
assert __debug__
p=Path(sys.argv[1]);M=json.loads(p.read_bytes());assert M['format']=='C4 class4 order117 exact one-sided boundary local algebraic optimum and halfbox v1'
def rd(r):
 assert Path(r['file']).name==r['file'];d=(p.parent/r['file']).read_bytes();assert len(d)==r['bytes'] and hashlib.sha256(d).hexdigest()==r['sha256'];return d
def read(r):return json.loads(rd(r))
def code(r):rd(r);return runpy.run_path(str(p.parent/r['file']))
stock=read(M['stock']);PK=read(M['root']);PK['inverse']=[]
for r in M['inverse_parts']:PK['inverse'].extend(read(r))
a=code(M['kkt_checker']);a['verify_boundary'](PK,stock)
b=code(M['halfbox_checker']);b['verify_halfbox'](read(M['halfbox']),stock)
w=code(M['witness_checker']);assert w['boundary_witness'](PK,stock)==read(M['actual_chart_witness'])
print('COMPLETE SCOPED BOUNDARY ROOT AND HALFBOX MATCH; no claim of full chart117 or global lower.')
