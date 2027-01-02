#!/usr/bin/env python3
"""Incremental five remaining whole outer representatives; no earlier six duplicates."""
from pathlib import Path as P
import json,hashlib,gzip,tarfile,io
H=lambda b:hashlib.sha256(b).hexdigest();M=json.load(open('h3-d7m2-cone-bdd-all11-manifest.json'));assert M['raw_cover']==49384 and M['whole_branch_reps']==11
already={20480,49152,163840,278528,786432,266240};R=[q for q in M['branches'] if q['O'] not in already];assert len(R)==5 and sum(q['raw_cover'] for q in R)==30490;F=[]
for q in R:
 s=f"h3-d7m2-O{q['O']}-cone-bdd";F.extend(P(s+x) for x in ('.json','.discovery.json','-forward-core.json','.forward-coreids','.forward-core.rup','.rup.gz'))
arc=P('h3-d7m2-cone-bdd-incremental-five-proof.tar.gz')
with arc.open('wb') as f,gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='',compresslevel=9) as g,tarfile.open(fileobj=g,mode='w') as t:
 for p in F:
  b=p.read_bytes();i=tarfile.TarInfo(p.name);i.size=len(b);i.mtime=0;t.addfile(i,io.BytesIO(b))
m=dict(representatives=5,raw_cover=30490,previous_raw_cover=18894,total_fixed_raw=49384,compact_rows=sum(q['compact']['rows'] for q in R),compact_rup_raw=sum(q['compact']['adds'] for q in R),full_rup_raw=sum(q['full']['rup_additions'] for q in R),archive_size=arc.stat().st_size,archive_sha=H(arc.read_bytes()),branches=R);P('h3-d7m2-cone-bdd-incremental-five-manifest.json').write_text(json.dumps(m,indent=2));print(json.dumps({k:v for k,v in m.items() if k!='branches'},indent=2))
