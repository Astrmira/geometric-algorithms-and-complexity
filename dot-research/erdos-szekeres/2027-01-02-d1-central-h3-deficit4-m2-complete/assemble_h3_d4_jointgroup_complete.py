#!/usr/bin/env python3
"""Immutable full group proof archives. Verifier is h3_d56_m1_group_proof.py replay."""
import pathlib,json,hashlib,gzip,tarfile,io,sys,collections
P=pathlib.Path;H=lambda b:hashlib.sha256(b).hexdigest()
d=4;m=int(sys.argv[1]);assert m in (2,3,4);name=f'h3-d4m{m}-jointgroup-32'
cat=json.load(open(name+'-catalogue.json'));groups=cat['groups'];assert cat['mirrors']=={2:2454,3:4764,4:3506}[m]
assert sorted(i for g in groups for i in g)==list(range(cat['mirrors']))
R=[]
for i,g in enumerate(groups):
 a=json.load(open(f'{name}-{i}.json'));assert a['id']==i and a['cases']==g and a['status'] in ('UNSAT','BCP');assert a['reason_verifier'].startswith(('REDUCTION VERIFIED','BCP VERIFIED'))
 if a['status']=='UNSAT':assert a['rup_verifier'].startswith(('MONOTONE RUP PASS','BASE UP PASS'))
 R.append(a)
meta=P(name+'-complete.json');meta.write_text(json.dumps(R,separators=(',',':')))
arc=P(name+'-full-proof.tar.gz')
with arc.open('wb') as f,gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='',compresslevel=9) as g,tarfile.open(fileobj=g,mode='w') as t:
 for a in R:
  i=a['id'];mfile=P(f'{name}-{i}.json');b=mfile.read_bytes();q=tarfile.TarInfo(mfile.name);q.size=len(b);q.mtime=0;t.addfile(q,io.BytesIO(b))
  if a['status']=='BCP':continue
  p=P(f'{name}-{i}.rup.gz');b=p.read_bytes();assert len(b)==a['gzip_size'] and H(b)==a['gzip_sha'];raw=gzip.decompress(b);assert H(raw)==a['rup_sha'] and len(raw.splitlines())==a['rup_additions'];q=tarfile.TarInfo(p.name);q.size=len(b);q.mtime=0;t.addfile(q,io.BytesIO(b))
  # Retain original DRAT natively, independently hash compressed raw proof.
  z=P(f'{name}-{i}.drat.gz').read_bytes();assert H(z)==a['drat_gzip_sha'] and len(z)==a['drat_gzip_size']
r=dict(d=d,m=m,raw_cases=cat['raw'],mirrors=cat['mirrors'],groups=len(groups),statuses=dict(collections.Counter(a['status'] for a in R)),units=sum(a['units_count'] for a in R),unit_bytes=sum(a['unit_bytes'] for a in R),selector_rows=sum(a.get('selector_rows',0) for a in R),rup_additions=sum(a.get('rup_additions',0) for a in R),rup_gzip_sum=sum(a.get('gzip_size',0) for a in R),drat_gzip_sum=sum(a.get('drat_gzip_size',0) for a in R),metadata_size=meta.stat().st_size,metadata_sha=H(meta.read_bytes()),archive_size=arc.stat().st_size,archive_sha=H(arc.read_bytes()))
P(name+'-report.json').write_text(json.dumps(r,indent=2));print(json.dumps(r,indent=2))
