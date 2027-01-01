#!/usr/bin/env python3
import argparse,itertools,json,hashlib,time
from pathlib import Path
from pysat.formula import CNF
from pysat.solvers import Solver
def generate(n=21, extra='base'):
    I=range(n);clauses=[];groups={};nv=0
    def var():
        nonlocal nv
        nv+=1;return nv
    def add(g, c):
        clauses.append(tuple(c));groups[g]=groups.get(g,0)+1
    Y={ij:var() for ij in itertools.combinations(I,2)}
    O={ijk:var() for ijk in itertools.combinations(I,3)}
    out=[var() for _ in I]
    # One variable per endpoint pair for each relevant rank threshold.
    R={q:{ij:var() for ij in itertools.combinations(I,2)} for q in ['u2','u3','c4','c5']}
    def Ylit(i,j):
        return Y[i,j] if i<j else -Y[j,i]
    def Olit(i,j,k):
        t=[i,j,k]; inv=sum(t[x]>t[y] for x in range(3) for y in range(x+1,3))
        v=O[tuple(sorted(t))]
        return -v if inv%2 else v
    def forbid_alternation(g,t,ante=()):
        for x,y,z in itertools.combinations(t,3):
            add(g,tuple(-p for p in ante)+(-x,y,-z))
            add(g,tuple(-p for p in ante)+(x,-y,z))
    for i,j,k in itertools.combinations(I,3):
        a,b,c=Y[i,j],Y[j,k],Y[i,k]
        add('y_transitive',(-a,-b,c));add('y_transitive',(a,b,-c))
        # cup implies last edge B, since negative-negative cup forbidden;
        # negative-positive pair must be a cup.
        o=O[i,j,k]
        add('mixed_d1',(-o,b));add('mixed_d1',(a,-b,o))
    for i in I:
        rhs=[-Y[i,j] for j in range(i+1,n)]
        for l in rhs:add('cout',(-l,out[i]))
        add('cout',[-out[i]]+rhs)
    for i,j,k,l in itertools.combinations(I,4):
        t=[O[i,j,k],O[i,j,l],O[i,k,l],O[j,k,l]]
        forbid_alternation('x_signotope',t)
        # 4-point all-positive-edge cap with a negative outgoing edge
        add('b_cap_with_C',[-out[i],-Y[i,j],-Y[j,k],-Y[k,l],O[i,j,k],O[j,k,l]])
        # Rank u3 witness.
        add('u3_witness',[-O[i,j,k],-O[j,k,l],R['u3'][i,l]])
    for i,j,k in itertools.combinations(I,3):
        add('u2_witness',[-O[i,j,k],R['u2'][i,k]])
    for J in itertools.combinations(I,5):
        t=[O[J[k:k+3]] for k in range(3)]
        add('a_cup',[-x for x in t])
        add('b_all_B_cap',[-Y[i,j] for i,j in zip(J,J[1:])]+t)
        add('c4_witness',t+[R['c4'][J[0],J[-1]]])
    for J in itertools.combinations(I,6):
        t=[O[J[k:k+3]] for k in range(4)]
        add('c5_witness',t+[R['c5'][J[0],J[-1]]])
    for J in itertools.combinations(I,7):
        add('c6_forbid',[O[J[k:k+3]] for k in range(5)])
    for ij in itertools.combinations(I,2):
        add('convex7_endpoint',[-R['u2'][ij],-R['c5'][ij]])
        add('convex7_endpoint',[-R['u3'][ij],-R['c4'][ij]])
    if extra in ('y','full','om_y'):
        for J in itertools.combinations(I,4):
            for p in itertools.permutations(J):
                ant=[Ylit(i,j) for i,j in zip(p,p[1:])]
                t=[Olit(*T) for T in itertools.combinations(p,3)]
                forbid_alternation('y_signotope',t,ant)
    if extra in ('convex','full'):
        V={J:var() for J in itertools.combinations(I,4)}
        for J,v in V.items():
            ts=[O[T] for T in itertools.combinations(J,3)]
            for bits in itertools.product((False,True),repeat=4):
                c=(bits[0]==bits[1] and bits[2]==bits[3])
                add('convex4_flag',[(-o if bit else o) for o,bit in zip(ts,bits)]+[v if c else -v])
        for J in itertools.combinations(I,7):
            add('convex7_subsets',[-V[T] for T in itertools.combinations(J,4)])
    if extra in ('om','om_y','full'):
        for J in itertools.combinations(I,5):
            for p in J:
                a,b,c,d=[x for x in J if x!=p]
                t=[Olit(p,a,b),Olit(p,c,d),Olit(p,a,c),-Olit(p,b,d),Olit(p,a,d),Olit(p,b,c)]
                for signs in itertools.product((-1,1),repeat=6):
                    if signs[0]*signs[1]==signs[2]*signs[3]==signs[4]*signs[5]:
                        add('om_GP',[-v*s for v,s in zip(t,signs)])
    return nv,clauses,groups,Y,O
