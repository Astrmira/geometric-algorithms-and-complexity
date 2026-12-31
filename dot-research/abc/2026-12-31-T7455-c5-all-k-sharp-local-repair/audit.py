"""Independent literal ordinary ball/Radon/sharp split count audit."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,collections,json,math
from core import det,dot,mask
from codim import truth_witnesses,lower_cells
D=Path(__file__).parent
C=I.combinations
def main():
    S=collections.Counter();O=[]
    for x in json.load(open(D/'replay.json'))['controls']:
        P=x['physical'];n=len(P);d=x['d'];k=x['k'];R=tuple(x['core']);M=(1<<n)-1
        B=bytearray(1<<n);st=collections.Counter()
        for J in C(range(n),d+2):
            A=[[1,*P[i]]for i in J];v=[(-1)**j*det(A[:j]+A[j+1:])for j in range(len(J))]
            assert all(v) and sum(v)==0 and all(sum(a*r[z]for a,r in zip(v,A))==0 for z in range(d+1))
            h=sum(a*dot(P[i],P[i])for a,i in zip(v,J));assert h
            t=mask(i for a,i in zip(v,J)if a*h>0);assert t.bit_count()>=2
            rem=M^mask(J);u=rem
            while True:
                B[t|u]=1
                if not u:break
                u=(u-1)&rem
            st['independent_affine_Radon_circuits']+=1
        truth,_,sc=truth_witnesses(P);assert all(bool(b)!=truth[i]for i,b in enumerate(B));st['independent_score_comparisons']=sc;st['all_target_masks']=len(truth)
        T=[]
        for J in C(range(n),k):
            if set(J)&set(R):continue
            if truth[mask(J)]or any(not truth[mask(U)]for z in range(k)for U in C(J,z)):continue
            if all(truth[mask(J+(r,))]for r in R):T.append(J)
        assert set(T)==set(map(tuple,x['targets']));st['sharp_targets']=len(T)
        for z in x['guards']:
            A=z['labels'];v=z['weights'];assert sum(v)==0 and all(sum(a*P[i][j]for a,i in zip(v,A))==0 for j in range(d))
            gap=sum(a*dot(P[i],P[i])for a,i in zip(v,A));assert gap==z['gap']>0 and all(a>0 for a in v[:k])and all(a<0 for a in v[k:]);st['literal_guard_certificates']+=1
        for z in x['ordinary_repair_scores']:
            t=z['target'];A=[F(v)for v in z['coefficients']];assert A[-1]==-1
            assert dot(A[:d],A[:d])/4+A[d]>0
            assert all((dot(A[:d],p)+A[d]-dot(p,p))*(1 if i in t else -1)>0 for i,p in enumerate(P));st['explicit_strict_repair_scores']+=1;st['explicit_strict_score_signs']+=len(P)
        cells=lower_cells(P);L={tuple(i for i in J if i not in R)for J in cells if set(R)<=set(J)};assert L==set(map(tuple,x['actual_link_facets']))
        st['link_faces']=len(L);V={i for t in L for i in t};assert len(T)==len(V)-k-1+x['boundary']
        S.update(st);O.append(dict(name=x['name'],stats=dict(st)));print(x['name'],dict(st),flush=True)
    print('TOTAL',dict(S),flush=True);(D/'audit.json').write_text(json.dumps(dict(total=dict(S),controls=O),sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
