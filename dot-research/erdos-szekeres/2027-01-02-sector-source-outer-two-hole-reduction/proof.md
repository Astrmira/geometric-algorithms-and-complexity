# One source plus one outer vacancy: finite-pattern reduction and saturated empty-class closure

This is a scoped two-boundary-hole refinement in the GP d1 extra-cap sector. We continue to work in an arbitrary upset U, allowing any missing small types in U and arbitrary missing boundary types outside U. Exactly one source-nonouter vacancy M and one outer vacancy W_R0 are present inside U; W_R0 denotes the outer whose inner is R0. All other boundary types in U are occupied. The local debt and corner-cylinder theorem give e_D≤2, with e_D=2 only if D is empty and both holes are mandatory. The full two-hole theorem is not claimed: two residual three-class patterns remain.

## 1. Reducing distinct repeated classes

A repeated type D other than R0 has its own outer occupied. Thus either M is mandatory on its source spines (the fixed-hole candidate family), or the two nonmandatory hole events are complementary single-bit cylinders. In the second case D has one removable corner, so is a nonempty rectangle R, W_R0 is the alternative outer obtained by deleting that corner, and M occurs on R's own source spine at an index j strictly exceeding R's height c. If R has width r and height c, its hole is

    M=(a,(r+1)^c,1^(j−c−1),0,...,0),

where the notation lists row widths starting at row1, and the terminal run of ones may be empty. There is at most one such R for the fixed pair of holes: R0 must be a rectangle with its top-right cell removed. Completing this prescribed shape to a rectangle by adding one cell is unique unless R0 is one cell, in which case the two rectangular completions are a horizontal or vertical domino. Their M row2 widths are respectively 3 and 2, so they cannot share M. (For empty R0 the only completion is the singleton cell.)

Every other repeated type with own outer occupied is therefore one of the ordinary bottom-width candidates, or the single exceptional plateau candidate, of M's mandatory family. **At most one ordinary candidate with own outer occupied can repeat.** The prior two-ordinary detour proof uses only their own outers W_r,W_s in the first two steps. In its final step choose W_s itself, not the auxiliary W_(s−1): the common short cap lemma W_s→p_r of length b−1 holds for arbitrary h=s, then append the actual C p_r→p_s→q_s, giving b+1, and use the complete own sink cup from W_s. All nonouter intermediate source/sink slots in this proof avoid the sole M as before; the one additional missing outer is never used. This proves the assertion.

Suppose a repeated nonmandatory rectangle R with its own outer present exists. Its hole M as above has initial plateau value t=r+1, row2 through row c+1, so its exceptional candidate D_* has first c+1 rows width r and subsequent tail, and contains R strictly. Every ordinary mandatory candidate strictly contains D_*. All their own outers are occupied, and the entire earlier exceptional+ordinary exclusion proof remains valid: the intermediate parameter E' for its connector contains D_*>R0, and so does every inner parameter of any outer intermediate on the top-row detour if that detour stays full height (otherwise its intermediate slots are nonouter). Hence none uses the missing outer W_R0. At most one mandatory candidate can repeat along with R.

If R0 is nonempty, it cannot itself repeat. Indeed M cannot lie on ANY simultaneous source spine from R0: R0's row c has width r−1, so the candidate outer's row c+1 is at most r while M row c+1=r+1. The required source index cannot exclude row c+1 either, since the unchanged tail row there of R0 is zero. As R0 nonempty, remove one further removable corner to get a different occupied outer; both full spines from it to R0 are available, forbidding a repeat. Therefore an overage in this case requires R0 empty, R the single cell, and three repeated classes exactly (each with excess one): empty, the single cell, and one mandatory candidate for

    M=(a,2,1^(j−2),0,...),   j≥2.                     (Residual A)

There are no further positive-demand classes by the preceding arguments.

Now assume there is no repeated nonmandatory rectangle with own outer present. If at most one mandatory repeated class has its own outer present, an overage requires e_R0=2; this is the saturated empty case in Section 2. Otherwise there must be an ordinary and exceptional mandatory pair with their own outers occupied, together with a repeat of R0. The earlier exceptional+ordinary exclusion applies unless its connector outer W_E' is the missing W_R0, or its Ws→A0 detour uses W_R0 as an intermediate outer. No other outer occurs in that proof. We analyze both options.

