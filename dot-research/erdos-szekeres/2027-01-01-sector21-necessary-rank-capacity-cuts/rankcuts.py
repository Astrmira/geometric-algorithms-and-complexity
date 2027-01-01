#!/usr/bin/env python3
import argparse,itertools,math,json,hashlib,time
from pathlib import Path
from pysat.solvers import Solver
from generate import generate
def extend(n,nv,clauses,groups,Y,O):
    I=range(n)
    def var():
        nonlocal nv
        nv+=1;return nv
    def add(g,c):
        clauses.append(tuple(c));groups[g]=groups.get(g,0)+1
    def AND(ls):
        ls=[l for l in ls if l is not True]
        if not ls:return True
        if len(ls)==1:return ls[0]
        w=var()
        for l in ls:add('rank_and',(-w,l))
        add('rank_and',[w]+[-l for l in ls])
        return w
    def OR(ls):
        ls=list(ls)
        if True in ls and any(l is True for l in ls):return True
        if len(ls)==1:return ls[0]
        w=var()
        for l in ls:add('rank_or',(-l,w))
        add('rank_or',[-w]+ls)
        return w
    def Ylit(i,j):return Y[i,j] if i<j else -Y[j,i]
    def Olit(i,j,k):
        t=[i,j,k];inv=sum(t[x]>t[y] for x in range(3) for y in range(x+1,3))
        l=O[tuple(sorted(t))];return -l if inv%2 else l
    Aend={};Astart={};Bend={};Bstart={}
    for i,j in itertools.combinations(I,2):
        Aend[i,j,1]=Astart[i,j,1]=True
    for i,j in itertools.permutations(I,2):
        Bend[i,j,1]=Bstart[i,j,1]=Ylit(i,j)
    for t in (2,3):
        for i,j in itertools.combinations(I,2):
            Aend[i,j,t]=OR(AND([Aend[h,i,t-1],O[h,i,j]]) for h in range(i))
            Astart[i,j,t]=OR(AND([O[i,j,k],Astart[j,k,t-1]]) for k in range(j+1,n))
        for i,j in itertools.permutations(I,2):
            Bend[i,j,t]=OR(AND([Bend[h,i,t-1],Ylit(i,j),-Olit(h,i,j)]) for h in I if h!=i and h!=j)
            Bstart[i,j,t]=OR(AND([Ylit(i,j),-Olit(i,j,k),Bstart[j,k,t-1]]) for k in I if k!=i and k!=j)
    AS={};AE={};BS={};BE={}
    for i in I:
        for t in (1,2,3):
            AS[i,t]=OR(Astart[i,j,t] for j in range(i+1,n))
            AE[i,t]=OR(Aend[j,i,t] for j in range(i))
            BS[i,t]=OR(Bstart[i,j,t] for j in I if j!=i)
            BE[i,t]=OR(Bend[j,i,t] for j in I if j!=i)
    ranks={'AS':AS,'AE':AE,'BS':BS,'BE':BE}
    def atmost(ls,k):
        # Constant false terms may occur when a rank-one start/end is identically true.
        ls=[l for l in ls if l is not False]
        if k>=len(ls):return
        # One-way threshold DP; the true running counts provide a feasible
        # assignment whenever the cardinality inequality actually holds.
        prev={}
        for i,l in enumerate(ls):
            curr={}
            for t in range(1,min(i+1,k+1)+1):
                q=var();curr[t]=q
                if t in prev:add('capacity',(-prev[t],q))
                if t==1:add('capacity',(-l,q))
                elif t-1 in prev:add('capacity',(-l,-prev[t-1],q))
            prev=curr
        add('capacity',(-prev[k+1],))
    def negate(v):
        return False if v is True else -v
    limits={}
    for ra,rb in itertools.product(range(4),repeat=2):
        if min(ra,rb)==3:continue
        if min(ra,rb)==0:cap=1
        else:
            h=min(5,ra+rb-2)
            cap=sum(sum(bits)<=ra and sum((x if i>=h else 1-x) for i,x in enumerate(bits))<=rb for bits in itertools.product((0,1),repeat=5))
        limits[ra,rb]=cap
    for KA in ('AS','AE'):
        for KB in ('BS','BE'):
            for (ra,rb),cap in limits.items():
                ls=[]
                for i in I:
                    A=True if ra==3 else negate(ranks[KA][i,ra+1])
                    B=True if rb==3 else negate(ranks[KB][i,rb+1])
                    if A is False or B is False:ls.append(False)
                    else:ls.append(AND([A,B]))
                # ra=rb=3 omitted; each remaining membership is nonconstant
                # except impossibility from rank1 flags. Deal true constants
                # separately if introduced by an empty input.
                fixed=sum(l is True for l in ls)
                atmost([l for l in ls if l is not True],cap-fixed)
    return nv,clauses,groups,limits
def main():
    p=argparse.ArgumentParser();p.add_argument('--n',type=int,default=21);p.add_argument('--extra',default='base',choices=['base','y','om','om_y','full','convex']);p.add_argument('--solver',default='kissat404');p.add_argument('--prefix',default='sector-rank');p.add_argument('--proof',action='store_true');o=p.parse_args()
    t=time.time();nv,C,g,Y,O=generate(o.n,o.extra);nv,C,g,limits=extend(o.n,nv,C,g,Y,O)
    path=Path(o.prefix);fn=path.with_suffix('.cnf')
    with fn.open('w') as f:
        f.write(f'p cnf {nv} {len(C)}\n')
        for cl in C:f.write(' '.join(map(str,cl))+' 0\n')
    h=hashlib.sha256(fn.read_bytes()).hexdigest();print('rank-cut input',o.n,o.extra,nv,len(C),g,h,'limits',limits,flush=True)
    path.with_suffix('.manifest.json').write_text(json.dumps(dict(n=o.n,extra=o.extra,vars=nv,clauses=len(C),groups=g,sha256=h,limits={str(k):v for k,v in limits.items()}),indent=2))
    with Solver(name=o.solver,bootstrap_with=C,with_proof=o.proof) as s:
        ans=s.solve();print('SAT' if ans else 'UNSAT','elapsed',time.time()-t,s.accum_stats(),flush=True)
        if ans:
            m=s.get_model();v={abs(x):x>0 for x in m};path.with_suffix('.model.json').write_text(json.dumps(dict(n=o.n,model=m,Y={','.join(map(str,k)):v[l] for k,l in Y.items()},O={','.join(map(str,k)):v[l] for k,l in O.items()})))
        elif o.proof:
            fn=path.with_suffix('.drat');p=s.get_proof();assert p is not None;fn.write_text('\n'.join(p)+'\n');print('proof',len(p),hashlib.sha256(fn.read_bytes()).hexdigest(),flush=True)
if __name__=='__main__':main()
