from pathlib import Path
from pysat.solvers import Solver
import time,sys
P=Path(sys.argv[1]);s=time.monotonic()
with Solver(name='glucose4',with_proof=True)as S:
 for z in P.open():
  if z.startswith(('p','c')):continue
  S.add_clause(list(map(int,z.split()))[:-1])
 S.set_phases(list(range(37826,37853)))
 print('loaded aggregate extension',S.nof_vars(),time.monotonic()-s,flush=True)
 r=S.solve();print('RESULT',r,S.accum_stats(),time.monotonic()-s,flush=True)
 if r is False:
  L=S.get_proof();q=P.with_suffix('.drup');q.write_text('\n'.join(L)+'\n');print('proof',len(L),q.stat().st_size,flush=True)
