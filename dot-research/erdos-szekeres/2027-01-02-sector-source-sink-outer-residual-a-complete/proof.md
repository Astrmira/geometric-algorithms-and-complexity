# Complete Residual A exclusion: one nonouter source or sink plus one outer vacancy

This closes the last residual in the exact source+outer and sink+outer two-hole reductions. Together with the earlier saturated-empty and Residual B packets it proves the Hall inequality for arbitrary upsets with exactly one nonouter boundary hole of either side and exactly one outer hole, allowing arbitrary missing small types. The proofs use original GP d1, ordinary Xcup≤a, rotated cup≤b, convex size≤a+b, and original whole Xcap≤b+1. No whole cap assumption in the swapped view is used.

We credit the independent C5 compact local rank certificates and analytic proofs of the central a=b=3 Residual A cases for discovering the decisive two-step shifted source-rank detour. Those central cases are extended here in both j,s and the ambient dimensions by explicit row-interval paths.

## 1. Original source-hole Residual A

The missing boundary types are W0=W_empty=(a,1,...,1) and source hole

    M=(a,2,1^(j−2),0,...),     2≤j≤b−1.

Three small types repeat, each with excess one: empty, R=cell=(1,0,...), and one mandatory type, either the exceptional vertical D_*=(1^j,0,...) or an ordinary D_s=(s,2,1^(j−2),0,...), 2≤s≤a−1. All other boundary slots are occupied. Let p_R<q_R be the two R labels, and p_s<q_s those of the repeated mandatory type. These pairs are C.

The occupied outer W_R=(a,2,1,...,1) has its full own sink spine to q_R whenever q_R is a true sink. It will be forced to be one by a cap of b+1. Define occupied full-width slots

    L=S_(j+1)(R)=(a,2,1^(j−1),0,...),
    B=S_j(empty)=(a,1^(j−1),0,...).

When j=b−1 the index j+1 denotes L=W_R. The canonical prefix W_R→L is a B-cap of b−j−1 edges, removing upper rows of width one. None of its states is either missing slot: row2=2, and if any nonouter intermediate occurs its height exceeds j, whereas M has height j.

The actual B pair L,B must be oriented L→B, since their full-width ideals satisfy L⊃B. Its rank is either low (1,j+1) or high (2,2), because their difference has exactly these two cells.

There is an actual cap suffix B→p_R of j edges obtained by using the lower row slots of the source spine for R with simultaneous inner empty, starting directly at B. Although W0 is absent, all these suffix slots are present: they have row2≤1, unlike M, and are nonouter until the actual endpoint. The intervals are nondecreasing, first removals col1, final bottom difference cols2..a (or last edge negative). If L→B low (1,j+1), its cup coordinate1 prepends this suffix by a cap turn, and the W_R→L prefix also joins that low edge by cap. Append C p_R→q_R. This gives b−j−1+1+j+1=b+1 cap edges from W_R to q_R, forcing q_R a true sink and contradicting the full own cup. Therefore

    L→B has exact high B rank (2,2).                  (2)

This forced rank is the common shifted-spine mechanism.

### Exceptional vertical repeated class D_*=(1^j,0,...)

Let Ws=W_D*=(a,2^j,1,...,1). Construct a B-cap of b−2 edges from Ws to L by replacing rows b,b−1,...,3 individually by L's values (bottom two rows already equal). These are all strict removals. Upper rows b,...,j+2 remove col1; rows j+1,...,3 remove col2. The intervals are nondecreasing. Throughout, row2=2 and row j+1≥1, so no state is missing M (row j+1=0) or W0 (row2=1). If j=b−1 the path stays outer but all its outer states have row2=2, hence occupied.

Append the forced edge L→B of rank (2,2), giving a cap of b−1 from Ws. Since B contains D_* and is full width, B precedes p_s; its edge is C or B whose rank lies in the bottom strip u≥2, hence exactly u=2 by target outgoing width one. Append this edge and C p_s→q_s, yielding b+1 cap from Ws. Now q_s is a true sink and Ws→q_s has its full own sink cup. Contradiction. This excludes every exceptional vertical class, including minimum j=2 and entire top j=b−1.

### Ordinary repeated class D_s=(s,2,1^(j−2),0,...), any s≥2

Its outer Ws=(a,s+1,3,2^(j−2),1,...,1) admits a B-cap of b−1 edges to L, by changing rows b,...,2 individually. The interval sequence is:
- upper rows b,...,j+2 remove col1;
- rows j+1,...,4 remove col2;
- row3 removes interval [2,3];
- row2 removes interval [3,s+1].
Empty ranges are ignored. Every required row is strict, all intermediate full-width types have row2=s+1>2 until the endpoint L, so both missing slots are avoided. L strictly contains D_s, hence precedes p_s. If L→p_s is C or B of high bottom rank u=s+1 (exact by target width), append it and then C p_s→q_s to get b+1 cap from Ws, forcing q_s sink and contradicting the full own cup. The only other B rank in L\D_s is the singleton low (1,j+1). Consequently L→p_s is B of rank (1,j+1). Prepend W_R→L to obtain a cap of b−j edges from W_R to p_s.

We construct a connector of j+1 cap edges from p_s to q_R.

