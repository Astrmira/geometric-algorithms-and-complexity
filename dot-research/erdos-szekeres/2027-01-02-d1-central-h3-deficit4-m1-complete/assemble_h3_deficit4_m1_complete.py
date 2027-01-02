#!/usr/bin/env python3
"""Assemble immutable all-case metadata and complete additions-only proof archive."""
import pathlib,json,hashlib,gzip,tarfile,glob,collections,io
P=pathlib.Path;H=lambda b:hashlib.sha256(b).hexdigest()
import central_h3_reduced_rank as G
front=P('central-h3-deficit4-combined-core-residual.out')
assert H(front.read_bytes())=='0855465eecce9631eb18741cc68aa5c56e97361accf13c9ba1168673d596ff27'
rows=[tuple(map(int,l.split()[1:])) for l in front.read_text().splitlines() if l.startswith('case ')]
assert len(rows)==22533
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(rows)=={swap(r) for r in rows}
cases=sorted(r for r in rows if r<=swap(r) and r[4].bit_count()==1);assert len(cases)==543
res=list(range(543))
R={}
for f in glob.glob('h3-d4m1-stream-*.json'):
 lo,hi=map(int,P(f).stem.split('-')[-2:]);rows=json.load(open(f))
 assert [x['id'] for x in rows]==res[lo:hi] and len(rows)==hi-lo
 for a in rows:
  i=a['id'];assert i not in R and a['case']==list(cases[i]) and a['status'] in ('UNSAT','BCP')
  assert a['reason_verifier'].startswith(('REDUCTION VERIFIED','BCP VERIFIED'))
  R[i]=a
assert set(R)==set(res)
A=[R[i] for i in res]
out=P('h3-d4m1-branches-complete.json');out.write_text(json.dumps(A,separators=(',',':')))
name='h3-d4m1-all-branch-proofs.tar.gz'
with open(name,'wb') as f,gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='',compresslevel=9) as g,tarfile.open(fileobj=g,mode='w') as t:
 for i in res:
  a=R[i]
  if a['status']=='BCP':continue
  n=f'h3-d4m1-case-{i}.rup.gz';raw=P(n).read_bytes();assert H(raw)==a['gzip_sha'] and len(raw)==a['gzip_size']
  z=gzip.decompress(raw);assert H(z)==a['rup_sha'] and len(z.splitlines())==a['rup_additions']
  assert a['rup_verifier'].startswith(('MONOTONE RUP PASS','BASE UP PASS'))
  q=tarfile.TarInfo(n);q.size=len(raw);q.mtime=0;t.addfile(q,io.BytesIO(raw))
report=dict(branches=len(A),statuses=dict(collections.Counter(a['status'] for a in A)),units=sum(a['units_count'] for a in A),unit_bytes=sum(a['unit_bytes'] for a in A),rup_additions=sum(a.get('rup_additions',0) for a in A),rup_gzip_sum=sum(a.get('gzip_size',0) for a in A),raw_drat_gzip_sum=sum(a.get('drat_gzip_size',0) for a in A),metadata_size=out.stat().st_size,metadata_sha=H(out.read_bytes()),archive_size=P(name).stat().st_size,archive_sha=H(P(name).read_bytes()))
P('h3-d4m1-complete-report.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
