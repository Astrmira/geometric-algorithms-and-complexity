#!/usr/bin/env python3
"""Deterministic compact original-index packet (after independent check)."""
import pathlib,json,hashlib,gzip,tarfile,io,sys
P=pathlib.Path;H=lambda b:hashlib.sha256(b).hexdigest()
d=4;m=int(sys.argv[1]);assert m in (2,3,4);name=f'h3-d4m{m}-jointgroup-32';cat=json.load(open(name+'-catalogue.json'));groups=cat['groups'];assert cat['mirrors']=={2:2454,3:4764,4:3506}[m]
assert sorted(i for g in groups for i in g)==list(range(cat['mirrors']))
R=[];files=[]
for i,g in enumerate(groups):
 p=P(f'{name}-{i}.compact.json');b=p.read_bytes();a=json.loads(b);assert a['id']==i and a['cases']==g
 M=json.load(open(f'{name}-{i}.json'));assert a['common']==M['common'] and M['status'] in ('BCP','UNSAT')
 R.append(dict(id=i,cases=len(g),units=len(a['trace']),rows=len(a['rows']),adds=len(a['rup'].splitlines()),size=len(b),sha256=H(b)));files.append(p)
arc=P(name+'-compact-proof.tar.gz')
with arc.open('wb') as f,gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='',compresslevel=9) as g,tarfile.open(fileobj=g,mode='w') as t:
 for p,a in zip(files,R):
  b=p.read_bytes();assert H(b)==a['sha256'];q=tarfile.TarInfo(p.name);q.size=len(b);q.mtime=0;t.addfile(q,io.BytesIO(b))
meta=P(name+'-compact-manifest.json');meta.write_text(json.dumps(R,separators=(',',':')))
r=dict(d=d,m=m,groups=len(groups),mirrors=cat['mirrors'],raw_cases=cat['raw'],units=sum(a['units'] for a in R),rows=sum(a['rows'] for a in R),rup_additions=sum(a['adds'] for a in R),raw_compact_bytes=sum(a['size'] for a in R),archive_size=arc.stat().st_size,archive_sha=H(arc.read_bytes()),metadata_size=meta.stat().st_size,metadata_sha=H(meta.read_bytes()))
P(name+'-compact-report.json').write_text(json.dumps(r,indent=2));print(json.dumps(r,indent=2))
