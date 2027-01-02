from pathlib import Path
from pysat.solvers import Solver
import argparse,time,json,sys,shutil
p=argparse.ArgumentParser();p.add_argument('cnf');p.add_argument('--solver',default='cadical195');p.add_argument('--prove',action='store_true');p.add_argument('--conflicts',type=int,default=0);p.add_argument('--batch',type=int,default=0);p.add_argument('--limit',type=float,default=0);a=p.parse_args()
P=Path(a.cnf);start=time.monotonic();proof=a.prove
with Solver(name=a.solver,with_proof=proof)as S:
 ncl=0
 with P.open()as f:
  for line in f:
   if line.startswith(('p','c')):continue
   q=list(map(int,line.split()));assert q[-1]==0;S.add_clause(q[:-1]);ncl+=1
 print('loaded',ncl,'clauses',S.nof_vars(),'variables',time.monotonic()-start,flush=True)
 if a.batch>0:
  while True:
   S.conf_budget(a.batch);res=S.solve_limited()
   print('BATCH',res,S.accum_stats(),'seconds',time.monotonic()-start,flush=True)
   if res is not None:break
 elif a.conflicts>0:S.conf_budget(a.conflicts);res=S.solve_limited()
 else:res=S.solve()
 print('RESULT',res,'stats',S.accum_stats(),'seconds',time.monotonic()-start,flush=True)
 if res is True:
  M=S.get_model();O={abs(x):x>0 for x in M};N=0
  for l in P.open():
   if l.startswith(('p','c')):continue
   q=list(map(int,l.split()))[:-1];assert any(O[abs(x)]==(x>0)for x in q);N+=1
  P.with_suffix('.model.json').write_text(json.dumps({'status':'SAT relaxation','solver':a.solver,'verified_clauses':N,'model':M,'stats':S.accum_stats()})+'\n')
  print('verified SAT assignment all clauses',N,flush=True)
 elif res is False and proof:
  import pysolvers
  f=P.with_suffix('.drat.bin');pysolvers.flushpr(S.solver.prfp);S.solver.prfile.seek(0)
  with f.open('wb')as out:shutil.copyfileobj(S.solver.prfile,out)
  print('binary proof stored',f.stat().st_size,flush=True)
