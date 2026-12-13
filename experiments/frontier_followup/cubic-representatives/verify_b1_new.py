"""Exact independent lower certificate, linked to Note 136's batch verifier."""
from collections import Counter
from itertools import combinations
from pathlib import Path
import sys

repo = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(repo/'experiments'))
from verify_exact_batches import (bits, subsets, graph, neighbors, optimum_rows,
                                  exact_representatives, split_profile)

def dodeca():
    return graph(20, [(i,(i+1)%10) for i in range(10)]
                   + [(i+10,(i+2)%10+10) for i in range(10)]
                   + [(i,i+10) for i in range(10)])

def distances(adj):
    n = len(adj); full = (1<<n)-1
    rows = []
    for i in range(n):
        r = [-1]*n; s=1<<i; seen=0; d=0
        while s:
            for j in bits(s):r[j]=d
            seen |= s
            s=neighbors(adj,s) & ~seen;d+=1
        assert seen==full
        rows.append(r)
    return rows

def automorphisms(adj):
    """Exact all-distance preservation; distance one is graph adjacency."""
    n=len(adj); ds=distances(adj)
    order=sorted(range(n),key=lambda x:(ds[0][x],x));g=[-1]*n
    answer=[]
    def visit(k,unassigned):
        if not unassigned:
            answer.append(tuple(g));return
        i=order[k]
        for j in bits(unassigned):
            if all(ds[i][a]==ds[j][g[a]] for a in order[:k]):
                g[i]=j;visit(k+1,unassigned^(1<<j))
    visit(0,(1<<n)-1)
    assert len(set(answer))==len(answer)
    for g in answer:
        assert all((adj[i]>>j&1)==(adj[g[i]]>>g[j]&1)
                   for i in range(n) for j in range(n))
    return answer

def image(S,g):
    return sum(1<<g[i] for i in bits(S))

def dodeca_cert():
    a=dodeca();full=(1<<20)-1
    assert all(v.bit_count()==3 for v in a) and len(set(a))==20
    autom=automorphisms(a);assert len(autom)==120
    independent=[I for I in range(1,full+1) if neighbors(a,I)==full^I]
    assert Counter(I.bit_count() for I in independent)=={6:10,7:280,8:5}
    count=Counter();orb=Counter(); all_q=set(); cert=[]
    pending={(I,A) for I in independent for A in subsets(I)
                if A.bit_count()==(I.bit_count()+1)//2}
    assert len(pending)==10350
    while pending:
        I,A=min(pending)
        imgs={(image(I,p),image(A,p)) for p in autom}
        assert imgs<=pending
        pending-=imgs
        table=list(optimum_rows(a,I,A))
        reps=exact_representatives(r for e,b,r in table)
        q=len(reps)
        witness=next((i,j,k) for i,j,k in combinations(table,3)
                     if not(i[2]&j[2] or i[2]&k[2] or j[2]&k[2]))
        assert all(set(reps)&r for e,b,r in table)
        count[q]+=len(imgs);orb[q]+=1;all_q.add(q)
        cert.append((I,A,len(imgs),q,tuple(e for e,b,r in witness)))
    assert count=={3:90,4:4240,5:6020}
    print('cubic20 symmetry',len(autom),'all splits',sum(count.values()),'orbits',sum(orb.values()),
          'profile',dict(sorted(count.items())),'orbit profile',dict(sorted(orb.items())))
    I,A,reps=36436,34320,(0,34320,528)
    T=list(optimum_rows(a,I,A))
    assert all(set(reps)&r for e,b,r in T)
    assert max(e.bit_count()+b for e,b,r in T)==8
    assert 8 in {I.bit_count() for I in independent}
    assert 3 in all_q
    print('witness I A reps',I,A,reps)
    print('checked pairwise-disjoint three-column witnesses by split orbit',len(cert))
    if '--full' in sys.argv:
        assert split_profile(a)==(12,{3:90,4:4240,5:6020},(36436,34320,(0,34320,528)))
        print('existing full all-split verifier also identical')


def twisted_cubic(k):
    assert k>=4 and k%2==0
    w1=4*k+7
    old_to_new={}
    for i in range(8*k):
        old_to_new[i]=i if i<=w1 else i+2
    triangle=(w1,w1+1,w1+2)
    trineigh={5:triangle[0],6:triangle[1],3:triangle[2]}
    omit=(3,0,1,2)
    edges=[]
    def add(u,v):
        assert u<4*k
        edges.append((u,trineigh[u] if v==w1 else old_to_new[v]))
    for i in range(k):
        for l in range(4):
            for r in range(4):
                if r==omit[l] or l==r==3:continue
                add(4*i+l,4*k+4*i+r)
        add(4*i+3,4*k+4*((i+1)%k)+3)
    edges.extend(combinations(triangle,2))
    return graph(8*k+2,edges),triangle

def sign(E,k):
    h=k//2
    return ((E>>(4*(k-1)+3))&1, bool(E&(6<<(4*h))))

def continual(k,esig):
    """Return one maximizer in the contiguous A for the fixed B signature."""
    h=k//2
    old={esig[0]:(0,0)}
    N=(0b1101,0b1011,0b0111)
    for i in range(h):
        new={}
        for p,(value,choice) in old.items():
            for D in range(16):
                b,c,d=bool(D&2),bool(D&4),int(bool(D&8))
                local=D.bit_count()+sum(not (D&x) for x in N)
                local+= (not(p and b and c) if i==1 else not (p or b or c))
                pair=(value+local,choice|(D<<(4*i)))
                if d not in new or pair>new[d]:new[d]=pair
        old=new
    return max((value+(not (d or esig[1])),choice) for d,(value,choice) in old.items())[1]

def check_fixed(k):
    a,tri=twisted_cubic(k);n=len(a); full=(1<<n)-1
    assert all(x.bit_count()==3 for x in a) and len(set(a))==n
    distances(a)
    assert all(a[i]>>j&1 for i,j in combinations(tri,2))
    I=(1<<(4*k))-1
    assert neighbors(a,I)==full^I
    A=sum((1 if not i%2 else 7)<<(4*i) for i in range(k))
    coords=tuple(range(0,k,2)); assert A.bit_count()==2*k
    selector=sum(1<<(4*i) for i in coords)
    E=[sum(6<<(4*i) for t,i in enumerate(coords) if j>>t&1)
           for j in range(1<<len(coords))]
    table=list(optimum_rows(a,I,A,E));assert len(table)==len(E)
    for e,v,r in table:
        code=sum(1<<(4*i) for i in coords if e>>(4*i)&6)
        assert all(d&selector==code for d in r)
    assert all(not(r&s) for (_,_,r),(_,_,s) in combinations(table,2))
    A=(1<<(2*k))-1
    signatures={(a,b):continual(k,(a,b)) for a in (0,1) for b in (0,1)}
    if k<=4:
        check_E=None
    else:
        B=I^A
        check_E=[0,B]+[z for z in subsets(B) if z.bit_count()<=1]
        h=k//2;check_E.extend(((i<<(4*(k-1)+3))|(j<<(4*h+1))) for i in (0,1) for j in (0,1))
    for e,v,r in optimum_rows(a,I,A,check_E):
        assert signatures[sign(e,k)] in r
    print('fixed-cut cubic',n,'interleaved lower',len(table),
          'contiguous generated upper',len(set(signatures.values())),
          'all completions' if check_E is None else 'boundary and unit completions')

if __name__=='__main__':
    dodeca_cert()
    for k in (4,6):check_fixed(k)
