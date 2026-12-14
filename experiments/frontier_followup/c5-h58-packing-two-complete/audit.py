from itertools import combinations,product
from pathlib import Path
V=set(range(8))
D=[(i,j) for off in (0,4) for i,j in combinations(range(off,off+4),2)
   if (i,j)!=(off,off+1)]
P=((0,1,2,3),(1,0,2,3),(0,1,3,2),(1,0,3,2))
def good(C):
    g=[set() for _ in V]
    for i,j in D+C:
        g[i].add(j);g[j].add(i)
    if any(len(x & (set(range(4,8)) if i<4 else set(range(4))))>2
           for i,x in enumerate(g)):return False
    sat=set();forced={};must={}
    for i,j in combinations(V,2):
        u=g[i]&g[j];e=j in g[i];d=[len(g[z]&u) for z in u]
        if len(u)>5 or max(d,default=0)>1 or (len(u)==5 and sum(d)>2) or (e and any(d)):return False
        if not e:continue
        q=frozenset(x for x in V-{i,j} if len(g[x]&u)>=2);v=frozenset((i,j))
        if len(q)>3:return False
        if len(q)==3:
            if q in sat or any(g[x]&q for x in q):return False
            sat.add(q)
        forced[v]=q
        if len(q)==2:
            a,b=q
            if a not in g[b]:continue
            if (q in must and must[q]!=v) or (v in must and must[v]!=q):return False
            must[q]=v;must[v]=q
    return all(forced.get(v,set())<=q for v,q in must.items())
Z=list(product(range(4),range(4,8)))
for e,f in [(7,'seven.txt')]:
    actual=[]
    for c in combinations(Z,e):
        C=list(c)
        if not good(C):continue
        canon=min(sum(1<<(4*(b[j-4] if tr else a[i])+(a[i] if tr else b[j-4])) for i,j in C)
                  for a,b,tr in product(P,P,(0,1)))
        actual.append(canon)
    keys=set(actual)
    out={}
    for row in Path(f).read_text().splitlines():
        p=row.split();v=dict(zip(p[::2],map(int,p[1::2])))
        assert v['join']==e and v['core'] not in out and v['hits']==0
        out[v['core']]=v
    assert keys==out.keys()
    print(e,'full_core_masks',len(actual),'orbits',len(keys),
          *(sum(v[k] for v in out.values()) for k in ('nodes','rosters','possible','edge-nodes','hits')))
rows=[]
for row in Path('residual.txt').read_text().splitlines():
    p=row.split();v=dict(zip(p[::2],map(int,p[1::2])))
    assert not v['above42'] and not v['final-safe']
    assert v['equal42']=={10:18,12:74}.get(v['R'],0)
    rows.append(v)
assert [v['R'] for v in rows]==list(range(10,17))
print('residual chart, node, pair, pair-safe, world totals:',
      *(sum(v[k] for v in rows) for k in ('charts','nodes','pairs','pair-safe','worlds')))
