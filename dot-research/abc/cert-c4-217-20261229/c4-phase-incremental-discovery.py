#!/usr/bin/env python3
from pathlib import Path
import os, sys, json, zlib, base64, math, functools, collections
from fractions import Fraction as F
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import csr_matrix, vstack
from time import monotonic
# Usage: python3 c4-phase-incremental-discovery.py OLD_CHECKER OLD_MANIFEST PINNED_REPO NEW_G [GROUP ...]
# Discovery only. SciPy/Numpy required; independent standard-library checker is proof authority.
assert len(sys.argv)>=5
CHECKER=Path(sys.argv[1]).resolve()
MF=Path(sys.argv[2]).resolve()
REPO=Path(sys.argv[3]).resolve()
checker=CHECKER.read_text()
prefix=checker[:checker.index('# The chart generator above')]
prefix=prefix.replace('atlas = test_atlas()', 'atlas = json.loads(certificate("replay-atlas.json"))["orbits"]')
oldargv=sys.argv[:]
sys.argv=['discovery',str(REPO),str(MF)]
G=F(oldargv[4])
old={}
exec(prefix,old)
new={}
exec(prefix.replace('G0=F(manifest["G"])', 'G0=F('+repr(str(G))+')'),new)
sys.argv=oldargv
manifest=json.loads(MF.read_text())
form=new['form']; times=new['times']; one0=new['one0']
study=REPO/'experiments/geometry_20261224/certificates'
groups=oldargv[5:] or list(manifest['groups'])
# exact target certificate for rational dual weights
def cert_exact(rows,weights):
    pairs=[(i,F(w)) for i,w in weights if w>0]
    if not pairs:return None
    den=math.lcm(*(v.denominator for _,v in pairs))
    W=[(i,v.numerator*(den//v.denominator)) for i,v in pairs]
    target=[0]*67
    for i,v in W:
        for j,z in enumerate(rows[i]):
            target[j]+=v*z
    if target[65]<=0 or min(target)<0:return None
    # den in checker is margin threshold only.
    return [str(target[65]),[[i,str(v)] for i,v in W]]
def reconstruct(rows,inds,weight,target):
    # weight corresponds to scaled-row dual; convert to integer rows.
    supp=[(i,float(w)) for i,w in zip(inds,weight) if w>1e-11]
    if not supp:return None
    raw=np.array([w/max(abs(v) for v in rows[i]) for i,w in supp])
    I=[i for i,w in supp]
    ar=np.array([rows[i] for i in I],dtype=float)
    tar=ar.T@raw
    if tar[65]<=0:return None
    raw/=tar[65];tar/=tar[65]
    for tol in (1e-7,1e-6,1e-8,1e-5):
        tight=[j for j in range(67) if j!=65 and abs(tar[j])<tol]
        # Exact row reduction with m unknown weights and columns
        # selected as exact zeros, plus unit objective coordinate.
        m=len(I)
        eq=[[F(rows[i][j]) for i in I]+[F(j==65)] for j in [65]+tight]
        piv=[];rank=0;bad=False
        for col in range(m):
            k0=next((k for k in range(rank,len(eq)) if eq[k][col]),None)
            if k0 is None:continue
            eq[rank],eq[k0]=eq[k0],eq[rank]
            div=eq[rank][col];eq[rank]=[v/div for v in eq[rank]]
            for k in range(len(eq)):
                if k==rank or not eq[k][col]:continue
                b=eq[k][col];eq[k]=[x-b*y for x,y in zip(eq[k],eq[rank])]
            piv.append(col);rank+=1
            if rank==len(eq):break
        if any(not any(r[:m]) and r[m] for r in eq):continue
        w=[F(float(x)).limit_denominator(10**8) for x in raw]
        for k,col in reversed(list(enumerate(piv))):
            w[col]=eq[k][m]-sum(x*y for j,(x,y) in enumerate(zip(eq[k][:m],w)) if j!=col)
        if min(w)<0:continue
        out=cert_exact(rows,list(zip(I,w)))
        if out:return out
    return None
def scales(rows):return np.array([max(abs(v) for v in r) for r in rows],dtype=float)
def matrix_subset(rows,inds):
    arr=np.array([rows[i] for i in inds],dtype=float)
    sc=np.max(np.abs(arr),axis=1)
    arr/=sc[:,None]
    return csr_matrix(arr[:,:66]),-arr[:,66]
c=np.zeros(66);c[65]=-1
def solve(rows,inds):
    A,b=matrix_subset(rows,inds)
    p=linprog(c,A_ub=A,b_ub=b,bounds=(0,None),method='highs',options={'dual_feasibility_tolerance':1e-9,'primal_feasibility_tolerance':1e-9})
    if p.status==0:
        if p.x[65]<=1e-7:
            w=-p.ineqlin.marginals
            ce=reconstruct(rows,inds,w,p.x)
            if ce:return ('cert',ce)
        return ('point',p.x)
    if p.status==2:
        # Direct alternative when weak system itself infeasible.
        arr=np.array([rows[i] for i in inds],dtype=float)
        sc=np.max(np.abs(arr),axis=1);arr/=sc[:,None]
        b=np.zeros(67);b[65]=-1
        d=linprog(np.ones(len(inds)),A_ub=csr_matrix(-arr.T),b_ub=b,bounds=(0,None),method='highs',options={'dual_feasibility_tolerance':1e-9,'primal_feasibility_tolerance':1e-9})
        if d.status==0:
            ce=reconstruct(rows,inds,d.x,None)
            if ce:return ('cert',ce)
        return ('fail',('weak infeasible',p.message,d.message))
    return ('fail',(p.status,p.message))
# identify old/new rows with equal nonzero support
stats=collections.Counter()
def support(r):return tuple(i for i,v in enumerate(r) if v)
def make_support_map(rows):
    out=collections.defaultdict(list)
    for i,r in enumerate(rows):out[support(r)].append(i)
    return out
def map_old(oldrows,newrows,smap,oldweights,base_n):
    inds=set()
    for i,w in oldweights:
        o=oldrows[i]
        if i>=base_n:
            # branch suffix order preserved
            j=len(newrows)-(len(oldrows)-i)
            if 0<=j<len(newrows):inds.add(j)
        else:
            inds.update(smap.get(support(o),()))
    return inds
def branch_valid(w,d):
    y=F(355,113)*d
    if not (y<F(157,100)):return False
    high=sum((-1)**k*y**(2*k+1)/math.factorial(2*k+1) for k in range(9))
    return high**2 < G/w*((w-1)/(G-1))**2
def shrink_d(w,d):
    if branch_valid(w,d):return d
    lo=0;hi=int(d*10**6)+1
    while hi-lo>1:
        k=(lo+hi)//2
        if branch_valid(w,F(k,10**6)):lo=k
        else:hi=k
    return F(lo,10**6)
def make_children(ns,mode,i,w,d,arcs,phasebounds):
    form=ns['form'];times=ns['times'];one0=ns['one0']
    u,v,z=arcs[i];sa=u+times(v,-w)
    if mode=='ratio':
        yield '0',[form(sa)]
        for j in range(-2,2):
            yield str(j+3),[form(times(sa)),form(times(z),times(one0,2*(j+d))),form(z,times(one0,-2*(j+1-d)))]
    else:
        lo,hi=phasebounds[i]
        j=next(j for j in range(-2,2) if lo>=2*j and hi<=2*j+2)
        ph=z+times(one0,-2*j)
        rows=[form(u,times(v,-w)),form(v,times(u,-w)),form(times(u),times(v,w),times(one0,1-w)),form(times(v),times(u,w),times(one0,1-w))]
        yield 'a',rows+[form(ph,times(one0,-2*d))]
        yield 'b',[form(times(ph),times(one0,2*d)),form(ph,times(one0,-2+2*d))]
        yield 'c',rows+[form(times(ph),times(one0,2-2*d))]
def val(row,x):return sum(float(c)*x[i] for i,c in row)
# Discovery branch by strongest violated sine ratio bound in midpoint chart
def discover(x,arcs,phasebounds):
    # x includes constant coordinate
    best=None
    for i,(U,V,z) in enumerate(arcs):
        lo,hi=phasebounds[i]
        j=next((j for j in range(-2,2) if lo>=2*j and hi<=2*j+2),None)
        if j is None:continue
        u=val(U,x);v=val(V,x);ph=val(z,x)-2*j
        phase=min(ph,2-ph)/2
        if phase<0 or phase>0.500001:continue
        fac=math.sin(math.pi*max(0,min(.5,phase)))**2*float(G)
        wmax=1+0.5*((float(G)-1)**2*fac/(float(G)**2)) + 0.5*math.sqrt(max(0,((float(G)-1)**2*fac/float(G)**2)**2+4*((float(G)-1)**2*fac/float(G)**2)))
        # For a ratio bound w, valid near endpoint if sin² < G/w*((w−1)/(G−1))².
        # Solve explicitly with sin² * (G−1)²/G = A, (w−1)^2 / w=A.
        A=math.sin(math.pi*max(0,min(.5,phase)))**2*(float(G)-1)**2/float(G)
        wmax=1+A/2+math.sqrt(A*A+4*A)/2
        for aa,bb in ((u,v),(v,u),(1-u,1-v),(1-v,1-u)):
            if bb<=1e-12:continue
            ratio=aa/bb
            if ratio>wmax+1e-7 and ratio>1:
                # midpoint of violated observed ratio and exact phase threshold,
                # keep positive separation, cap w<G
                w=F(max(1000001,int(min(float(G)-1e-7, (ratio+wmax)/2)*10**6)),10**6)
                if w<=1:continue
                d=shrink_d(w,F(499999,1000000))
                if d<=0 or phase>=float(d)-1e-9:continue
                score=min((ratio-float(w))*bb,2*(float(d)-phase))
                if best is None or score>best[0]:best=(score,i,w,d)
    return best
def run_group(group):
    t0=monotonic()
    obj=manifest['groups'][group]
    prev=json.loads(zlib.decompress(base64.b64decode(''.join((MF.parent/f).read_text().strip() for f in obj['parts']))))
    data=json.loads((study/(group+'.json')).read_text(encoding='utf-8-sig'))
    certs=data if group=='base-certificates' else [json.loads(zlib.decompress(base64.b64decode(e))) for e in data]
    output={'bank':{},'branches':{}}
    failures=[]
    nold=0
    for rec in certs:
        code=rec['s'][0]+(rec['s'][1]<<20)
        for (mix,oldbase,arcs,phasebounds),(mix2,newbase,arcs2,pb2) in zip(old['charts'](code,rec['e'],rec['bound']),new['charts'](code,rec['e'],rec['bound'])):
            assert mix==mix2 and arcs==arcs2 and phasebounds==pb2
            root=rec['k']+str(mix)+'/'
            smap=make_support_map(newbase)
            base_n=len(oldbase)
            # universal angle boundary rows and chart constraints with support<=2
            generic=set(i for i,r in enumerate(newbase) if len(support(r))<=2)
            basearr=np.array(newbase,dtype=float);basearr/=np.max(np.abs(basearr),axis=1)[:,None]
            local={'leaf':0,'split':0,'new':0,'cert':0}
            cache=set()
            def resolve(path,rows,seed,depth):
                local['leaf']+=1
                if depth>40 or local['leaf']>3000:
                    failures.append([path,'limit']);return
                # Small support solve: seed old dual rows, plus all universal bounds and new branches.
                I=set(seed)|generic|set(range(len(newbase),len(rows)))|cache
                for attempt in range(9):
                    inds=sorted(I)
                    result,ce=solve(rows,inds)
                    if result=='cert':
                        output['bank'][path]=ce
                        cache.update(i for i,w in ce[1] if i<len(newbase))
                        if len(cache)>2000:cache.clear()
                        stats['reducedCert']+=1;local['cert']+=1
                        return
                    if result=='point':
                        xx=np.r_[ce,1.]
                        vals=basearr@xx
                        if vals.max()>1e-8:
                            order=np.argpartition(vals,-min(200,len(vals)))[-min(200,len(vals)):]
                            I.update(int(i) for i in order if vals[i]>1e-9)
                            continue
                        break
                    break
                result,ce=solve(rows,list(range(len(rows))))
                if result=='cert':
                    output['bank'][path]=ce
                    cache.update(i for i,w in ce[1] if i<len(newbase))
                    stats['fullCert']+=1;local['cert']+=1
                    return
                if result!='point':
                    failures.append([path,str(ce)]);return
                x=np.r_[ce,1.]
                if x[65]<1e-8:
                    failures.append([path,'certificate reconstruction failure',float(x[65])]);return
                cand=discover(x,arcs,phasebounds)
                if cand is None:
                    failures.append([path,'no violated phase bound',float(x[65])]);return
                score,i,w,d=cand
                if d<=0 or not branch_valid(w,d):
                    failures.append([path,'invalid branch',float(x[65])]);return
                mode='phase'
                output['branches'][path]=[mode,i,str(w),str(d)]
                local['new']+=1;stats['newSplits']+=1
                # include previous solution's constraint active supports as seed
                val=basearr@x;active=set(map(int,np.where(val>-1e-7)[0]))
                next_seed=set(sorted(active)[:1000])|I
                for suff,ex in make_children(new,mode,i,w,d,arcs,phasebounds):
                    resolve(path+suff,rows+ex,next_seed,depth+1)
                    if failures:break
            def walk(path,oldrows,newrows,depth):
                nonlocal nold
                if path in prev['bank']:
                    nold+=1
                    _,weights=prev['bank'][path]
                    seed=map_old(oldrows,newrows,smap,weights,base_n)
                    resolve(path,newrows,seed,depth)
                    return
                mode,i,w0,d0=prev['branches'][path];w=F(w0);d=F(d0);dnew=shrink_d(w,d)
                if dnew<=0:
                    failures.append([path,'old branch radius vanished']);return
                if dnew!=d:stats['shrunk']+=1
                output['branches'][path]=[mode,i,str(w),str(dnew)]
                local['split']+=1
                aa=make_children(old,mode,i,w,d,arcs,phasebounds)
                bb=make_children(new,mode,i,w,dnew,arcs,phasebounds)
                for (suff,ext),(suff2,ext2) in zip(aa,bb):
                    assert suff==suff2
                    walk(path+suff,oldrows+ext,newrows+ext2,depth+1)
                    if failures:break
            walk(root,oldbase,newbase,0)
            print('CASE',group,root,local,'stats',str(dict(stats)),'time',round(monotonic()-t0,1),'fail',failures[-1:] or None,flush=True)
            if failures:break
        if failures:break
    if failures:
        print('FAIL',group,json.dumps(failures),flush=True)
    else:
        raw=json.dumps(output,separators=(',',':')).encode()
        packed=base64.b64encode(zlib.compress(raw,9)).decode()
        print('DONE',group,'leaves',len(output['bank']),'splits',len(output['branches']),'time',round(monotonic()-t0,1),'terms',sum(len(x[1]) for x in output['bank'].values()),flush=True)
        print('PACKED',group,packed,flush=True)

for group in groups:
    run_group(group)
