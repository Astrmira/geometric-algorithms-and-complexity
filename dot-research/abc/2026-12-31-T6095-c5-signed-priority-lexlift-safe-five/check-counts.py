from pathlib import Path
import json,math,itertools
D=Path(__file__).resolve().parent
A=json.loads((D/'dp-result.json').read_text());B=[list(map(int,s.split()))for s in (D/'brute.txt').read_text().splitlines()]
assert len(A)==len(B)==13
for a,b in zip(A,B):
 n,c,m,f=b
 assert n==a['n'] and c==a['catalan']==math.comb(2*(n-2),n-2)//(n-1)
 assert m==a['min_independent_five']
 E={tuple(e)for e in a['attaining_edges']}
 assert len(E)==2*n-3 and all(not(i<j<k<l or j<i<l<k)for (i,k),(j,l)in itertools.combinations(sorted(E),2))
 assert sum(not any(i in q and j in q for i,j in E)for q in itertools.combinations(range(n),5))==m
 assert a['signatures']<=c and a['products']<=c and f>0
assert [a['min_independent_five']for a in A[-3:]]==[1,6,21]
print(json.dumps({'triangulations_13_15':[b[1]for b in B[-3:]],'min_independent_5':[b[2]for b in B[-3:]],'num_attainers':[b[3]for b in B[-3:]],'all_tables_agree':True},sort_keys=True))