**Connector outer option.** Write the source M as in the single-hole plateau proof: m2,...,m_j=t≥1, j≥2, m_(j+1)<t. The exceptional D_* has first j rows t−1 and fixed tail, and D_s ordinary has bottom s≥t, rows2..j=t, same tail. The connector E'=D_s with last cell removed from row j and also from bottom row if s>t. Then R0=E'. If j>2, M's differences from E' include row1 and rowj but exclude intermediate row2,...,j−1, so M is on no source spine of E' (strict changed rows always a prefix). If j=2, occurrence is only possible by removing the bottom corner, and requires E'_1=t, i.e. s=t or t+1. If t≥2 then E' has at least two removable corners (its bottom width t and positive row2 width t−1), and deleting a nonbottom corner gives an occupied outer whose source spine avoids M, forbidding a repeat. If j>2 or s>t+1, the no-occurrence case is disposed of by deleting any one corner from nonempty E'. Thus a repeat of E'=R0 can occur here only for j=2,t=1,s=1 or2, when R0 is the singleton cell, D_* is empty and D_s=(s,1,0,...).

**Outer detour option.** Intermediate outer states on Ws→A0 can occur only when j=b−1 (otherwise the first row removal makes the height <b). Here the inner parameters of the intermediate states are precisely

    E_i=(s,t^(i−1),(t−1)^(j−i),0),  1≤i≤j−1.

If i≥2, M differs from E_i at first row and later rows but not row2, so no source spine from E_i can meet M. If i=1, source occurrence requires reducing bottom width s to t−1, possible by one corner deletion only when s=t. If t≥2, there is another nonbottom corner, whose deletion avoids M and yields a full-spine contradiction. If t=1, then E_i is exactly the single cell. Consequently this residual is j=b−1,t=1,s=1, same structural class as above but possibly taller.

Combining options, any overage in this nonsaturated situation must have precisely the three repeated classes empty, single cell, and D_s=(s,1^(j−1),0,...), each excess one, with missing W_cell and

    M=(a,1^(j−1),0,...), j≥2,
    either j=2 and s∈{1,2}, or j=b−1 and s=1.          (Residual B)

No assertion is made that these patterns can be physically realized. All spines in this reduction consist of types above their repeated endpoint in U. The alternate inner parameters need not themselves be actual occupied types.

## 2. Exact exclusion of the saturated empty case

The final potential overage type is R0 empty with e_empty=2. Since both holes are mandatory for this class, let M=S_j(empty)=(a,1^(j−1),0,...), 1≤j≤b−1; W_empty is also absent. The empty type has three actual labels r1<r2<r3=q0 (the global last X label). Every pair is C, so this is a strict cap track. Every other possible repeated type is a mandatory ordinary D_s=(s,1^(j−1),0,...), s≥1, s≤a−1: the source hole's exceptional candidate, if j≥2, is exactly empty. There cannot be a nonmandatory rectangle R with own outer present in this case, because R0 empty forces R the single cell and its nonmandatory source hole requires row2=2, not the profile M here. We show no ordinary D_s can repeat.

Let p_s<q_s denote the two first equal-type labels of any such repeated class. Put E=(s,0,...), obtained by removing col1 from rows2,...,j of D_s. Its outer Z=(a,s+1,1,...,1) is occupied, is sink-interlaced with D_s, and supplies an actual cap of b−1 edges to any empty label by removing rows b,...,3 then merging the removal of rows2 and1. All retained preterminal states have full width and row2=s+1>1, so avoid M and W_empty. The rank intervals from the upper rows have cup coordinate1, followed by a final merged block of cup coordinates≥1 (or final negative edge). Append the two C edges of the empty class to get a cap of b+1 edges Z→q0.

Moreover p_s precedes every empty label: if some empty label preceded p_s, its edge would be C (empty ideal contained in D_s), so append it and C p_s→q_s to the b−1 cap from Z. This produces b+1, forcing q_s a true sink; its full a-cup from Z by sink interlacing gives convex a+b+1, contradiction.

