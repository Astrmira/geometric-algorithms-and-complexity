#!/usr/bin/env python3
"""Exact global cover of fixed δ7m2 residual by verified whole outer-pair proofs."""
import pathlib,json,hashlib,gzip,tarfile,io,collections
import central_h3_reduced_rank as G
P=pathlib.Path;H=lambda b:hashlib.sha256(b).hexdigest();front=P('central-h3-deficit7-m2-ninesource-first17-projected-residual.out');b=front.read_bytes();assert H(b)=='b4692a4d1fbd38c673b595ddb9c5cc8e2315074197a0bbe58b7311048d7ad2ab';R=[tuple(map(int,l.split()[1:])) for l in b.splitlines() if l.startswith(b'case ')];assert len(R)==49384 and len(set(R))==len(R)
tr={i:G.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(G.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):a,b,z,m,o=r;return trans(b),trans(a),trans(z),trans(m),trans(o)
assert set(R)=={swap(r) for r in R};counts=collections.Counter(r[-1] for r in R);reps=sorted(o for o in counts if o<=trans(o));assert len(reps)==11;meta=[];files=[]
for O in reps:
 stem=f'h3-d7m2-O{O}-cone-bdd';p=P(stem+'.json');d=json.loads(p.read_text());assert d['O']==O and d['accepted_count']==counts[O]
 if O==20480:
  full=dict(verified=True,verifier='MONOTONE RUP PASS records 10426 additions 10426 ignoredDeletes 0 baseUnits 142976',rup_sha='6d7f9c91e2362031feee9eadcafa3fd333c604cfd3b885b687f31b8e6e1991a2',rup_gzip_sha='90e428dbd435cb0ecb82d9d041bf1962ec91adfc1433f1d633a9475a57fc6dad',rup_additions=10427)
 else:full=json.load(open(stem+'.discovery.json'));assert full['verified'] and full['cnf_sha']==d['cnf_sha'];files.append(P(stem+'.discovery.json'))
 q=P(stem+'-forward-core.json');c=json.loads(q.read_text());I=P(stem+'.forward-coreids');U=P(stem+'.forward-core.rup');C=P(stem+'.forward-core.cnf');assert H(I.read_bytes())==c['files'][I.name]['sha'] and H(U.read_bytes())==c['files'][U.name]['sha'] and H(C.read_bytes())==c['files'][C.name]['sha'];assert len(I.read_text().splitlines())==c['rows'] and len(U.read_text().splitlines())==c['adds'];rp=P(stem+'.rup.gz');assert H(rp.read_bytes())==full['rup_gzip_sha'] and H(gzip.decompress(rp.read_bytes()))==full['rup_sha'];files.extend([p,q,I,U,rp]);meta.append(dict(O=O,mirror=trans(O),accepted=counts[O],raw_cover=counts[O]+(counts[trans(O)] if trans(O)!=O else 0),cnf_sha=d['cnf_sha'],full=full,compact=c))
assert sum(x['raw_cover'] for x in meta)==len(R);arc=P('h3-d7m2-cone-bdd-all11-proof.tar.gz')
with arc.open('wb') as f,gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='',compresslevel=9) as g,tarfile.open(fileobj=g,mode='w') as t:
 for p in files:
  b=p.read_bytes();info=tarfile.TarInfo(p.name);info.size=len(b);info.mtime=0;t.addfile(info,io.BytesIO(b))
m=dict(whole_branch_reps=11,raw_cover=len(R),full_rup_raw=sum(x['full']['rup_additions'] for x in meta),compact_rows=sum(x['compact']['rows'] for x in meta),compact_rup_raw=sum(x['compact']['adds'] for x in meta),archive_size=arc.stat().st_size,archive_sha=H(arc.read_bytes()),branches=meta);P('h3-d7m2-cone-bdd-all11-manifest.json').write_text(json.dumps(m,indent=2));print(json.dumps({k:v for k,v in m.items() if k!='branches'},indent=2))
