"""Exact rank-metric character and random-slice acquisition checks on fixed source."""
from pathlib import Path
import runpy,contextlib,io,json
from fractions import Fraction
from collections import Counter
with contextlib.redirect_stdout(io.StringIO()):
 d=runpy.run_path(str(Path(__file__).with_name('verify-wedge-quotient.py')))
beta,q,rank,Ms,characters=[d[k] for k in ['beta','q','rank','Ms','characters']]
cnt=Counter()
for u in range(1<<beta):
 rows=[0]*q
 for i,M in enumerate(Ms):rows[i]=sum(((M[j]&u).bit_count()%2)<<j for j in range(beta))
 cnt[rank(rows)]+=1
bound={}
for k in [1,2,3]:
 bound[str(k)]=str(sum((Fraction(z,1<<(2*beta)))**k for z in characters[1:]))
print(json.dumps(dict(beta=beta,q=q,actual_single_u_slice_rank_histogram=dict(sorted(cnt.items())),single_u_full_rank_fraction=str(Fraction(cnt[q],1<<beta)),union_bounds=bound)))