We have a connector p_s→q0 of length j+2. If j=1 use directly p_s→r1 (B or C) and the two C edges of the empty track. If j≥2 use B=S_(j−1)(empty). The earlier exceptional connector construction uses E'=D_s with rowj corner removed and bottom corner if s>1. Its outer W_E' is not W_empty: E' is nonempty unless j=s=1, which is not this case. W_E'→B is a b−1 B-cap, with all intermediate row2>1; it is also sink-interlaced with D_s. Thus the connector proof forces p_s→B actual B rank (1,j). The canonical suffix B→r1 has j−1 edges, all occupied except its endpoint is the actual empty label; its first positive cup rank≥1 or negative edge. Appending the two C track edges gives j+2 as claimed, with first rank1 if positive (for j≥2).

### Case j<b−1

Let A=S_(j+1)(empty), S'=S_(b−1)(empty). Both are occupied; W_empty itself is absent. A contains D_s and has full width, so A precedes p_s. If their edge is B its rank is either high u=s+1 (bottom strip) or low u=1 in row j+1. The canonical cap prefix S'→A has b−j−2 edges (all rank intervals at col1). The low edge into the connector gives a cap of

    (b−j−2)+1+(j+2)=b+1

edges from S' to q0. Compare it with T, the first nonouter sink slot on the own empty cup spine, with full height and shape (a−1,1,...,1). Its cup to q0 has a−1 edges, all occupied. The full-width S' has shape (a,1,...,1,0); S'\T consists of bottom col a only, and T\S' of top col1. If S'→T B, its cap coordinate is 1, at most the first cup edge from T, so it turns cup and gives full a-cup S'→q0; if negative it also prepends the positive cup. If T→S', necessarily B, its cup coordinate is 1, at most the first positive cap edge from S' (or the first cap edge is negative), giving b+2. Either case contradictory. Thus A→p_s is C or high B u=s+1.

The original detour Ws→A removes rows b,...,2 individually, b−1 B-cap edges, last rank≤s+1; all intermediate row2=s+1>1 until terminal A, so avoid both M and W_empty. Appending the high/C edge and then C p_s→q_s gives b+1, q_s true sink, full a-cup from Ws, contradiction.

### Case j=b−1 (the highest slot, including b=2)

Here the connector already has b+1 edges from p_s to q0. Use the same full-height hook T with complete (a−1)-cup to q0. It contains D_s: T's bottom width is a−1≥s, other widths one, and D_s top row zero. If p_s precedes T, their edge must be C by reverse inclusion, so prepends the positive cup from T to give a-cup p_s→q0, contradicting its b+1 cap. Thus T precedes p_s; its edge is B (T full height), and rank from T\D_s is either low u=1 (top row) or high u=s+1 (bottom strip, using target rank upper bound). The low rank prepends the connector by a cap turn, giving b+2 (if connector's first edge is negative this turn is automatic). Thus T→p_s has exact high u=s+1.

Recall occupied outer Z=(a,s+1,1,...,1) has a b+1 cap to q0. Z contains T, both full height, so Z→T is B. If its rank belongs to the bottom row (cap coordinate1), then it prepends the T cup, giving a-cup Z→q0 and contradiction. Therefore its rank lies in row2, with cup coordinate between 2 and s+1. Since D_s=(s,1,...,1,0) at this highest j, its own outer Ws=(a,s+1,2,...,2) has a true B-cap of b−2 edges to Z by removing col2 from rows b,...,3, all intermediate outers occupied (row2=s+1>1). For b=2 this prefix is empty, Ws=Z. Appending Z→T (rank≥2), T→p_s (rank s+1), and C p_s→q_s yields a whole cap of b+1 edges from Ws, forcing q_s sink. The full own sink cup from Ws contradicts K. This completes the highest-slot case.

Hence a saturated repeated empty class of multiplicity three cannot coexist with any other repeated type for these two holes. Its excess two is completely paid by the two missing boundary slots.

## 3. Exact scope

For one source and one outer boundary vacancy, any Hall-deficient upset must now realize one of Residual A or Residual B from Section 1. The saturated class alternative is completely excluded. These are small-pattern reductions in the presence of arbitrary ambient dimensions, not just enumeration for small a,b. They retain possible other small-type holes and arbitrary boundary holes outside the upset. The analogous one sink plus one outer vacancy is not inferred by symmetry: the original extra whole X-cap bound is asymmetric.

The native control independently verifies the structural reduction's shape classification, the only possible exceptional interfering outer parameters, and the cap/cup interval calculations of Section 2 including the highest-slot hook comparison. It does not certify the remaining residues as realizable.
