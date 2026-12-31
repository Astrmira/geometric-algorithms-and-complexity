"""Independent full physical strict score-ray replay on literal coordinate selections."""
import json,struct,random,itertools as I,collections
from pathlib import Path
from core import mask
from base import direct_rays,affine_catalogue,blocked_table,subs
D=Path(__file__).parent
C=I.combinations
def main():
    S=json.load(open(D/'input.json'));L=(D/'replay.txt').read_text().splitlines();out=[];tot=collections.Counter()
    n=16;M=(1<<n)-1;J=sorted(C(range(n),5),key=mask)
    for q,(a,b)in enumerate(S['pairs']):
        X,Y=S['stocks'][a],S['stocks'][b];opt=list(map(int,L[3*q+1].split()[1:]));h={int(k):int(v)for k,v in (s.split(':')for s in L[3*q+2].split()[1:])};assert sum(h.values())==1<<n
        z=list(struct.iter_unpack('<H',(D/f'table{q}.bin').read_bytes()));assert len(z)==32*len(J)
        r=random.Random(61732+q);checks=sorted({0,M,opt[0],opt[-1],opt[len(opt)//2],0x5555,0xaaaa,r.randrange(1<<n),r.randrange(1<<n)})
        for m in checks:
            P=[Y[i]if m>>i&1 else X[i]for i in range(n)]
            R,sc,rc=direct_rays(P);A,ac,zero=affine_catalogue(P);assert ac==len(J) and zero==0;Z,cc=blocked_table(A,n);assert all(bool(Z[k])!=R[k]for k in range(1<<n))
            T={t for t in range(1<<n)if R[t]and t.bit_count()==3};H=[mask(q)for q in J if all(mask(t)not in T for t in C(q,3))]
            # Recompute binary table objective directly from this literal stock, not Gray state.
            B=collections.Counter()
            for i,j in enumerate(J):
                l=sum(1<<k for k,v in enumerate(j)if m>>v&1);hi=z[32*i+l][0]
                assert (hi,mask(j)^hi) in A
                if hi.bit_count()==2:
                    for v in range(n):
                        if v not in j:B[hi|(1<<v)]+=1
                if hi.bit_count()==3:B[hi]+=1
            T0={mask(t)for t in C(range(n),3)if not B[mask(t)]};assert T0==T
            assert (m in opt)==(len(H)==min(h));assert len(H)in h
            tot['independent_literal_stocks']+=1;tot['actual_score_comparisons']+=sc;tot['independent_affine_blocker_checks']+=ac;tot['all_full_target_masks']+=len(R)
            out.append(dict(pair=q,mask=m,true_triples=len(T),safe_fives=H))
        print('PAIR',q,'literal controls',len(checks),'min',min(h),flush=True)
    print('TOTAL',dict(tot),flush=True)
    (D/'audit.json').write_text(json.dumps(dict(total=dict(tot),controls=out),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
