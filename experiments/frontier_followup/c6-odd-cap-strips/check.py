"""Independently expand a single and double annulus in every seed."""
from pathlib import Path
from collections import Counter
import importlib.util

folder = Path(__file__).resolve().parent
mod = importlib.util.spec_from_file_location('tree_check',folder.parent/'c6-middle-cap-exact'/'check.py')
tree = importlib.util.module_from_spec(mod)
mod.loader.exec_module(tree)
labels = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

def parse(line):
    *head,raw = line.split()
    q,b,n,z,at = map(int,head)
    assert q in (19,21) and 0<=b<q-6 and 6<=at<=n-6
    m = n - int(b>0)
    assert len(raw)==6*(2*n-4)
    ff = []
    for j in range(0,len(raw),6):
        f = tuple(labels.index(x) for x in raw[j:j+3])
        ff.append((f,dict(zip(f,map(int,raw[j+3:j+6])))))
    a = 2*at-8
    bot,band,top = ff[:a],ff[a:a+12],ff[a+12:]
    assert all(max(f)<at for f,v in bot)
    assert all(min(f)>=at for f,v in top)
    base = []
    for i in range(6):
        x,y = at-6+i, at-6+(i+1)%6
        base.extend([(x,y,x+6),(y,x+6,y+6)])
    assert [f for f,v in band]==base
    def shift(xs):
        return [(tuple(i+6 for i in f),{i+6:d for i,d in v.items()}) for f,v in xs]
    load = Counter()
    for f,v in band:
        for x in f:
            load[x] += 2+v[x]
    assert all(load[x]+load[x+6]==q for x in range(at-6,at))
    tree.test(q,m,b,z,ff)
    tree.test(q,m+6,b,z+6 if z>=at else z,bot+band+shift(band+top))
    return q,b,m

if __name__=='__main__':
    rows = [parse(s) for s in (folder/'seeds.txt').read_text().splitlines()]
    for q in (19,21):
        ms = [m for t,b,m in rows if t==q]
        print('cap',q,'seeds',len(ms),'largest m',max(ms),'first complete tail',max(ms)-5)
        print('m=60, b=9: k,W =',tree.upper(q,60,9))
    print('checked witnesses:',2*len(rows))
    want = {(q,b,r) for q in (19,21) for b in range(q-6) for r in range(6)}
    assert len(rows)==len(want) and {(q,b,m%6) for q,b,m in rows}==want
