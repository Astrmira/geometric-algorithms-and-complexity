#!/usr/bin/env python3
import pathlib,json,gzip,hashlib,time,sys,subprocess
from pysat.solvers import Solver
H=lambda x:hashlib.sha256(x).hexdigest()
front='central-h3-deficit7-m2-ninesource-first17-projected-residual.out';assert H(pathlib.Path(front).read_bytes())=='b4692a4d1fbd38c673b595ddb9c5cc8e2315074197a0bbe58b7311048d7ad2ab'
for O in map(int,sys.argv[1:]):
 stem=f'h3-d7m2-O{O}-cone-bdd';p=pathlib.Path(stem+'.cnf');meta=pathlib.Path(stem+'.discovery.json');t=time.monotonic()
 if meta.exists() and json.loads(meta.read_text()).get('verified'):continue
 subprocess.run([sys.executable,'h3_d7_cone_bdd.py',str(O),front],check=True)
 M=json.load(open(stem+'.json'));b=p.read_bytes();assert H(b)==M['cnf_sha'];C=[list(map(int,l.split()[:-1])) for l in b.splitlines()[1:]];del b
 with Solver(name='glucose4',bootstrap_with=C,with_proof=True) as s:
  s.conf_budget(50000);ans=s.solve_limited();M.update(discovery=ans,stats=s.accum_stats(),seconds=time.monotonic()-t);print('DISCOVERY',O,ans,M['stats'],flush=True)
  if ans is False:
   raw=('\n'.join(s.get_proof())+'\n').encode();rp=b''.join(l for l in raw.splitlines(keepends=True) if not l.startswith(b'd'));d=gzip.compress(raw,compresslevel=9,mtime=0);r=gzip.compress(rp,compresslevel=9,mtime=0);pathlib.Path(stem+'.drat.gz').write_bytes(d);pathlib.Path(stem+'.rup.gz').write_bytes(r);pathlib.Path(stem+'.rup').write_bytes(rp);M.update(drat_sha=H(raw),drat_gzip_sha=H(d),drat_gzip_size=len(d),rup_sha=H(rp),rup_gzip_sha=H(r),rup_gzip_size=len(r),rup_additions=len(rp.splitlines()))
  elif ans:pathlib.Path(stem+'.model.json').write_text(json.dumps(s.get_model()))
 del C
 meta.write_text(json.dumps(M,indent=2))
 if ans is False:
  q=next(iter([pathlib.Path(stem+'.rup')]))
  z=subprocess.run(['./rank_rup_monotone_fast',str(p),str(q)],check=True,capture_output=True,text=True);assert 'RUP PASS' in z.stdout or 'BASE UP PASS' in z.stdout;M.update(verified=True,verifier=z.stdout.strip());meta.write_text(json.dumps(M,indent=2));print('VERIFIED',O,z.stdout.strip(),flush=True)
