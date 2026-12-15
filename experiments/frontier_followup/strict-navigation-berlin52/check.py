from itertools import combinations, product
from math import isqrt

pairs_delta = '565,575 -540,-390 320,565 600,-65 -100,-30 35,5 -855,-430 500,770 55,175 70,-45 955,-510 -385,-40 245,-380 65,-195 -685,675 -120,-310 -580,295 270,-30 95,240 50,-510 -260,100 220,120 -40,-170 355,210 140,-45 240,-335 105,70 -70,85 -590,-220 -250,70 10,305 155,110 575,495 -450,-580 -15,15 0,15 85,0 25,35 -75,-10 40,15 -285,310 -380,-700 780,660 -175,-420 -145,315 275,-330 340,-420 -340,545 -225,15 -10,-265 745,365 400,-480'
witness_text = '''
1-22 1-32 1-36 1-44 1-49 2-7 2-30 3-17 3-18 3-19
4-6 4-15 4-25 4-43 5-6 5-15 5-24 7-42 8-9 8-10
8-40 8-41 9-10 10-43 11-27 11-51 11-52 12-28 12-46 12-51
13-14 13-27 13-47 13-52 15-38 15-43 16-26 16-30 16-44 16-50
17-21 18-22 18-31 19-41 19-45 20-23 20-50 21-23 21-31 21-42
22-31 23-30 23-31 24-25 24-38 24-48 25-28 26-27 26-47 27-28
29-47 29-50 32-45 32-49 33-43 33-51 34-35 34-37 34-44 35-36
35-49 36-39 37-40 37-48 38-40 39-40 39-45 44-46 46-48
'''

def points():
    x = y = 0
    out = []
    for token in pairs_delta.split():
        dx,dy = map(int,token.split(','))
        x+=dx; y+=dy
        out.append((x,y))
    return out

def rows(pts,rounded=False):
    n=len(pts)
    def d(a,b):
        u=sum((x-y)**2 for x,y in zip(pts[a-1],pts[b-1]))
        return (isqrt(4*u)+1)//2 if rounded else u
    return {(a,b):frozenset(tuple(sorted((a,v))) for v in range(1,n+1)
              if v!=a and d(v,b)<d(a,b))
              for a,b in product(range(1,n+1),repeat=2) if a!=b}

def certify(family, upper):
    forced=set().union(*(r for r in family if len(r)==1))
    remaining=sorted(set(r for r in family if not r&forced),key=lambda r:(len(r),sorted(r)))
    small=[]
    for r in remaining:
        if not any(s<=r for s in small):
            small.append(r)
    masks={}
    for i,r in enumerate(small):
        for e in r:
            masks[e]=masks.get(e,0)|(1<<i)
    allowed={}
    for e,s in sorted(masks.items()):
        if not any(s|t==t and (s!=t or f<e) for f,t in masks.items()):
            allowed[e]=s
    choices=[tuple(sorted((e for e in r if e in allowed),key=lambda e:(-allowed[e].bit_count(),e))) for r in small]
    assert all(choices)
    # Each row is a bit mask of the retained candidate columns.
    col={e:i for i,e in enumerate(allowed)}
    rowbits=[sum(1<<col[e] for e in r) for r in choices]
    best=upper-len(forced)
    seen={}
    calls=0
    def rec(todo,used):
        nonlocal best,calls
        calls+=1
        if not todo:
            best=min(best,used); return
        if used>=best or seen.get(todo,best)<=used:
            return
        seen[todo]=used
        pending=[i for i in range(len(choices)) if todo>>i&1]
        pending.sort(key=lambda i:len(choices[i]))
        unions=0; low=0
        for i in pending:
            if not rowbits[i]&unions:
                unions|=rowbits[i]; low+=1
        if used+low>=best:
            return
        for e in choices[pending[0]]:
            rec(todo&~allowed[e],used+1)
    rec((1<<len(choices))-1,0)
    return len(forced),len(small),len(allowed),best,calls

ps=points()
w={tuple(map(int,x.split('-'))) for x in witness_text.split()}
rr=rows(ps)
assert len(ps)==52 and len(w)==79 and len(rr)==2652 and all(w&r for r in rr.values())
forced,nr,nc,tail,calls=certify(list(rr.values()),len(w))
assert (forced,nr,nc,tail)==(39,106,99,40)
assert rr[32,17]&w=={(1,32)} and not rows(ps,True)[32,17]&w
for sites,want in [([(-5,0),(5,0),(-3,6)],3),
                   ([(-5000,0),(5000,0),(-3000,5999)],2)]:
    target=rows(sites)
    edges=list(combinations(range(1,4),2))
    ans=min(sum(bits) for bits in product((0,1),repeat=3)
            if all(r&{e for e,k in zip(edges,bits) if k} for r in target.values()))
    assert ans==want
print('Berlin52 optimum 79; 39 forced + 40 residual; all 2652 strict pairs pass')
print(f'{nr} reduced rows, {nc} columns, {calls} exact search nodes')
print('Rounded metric rejects edge witness at 32 -> 17; tie and perturbation optima 3 -> 2')