If j≥3, let C=S_(j−1)(R)=(a,2,1^(j−3),0,...), the occupied full-width slot below M on the R source spine. Let E'=D_s with the singleton in row j removed. This is a valid small ideal and is simultaneous-interlaced with D_s (in particular sink-interlaced). Its outer W_E' admits a B-cap of b−1 edges to C by replacing rows b,...,2. For verification, its row c equals E'_(c−1)+1; these widths exceed C_c for each c≥2, and E'_(c−1)≤C_(c−1) for c≥3. Thus each removal is strict and the cup-coordinate intervals are nondecreasing, with last maximum≤s+1. All preterminal row2=s+1>2, so avoid M and W0. If C preceded p_s, the edge is C or B whose rank difference in C\D_s lies in the bottom strip, so exact high u=s+1. Append it and C p_s→q_s to get b+1 cap from W_E'; q_s a true sink and the full sink cup from that same outer contradict K. Therefore p_s precedes C and the edge is B (C full width) of exact rank (1,j), from singleton D_s\C. Append the canonical suffix C→p_R of j−1 edges (all present below M), then C p_R→q_R, producing j+1 cap edges. The turns are valid, since the connector's first rank u1 is no greater than the first subsequent positive cup coordinate, or the subsequent edge is negative.

If j=2, put E'=(s,1,0,...), removing row2's last cell from D_s. Its outer W_E'=(a,s+1,2,1,...) admits a B-cap of b−1 edges to B=S_2(empty)=(a,1,0,...). Upper rows ≥4 remove col1, row3 interval [1,2], row2 [2,s+1], nondecreasing; all preterminal row2=s+1>2 avoid missing slots. E' is simultaneous-interlaced with D_s. If B precedes p_s, its edge is C or B of exact high u=s+1 (same bottom-strip argument), and appending C p_s→q_s yields b+1 cap from W_E' with full sink cup contradiction. Thus p_s precedes B. Since B precedes B0=S_1(empty)=(a,0,...), p_s precedes B0 and the edge is actual B (B0 full width) with rank in row2, u≤2. B0 precedes p_R by full width and containment, and its edge is C or B of cup rank≥2 (bottom strip). Append this and C p_R→q_R, giving cap connector of three edges, equal j+1.

In either case the connector begins with a B rank of cup coordinate≥1, so the cap prefix W_R→p_s whose last rank is1 can be joined to it by cap. Total length b−j+(j+1)=b+1 from W_R to q_R. This forces q_R true sink and contradicts the full own sink cup from W_R. Thus all ordinary mandatory classes are excluded, with no restriction on the ambient dimensions or plateau length.

This completes every original-source Residual A pattern.

## 2. Original sink-hole Residual A: actual cup-chain counterpart

For this case transpose the ideal shapes, using A=b and Bdim=a for the transposed width and height. Use exactly the preceding shape names with a,b replaced in shape formulas by A,Bdim. The originally missing outer W0 and sink hole M have the same displayed transposed shapes. A transposed full-width label is an original full-height true C-sink. All transposed rank interval comparisons in this section produce ORIGINAL B-cup turns (their cup coordinate is the original cap coordinate). Source nonouter slots in original geometry are all occupied, so from W_R there is a full original b-cap to p_R and C p_R→q_R gives b+1; q_R is a true sink. The same holds for q_s by its occupied own outer Ws and original full source cap.

The shifted spine rank (2) is forced in exactly the cup analogue: W_R→L has Bdim−j−1 actual Bcup edges. If L→B has low transposed (1,j+1), append the canonical Bcup suffix B→q_R of j edges (all present, true sink endpoint). Total length Bdim = a, contradicting the b+1 original cap from W_R to q_R. Hence L→B is transposed rank (2,2).

For exceptional vertical transposed D_*, the same Ws→L row interval path has a−2 actual Bcup edges. Append L→B high and B→q_s. The latter is necessarily B (both true sinks) and forward by containment, with exact high transposed cup coordinate2. This gives full a-cup Ws→q_s and contradicts its original b+1 cap.

For ordinary transposed D_s, the same Ws→L row interval cap-shape detour now gives an actual Bcup of a−1 edges. L→q_s B (true sinks and containment) cannot have high transposed rank s+1 because it would complete a full a-cup from Ws. Thus it is low (1,j+1). Prepend W_R→L for an actual cup of a−j edges.

For j≥3, use the same inner E' and full a−1 Bcup W_E'→C. The opposite original source cap from this same W_E' to p_s is complete (simultaneous interlacing). If C precedes q_s, true-sink B high transposed rank s+1 gives full a-cup W_E'→q_s and contradiction. Thus q_s→C B (both true sinks) exact rank (1,j). Append C→q_R canonical Bcup suffix j−1, giving j cup edges from q_s to q_R. For j=2, use the same E' and full Bcup W_E'→B. High B if B precedes q_s similarly contradicts opposite cap, so q_s precedes B and B0. Actual B q_s→B0 has transposed cup coordinate≤2; B0→q_R B rank≥2 (both true sinks, inclusion), giving two cup edges. This is j again.

Prepend the cup of a−j edges from W_R to q_s with last transposed rank1. It joins either connector by a cup turn, resulting in full a-cup W_R→q_R. The established original b+1 cap from W_R to q_R gives K+1. Contradiction in all ordinary cases.

Thus every sink-side Residual A pattern is impossible too. This is a genuine geometric dual argument relying on actual true-sink endpoints and the original cap bound, not on symmetry of assumptions.

## 3. Full two-hole mixed-with-outer theorem

Combining the exact structural reduction, saturation elimination and Residual B elimination for both sides with Sections 1–2 here proves:

For any upset U with exactly two missing boundary types, one outer and one nonouter source or sink, its duplicate excess is at most two, regardless of missing small types. Its actual label count is therefore at most |U|. In particular if the entire stock has only these two missing boundary types (or fewer, with arbitrary small missing types), all upset Hall inequalities hold and UA is established in this class.

No statement is made about two nonouter holes of the same/opposite sides, or arbitrary additional near vacancies. These remain separate geometric problems.

The exact independent replay checks all shifted-spine containments, low/high rank differences, connector interlacing, missing-slot avoidance, and cap-versus-cup length arithmetic for arbitrary-size parameter banks, including top j=Bdim−1, small A=2 and unbounded ordinary width parameter s.