def check_real(P,clauses,Y,O,nv):
    # Evaluate a true geometry assignment. Rank flags and cout are assigned
    # by actual necessary witnesses; other optional flag vars omitted in base.
    n=len(P);val={};U=[[0]*n for _ in P];C=[[0]*n for _ in P]
    def ori(i,j,k):
        a,b,c=P[i],P[j],P[k]
        return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    for (i,j),v in Y.items():val[v]=P[i][1]<P[j][1]
    for (i,j,k),v in O.items():
        z=ori(i,j,k);assert z;val[v]=z>0
    z=max(O.values())
    for i in range(n):val[z+i+1]=any(P[j][1]<P[i][1] for j in range(i+1,n))
    z+=n
    for i in range(n):
        for j in range(i+1,n):
            mid=list(range(i+1,j))
            for m in range(len(mid)+1):
                for s in itertools.combinations(mid,m):
                    J=(i,)+s+(j,)
                    sig=[ori(*J[k:k+3]) for k in range(len(J)-2)]
                    if all(t>0 for t in sig):U[i][j]=max(U[i][j],len(J)-1)
                    if all(t<0 for t in sig):C[i][j]=max(C[i][j],len(J)-1)
    for rank,m in [(U,2),(U,3),(C,4),(C,5)]:
        for i,j in itertools.combinations(range(n),2):
            z+=1;val[z]=rank[i][j]>=m
    assert z==nv
    return [i for i,c in enumerate(clauses) if not any(val[abs(l)]==(l>0) for l in c)]
def main():
    p=argparse.ArgumentParser()
    p.add_argument('--n',type=int,default=21)
    p.add_argument('--extra',choices=['base','y','convex','om','om_y','full'],default='base')
    p.add_argument('--solver',default='cadical300')
    p.add_argument('--no-proof',action='store_true')
    p.add_argument('--generate-only',action='store_true')
    p.add_argument('--prefix',default='sector')
    o=p.parse_args();t=time.time()
    nv,clauses,groups,Y,O=generate(o.n,o.extra)
    path=Path(o.prefix)
    fn=path.with_suffix('.cnf')
    with fn.open('w') as f:
        f.write(f'p cnf {nv} {len(clauses)}\n')
        for c in clauses:f.write(' '.join(map(str,c))+' 0\n')
    sha=hashlib.sha256(fn.read_bytes()).hexdigest()
    print('input',o.n,o.extra,nv,len(clauses),groups,sha,flush=True)
    path.with_suffix('.manifest.json').write_text(json.dumps(dict(n=o.n,extra=o.extra,vars=nv,clauses=len(clauses),groups=groups,sha256=sha),indent=2))
    if o.generate_only:return
    with Solver(name=o.solver,bootstrap_with=clauses,with_proof=not o.no_proof) as s:
        ans=s.solve()
        print('SAT' if ans else 'UNSAT','elapsed',time.time()-t,'stats',s.accum_stats(),flush=True)
        if ans:
            m=s.get_model();v={abs(x):x>0 for x in m}
            path.with_suffix('.model.json').write_text(json.dumps(dict(n=o.n,model=m,Y={','.join(map(str,k)):v[i] for k,i in Y.items()},O={','.join(map(str,k)):v[i] for k,i in O.items()})))
        elif not o.no_proof:
            proof=s.get_proof();assert proof is not None
            fn=path.with_suffix('.drat')
            fn.write_text('\n'.join(proof)+'\n')
            print('proof lines',len(proof),'sha256',hashlib.sha256(fn.read_bytes()).hexdigest(),flush=True)
if __name__=='__main__':main()
