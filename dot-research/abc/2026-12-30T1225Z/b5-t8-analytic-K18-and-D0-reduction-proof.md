# Analytic K18 exclusion and all D0 K17 profiles except the sole two-M decagon

## Exact weight and scope

Use b5-gate-occurrence-descent-automatic-simplicity-proof.md and b5-good-long-face-distinct-pure-charge-proof.md. Q is the true normalized reduced plane graph; any auxiliary bridges can be chosen without crossing original physical edges (first join components along actual crossing-component comparisons, then join genuinely disconnected physical components by exterior arcs). In all applications of the D0 charge below, exact Euler or the original numerical profile reduction gives D=b=0. We do not apply this D0 bound to positive degree excess or auxiliary-bridge faces.

Write w_F=S_F+O_F−2M_F=ell_F−O_F−3M_F−B_F. The exact corrected quadrangle weights are +2 for pure-C, 0 for type-one, **−2 for zero-old S/M**. Write P=2a for the pure corner total, c_0 for the number of zero-old quadrangles, δ=r+D−P. The exact joint weight identity is

    2m+3r+D−4t = P−2c_0+W_long,
    2n−4t = W_long−δ−2c_0.

In D0,b0 every long face with M<=1 is automatically simple by the gate occurrence theorem and is a good face. The distinct low pure-charge theorem gives W_good<=δ. All remaining bad long faces have M>=2 and exact occurrence weight w_bad<=ell−6, regardless of simplicity. Thus

    2n−4t <= W_bad−2c_0 <= W_bad.

## 1. General signed K18 is impossible, without any support enumeration

For t=8,n=18 the exact Euler identity n=3t−4−D−X−b and already proved 13/5 ingredient n<=2t+3X/2 give D+X+b=2 and X>=2; hence D=b=0,X=2. Total long-face excess is 2X=4. If there is no bad face W_bad=0; otherwise every bad face loses at least two relative to ell−4, giving

    W_bad <= sum_bad(ell−4)−2 #bad <=4−2=2.

The required 2n−4t is 4, contradiction. Thus c(8)<=17 analytically, without the K18-specific no-F-K4 theorem, previous m10 support sieve or final K18 octagon computation. Those complete computations remain useful independent controls. Any clique larger than 18 contains 18 selected old labels, so the exclusion bounds all larger n as well.

## 2. Maximum-m=10 K17

The earlier structural b5-t8-k17-m10-profile-reduction (without F5) proves maximum m<=10 and that at m=10 the only profiles have O2,M1,S3 plus hidden6 or O2,M1,S4 plus hidden5. In either case there is an actual one-M/no-bridge face with unsuppressed olds and at least three S sides. The occurrence Gate theorem directly forbids more than one S side in such a face. Contradiction without any support-bank search or the K17-specific F5/degree4 theorem. The previous finite m10 certificates remain independent controls.

## 3. All D0 K17 profiles reduce to one explicit multi-M local obstruction

After the original exact arithmetic including b=0, a D0 K17 has X=3, total long-face excess6 and requires 2n−4t=2. Thus W_bad>=2.

Any positive-weight bad face has ell>=8: if M>=3 and ell<=7 then w<0; if M=2,O>=1 then w>0 requires ell>=O+7>=8; if M=2,O=0 then the at-most-two S-run rule allows only four S sides around its two M gaps, giving w<=0. Thus at most one bad face has positive weight because total excess is six. That single face must have w>=2. Its ell<=10 gives:

- M>=3: w<=ell−9<=1, impossible.
- M=2,O=0: w<=0 as above.
- M=2,O=1: w>=2 implies S>=5. The earlier one-old/two-M matching-propagation local lemma excludes these S>=5 cases (already used in original face-profile arithmetic).
- M=2,O=2: w>=2 requires S>=4, hence ell>=10. Equality is forced: sole ell10 face O2,M2,S4,w=2.
- M=2,O>=3: w>=2 requires ell>=O+8>=11.

Exactly the sole two-M decagon remains. The quadrangles all have equal S and M side counts, so 2m−16=4−2=2 gives m=9,r=8. Total weight18+24−32=10, long weight2, hence quadrangles contribute 2a−2c_0=8. Since a<=r/2=4, a=4,c_0=0 and δ=0. This is original zero-based profile #77, independently excluded by b5-t8-k17-m9-last-two-M-face-exclusion (the exact local signed gap/forced semantic-double-fibre theorem). Thus every D0 m7/m8/m9 profile is eliminated by this one good-face charge bound and that sole explicit local multi-M obstruction. In the independent original 83 profile table only #70 and #77 have any positive-weight bad face; #70 has W_bad=1 and is directly excluded by the ≥2 requirement. The companion exact profile-table control embeds all 83 earlier records and confirms all 61 D0 cases, only #77 remaining. No signed support enumeration is required for this reduction.

Positive D remains outside this proof and must use the existing original D1/D2 arguments (or a new valid high-degree charge theorem). The unrestricted all-t 2t conjecture is not asserted. The new analytic deductions are scoped to the exact D=b=0 conditions and the corrected zero-old quadrangle weight; the earlier independent 267-bank computation is preserved.
