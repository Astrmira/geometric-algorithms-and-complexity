"""One independently predeclared Hall-all-three pseudoforest at fixed B6.
Same L5 tree DP, only the selected successor forest rule changes."""
import pathlib,glob,json
p=pathlib.Path('../../2026-12-27T1056Z/controls')
src=(p/'root_q2003_critical_forest_fixed_continuation.py').read_text().split('first=json.load(',1)[0]
# The code's only glob at initialization must refer to the same frozen recipe.
src=src.replace("glob.glob('*Q2003*recipe*json')","glob.glob('../../2026-12-27T1056Z/controls/*Q2003*recipe*json')")
old='''    for i,row in enumerate(rows):
        if cnt[i]==0:
            for v,b in row:binc[v]+=1
        if cnt[i]!=1:continue
        crit+=1;o=next(v for v,b in row if w[v]==b);heads=sorted(v for v,b in row if w[v]!=b)
        v=next((v for v in heads if f(o)!=f(v)),heads[0]);out[o]+=1
        if union(o,v):adj[o].append(v);adj[v].append(o)
        else:beta+=1'''
new='''    import sys
    sys.setrecursionlimit(100000)
    ids=[i for i,c in enumerate(cnt) if c==1]
    G={i:sorted(v for v,b in rows[i]) for i in ids}
    mr={};mv={}; rounds=0
    while True:
        dist={i:0 for i in ids if i not in mr};q=collections.deque(dist);found=False
        while q:
            i=q.popleft()
            for v in G[i]:
                j=mv.get(v)
                if j is None:found=True
                elif j not in dist:dist[j]=dist[i]+1;q.append(j)
        if not found:break
        seen=set()
        def dfs(i):
            if i in seen:return False
            seen.add(i)
            for v in G[i]:
                j=mv.get(v)
                if j is None or (dist.get(j,-1)==dist[i]+1 and dfs(j)):
                    mr[i]=v;mv[v]=i;return True
            return False
        z=sum(dfs(i) for i in ids if i not in mr)
        if z==0:break
        rounds+=1
    assert len(mr)==len(ids) and len(set(mr.values()))==len(ids)
    for i,row in enumerate(rows):
        if cnt[i]==0:
            for v,b in row:binc[v]+=1
        if cnt[i]!=1:continue
        crit+=1;o=next(v for v,b in row if w[v]==b);heads=sorted(v for v,b in row if w[v]!=b)
        v=mr[i] if mr[i]!=o else heads[0];out[o]+=1
        if union(o,v):adj[o].append(v);adj[v].append(o)
        else:beta+=1'''
assert src.count(old)==1
src=src.replace(old,new)
ns={'__name__':'fixed_hall_step'};exec(compile(src,'fixed_hall_step','exec'),ns)
w=json.load(open(p/'root-Q2003-fixed-two-method-plateau-B6-20261227.json'))['word']
r=ns['step'](w);print(json.dumps(r))
