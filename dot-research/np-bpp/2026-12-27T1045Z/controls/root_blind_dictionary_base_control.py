"""Independent control on two actual native BASE inventories.
The full-coset extension check is algebraic only, not a simulated lift.
"""
import collections,json

def kernel(rows,n):
    p={}
    for r in rows:
        x=sum(1<<v for v in r)
        while x:
            b=x.bit_length()-1
            if b in p:x^=p[b]
            else:p[b]=x;break
    B=[]
    for f in range(n):
        if f in p:continue
        x=1<<f
        for j,v in sorted(p.items()):
            if (x&v).bit_count()%2:x|=1<<j
        assert all(sum(x>>v&1 for v in r)%2==0 for r in rows)
        B.append(x)
    return [sum(((x>>i)&1)<<j for j,x in enumerate(B)) for i in range(n)],len(B)

def stabilizer(D):
    f=min(D)
    return sorted(t for t in (f^x for x in D) if all((t^x) in D for x in D))

def run(name):
    a=json.load(open('graph_3741_native_'+name+'_raw.json')); n=a['n']; rows=a['rows']
    F,d=kernel(rows,n); D=set(F); T=stabilizer(D);assert T==[0]
    R=set(tuple(sorted(F[v] for v in r)) for r in rows)
    degree=collections.Counter(v for r in R for v in set(r))
    choose=({v for v in D if degree[v]==1} if name=='high' else {v for v in D if degree[v]==max(degree.values())})
    x=[int(f in choose) for f in F]
    assert all(sum(x[v] for v in r)==1 for r in rows) and sum(x)==n//3
    assert all((sum(x[v] for v in r)&1)==1 for r in rows)
    extensions=[]
    for e in [1,2]:
        Dext={f|(z<<d) for f in D for z in range(1<<e)}
        Text=stabilizer(Dext)
        assert Text==[z<<d for z in range(1<<e)]
        extensions.append(dict(extra=e,forms=len(Dext),stabilizer_size=len(Text)))
    return dict(name=name,n=n,dimension=d,distinct_forms=len(D),base_stabilizer_size=len(T),actual_distinct_rows=len(R),chosen_classes=len(choose),physical_selected=sum(x),original_row_checks=len(rows),abstract_full_coset_checks=extensions)
print(json.dumps([run(x) for x in ('low','high')],indent=1))
