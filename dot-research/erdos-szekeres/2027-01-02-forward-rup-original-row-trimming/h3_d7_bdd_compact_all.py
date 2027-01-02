#!/usr/bin/env python3
"""Forward original-row compact extraction of independently verified whole BDD branches.
No discovery solver. Exact metadata, immutable proof streams; only deterministic originals may be reclaimed after hash check."""
import pathlib,json,hashlib,gzip,tarfile,io,subprocess,sys,time,shutil
P=pathlib.Path;H=lambda b:hashlib.sha256(b).hexdigest();reps=[20480,49152,278528,163840,266240,294912,36864,540672,528384,557056,786432];front='central-h3-deficit7-m2-ninesource-first17-projected-residual.out';assert H(P(front).read_bytes())=='b4692a4d1fbd38c673b595ddb9c5cc8e2315074197a0bbe58b7311048d7ad2ab'
while True:
 pending=[];progress=False
 for O in reps:
  stem=f'h3-d7m2-O{O}-cone-bdd';meta=P(stem+'-forward-core.json');dmeta=P(stem+'.discovery.json')
  if meta.exists():continue
  pending.append(O)
  if not dmeta.exists():continue
  M=json.loads(dmeta.read_text());
  if not M.get('verified'):continue
  if shutil.disk_usage('.').free<90_000_000:print('WAIT DISK',O,shutil.disk_usage('.').free,flush=True);break
  p=P(stem+'.cnf');rp=P(stem+'.rup');I=P(stem+'.forward-coreids');R=P(stem+'.forward-core.rup');C=P(stem+'.forward-core.cnf');start=time.monotonic()
  assert H(rp.read_bytes())==M['rup_sha'];assert H(P(stem+'.rup.gz').read_bytes())==M['rup_gzip_sha'];assert H(P(stem+'.drat.gz').read_bytes())==M['drat_gzip_sha']
  if not p.exists():subprocess.run([sys.executable,'h3_d7_cone_bdd.py',str(O),front],check=True)
  raw=p.read_bytes();assert H(raw)==M['cnf_sha'];head,*rows=raw.splitlines(keepends=True);del raw
  if not (I.exists() and R.exists() and C.exists()):
   z=subprocess.run(['./rank_rup_forward_trace',str(p),str(rp),str(I),str(R)],check=True,capture_output=True,text=True);assert 'FORWARD TRACE RUP PASS' in z.stdout;print(O,z.stdout.strip(),flush=True)
   q=list(map(int,I.read_text().split()));assert sorted(set(q))==q and all(0<=i<len(rows) for i in q);C.write_bytes(b'p cnf '+head.split()[2]+b' '+str(len(q)).encode()+b'\n'+b''.join(rows[i] for i in q))
  q=list(map(int,I.read_text().split()));assert sorted(set(q))==q and all(0<=i<len(rows) for i in q);assert C.read_bytes()==b'p cnf '+head.split()[2]+b' '+str(len(q)).encode()+b'\n'+b''.join(rows[i] for i in q);del rows
  z=subprocess.run(['./rank_rup_monotone_fast',str(C),str(R)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout;M2=dict(O=O,rows=len(q),adds=len(R.read_text().splitlines()),independent=z.stdout.strip(),files={p.name:dict(size=p.stat().st_size,sha=H(p.read_bytes())) for p in (I,R,C)})
  arc=P(stem+'-forward-core.tar.gz');
  with arc.open('wb') as f,gzip.GzipFile(fileobj=f,mode='wb',mtime=0,filename='',compresslevel=9) as g,tarfile.open(fileobj=g,mode='w') as t:
   for f0 in (I,R):
    b=f0.read_bytes();x=tarfile.TarInfo(f0.name);x.size=len(b);x.mtime=0;t.addfile(x,io.BytesIO(b))
  M2['archive']=dict(size=arc.stat().st_size,sha=H(arc.read_bytes()));meta.write_text(json.dumps(M2,indent=2));assert H(p.read_bytes())==M['cnf_sha'];p.unlink();print('COMPACT VERIFIED',O,len(q),M2['adds'],M2['archive'],round(time.monotonic()-start,2),flush=True);progress=True
 if not pending:break
 if not progress:time.sleep(15)
