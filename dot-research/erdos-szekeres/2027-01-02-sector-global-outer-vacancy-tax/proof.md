# Exact deficit-sensitive outgoing-census theorem: outer vacancies have zero overage tax

This generalizes sector-terminal-record-vacancy-debt and sector-one-vacancy-outer-hook-closure. It proves a sharp scoped mass bound when no nonouter boundary types are missing, and a quantitative vacancy bound in general. It does not close arbitrary nonouter deficits.

Assume the GP d1 sector Xcup≤a, Ycup≤b, convex size≤K=a+b, extra whole Xcap≤b+1, with a,b≥2. The trivial smaller parameters have the usual convex bound. Let F=binom(a+b,a). Missing full outgoing B ideal types are classified into four disjoint categories:
- small, fitting [a−1]×[b−1] (count δ_0),
- nonouter full-width, not full-height (count δ_S),
- nonouter full-height, not full-width (count δ_V),
- outer, both full width and height (count δ_O).
Write m_D for multiplicity of any occupied type. All repeated types are small, because same-type labels must be C-related, and C-source/cap reserve plus C-target/cup reserve put their common type in the smaller rectangle. Thus
    n = F − δ_0 − δ_S − δ_V − δ_O + Σ_(small D occupied)(m_D−1).

We retain the exact outgoing rank-pair separation for every B edge, and the bound that a C-target cannot have full width a and a C-source cannot have full height b. The previously established strengthened source-cap endpoint lemma and sink-cup endpoint lemma permit skips of intermediate slots, with the final edge of a source cap possibly negative and the final edge of a sink cup necessarily B when its endpoint is a true C sink.

## 1. General local debt including absent outer starts

Fix an occupied small type D and an arbitrary (possibly unoccupied) outer type W simultaneously interlaced with D in row and column coordinates. In row widths h_1=a,...,h_b≥1 for W and d_1,...,d_(b−1),d_b=0 for D, source interlacing means
    h_(c+1) ≤ d_c+1 ≤ h_c   for c=1,...,b−1.
The transposed condition uses column heights k_1=b,...,k_a≥1 for W, and e_1,...,e_(a−1),e_a=0 for D, so
    k_(u+1) ≤ e_u+1 ≤ k_u   for u=1,...,a−1.
These conditions ensure all canonical row/column removals are strict and their rank-coordinate intervals occur in nondecreasing order (cap uses cup-coordinate intervals, cup uses cap-coordinate intervals).

Let k_S be the count of absent nonendpoint nonouter source slots S_j=(h_1,...,h_j,d_(j+1),...,d_b), j=1,...,b−1. Let k_V be the analogous count of absent nonouter sink slots by column removals. Endpoints D are occupied; W may be absent. Put ε(W)=1 if W absent, otherwise 0.

**Theorem (local debt).** For every such simultaneously interlaced W,
    m_D−1 ≤ k_S+k_V+ε(W).

If W is occupied, this is the mixed-class vacancy debt already proved in the preceding packet: write p_1<...<p_r with r=m_D, all equal-type labels, forming a C-cap track. A cap of b−k_S edges from W to p_1 remains after skips. Append the C track; if p_r has a C successor, the cap bound gives r−1≤k_S. If p_r is a true sink, the simultaneous cup of a−k_V edges to it exists; the cap/cup common-endpoint convexity gives r−1≤k_S+k_V.

Assume now W absent. If r=1 there is nothing to prove. Start the shortened source cap path at its first occupied nonouter slot S' (highest j with S_j occupied), or at p_1 itself if all b−1 intermediate slots are missing. All its nonendpoint labels have full width a and are mutually B in forced nested order. The final edge is also forward in X, since reverse B contradicts inclusion and reverse C would target a full-width label; if negative it still makes a cap turn after preceding positive edges. Its length is exactly b−1−k_S; all skips merely merge consecutive deletion blocks and retain the interval condition. Append the equal-type C track. The extra whole cap bound gives
    (b−1−k_S)+(r−1) ≤ b+1,
or r−1≤k_S+2.
If k_V≥1 this immediately implies the desired debt. If k_V=0 it remains to exclude equality r−1=k_S+2.

Assume that equality. The cap from S' through p_1,...,p_r has b+1 edges. Its terminal q=p_r has no C outgoing, since one additional negative edge would create b+2 (strictness follows from d1). The first nonouter sink type T of the canonical cup chain is formed by deleting W's rightmost column. It has full height b and width a−1, is occupied, and starts a true B-cup of a−1 edges to q because k_V=0 and q is a true sink.

We compare the actual labels S',T as follows.

**Case S' is a full-width source slot S_j, 1≤j≤b−1.** Its ideal is contained in W, while T differs from W only by removal of column a. Thus O_(S')\\O_T consists only of cells with cup coordinate a and cap coordinate ≤k_a (it may be empty only if S' has no full width, which is not this case). Conversely O_T\\O_(S') can only consist of cells in the changed upper rows j+1,...,b, since S' equals W on all rows≤j. Therefore their cup coordinates are ≤h_(j+1).

The first B edge of the full cup path from T removes column a−1, with cap-coordinate interval [e_(a−1)+1,k_(a−1)]. In particular its cap rank is at least k_a by interlacing. The first retained source cap edge after S' removes a nonempty block of rows with indices ≤j, and for a B edge its cup-coordinate interval has minimum at least d_j+1≥h_(j+1). These facts hold even when several intermediate source slots after S' are skipped: all their changed rows are still ≤j and d_c is nonincreasing in row index. If the first cap edge is the final negative edge into p_1, it is handled directly by its sign.

If S'→T is B, its outgoing rank pair has cap coordinate at most k_a, at most the cap rank of the first edge of the cup from T. A cap turn would make the preceding outgoing cap rank exceed the following rank by at least one, impossible. Thus it forms a cup turn; prepending S'→T gives a full a-cup to q. If S'→T is C, its negative slope also prepends the positive B-cup directly. In both cases the already existing cap S'→q of b+1 edges has the same endpoints, so their union is strictly convex of size K+1, contradiction.

If T→S' is B, its outgoing rank pair has cup coordinate at most h_(j+1), at most the cup rank of the first retained source cap edge when positive. A cup turn would make the preceding rank exceed the following by at least one, impossible. Hence it prepends by a cap turn; if the first retained edge is negative, the turn is automatically a cap. Prepending this edge to the cap of b+1 gives b+2, contradiction. If T→S' is C, this is impossible because T has full height b and cannot have C outgoing (also S' has full width a).

**Case S'=p_1 (all b−1 source slots missing).** Its cap path to q is the C track itself, with b+1 edges. Its outgoing ideal D is contained in T (the sink first slot contains D by interlacing). Thus S'→T cannot be B by the empty rank difference. If C it prepends the positive cup from T to q, giving the same convex contradiction. If T→S' B, its positive edge prepends the negative C track, giving a (b+2)-cap. T→S' C impossible because T has full height.

These exhaustive comparisons exclude the remaining equality. This proves the local debt for an absent outer start as well, for arbitrary simultaneously interlaced W, not just own-inner. The special outer-hook proof is a simple instance, but the argument controls full-width/full-height boundary D and initial or interior skipped source slots too.

## 2. Global exact deficit tax

Apply Section 1 to the own-inner outer W_D associated with each occupied small D. This is always a simultaneously interlaced outer *type*; the proof explicitly handles missing actual W_D. Every absent outer type corresponds to a unique small inner D, so the sum of ε(W_D) over the occupied small types is at most δ_O.

Each absent nonouter full-width type M lies on exactly a of the own-inner source spines, when summing over **all** small types D (including any absent endpoint D). To see this, use q=b−1 and write M=(m_1=a,m_2,...,m_q,m_(q+1)=0). Its possible occurrence as S_j of own-inner D fixes d_i=m_(i+1)−1 for i<j and d_i=m_i for i>j, while d_j varies over m_(j+1)≤d_j≤m_j−1. These give exactly m_j−m_(j+1) valid small ideals for this j. The stated range ensures all fixed prefix/tail entries are valid and nonincreasing; if m_j=m_(j+1) the interval is empty. Different j cannot yield the same D since S_j differs from D in exactly j rows. Summing telescopes to a. By transposition every absent full-height nonouter type lies on exactly b own-inner sink spines. This incidence calculation is the same counting phenomenon in the earlier C5 shared-vacancy word note; it is included here to make the global inequality self-contained, not a claimed new incidence theorem.

Summing the local debt over all occupied small types therefore yields
    Σ_D(m_D−1) ≤ a δ_S + b δ_V + δ_O.
Substitute into the exact census identity:
    **n−F ≤ (a−1)δ_S + (b−1)δ_V − δ_0.**

In particular the number of outer missing types does not appear on the right-hand side: they carry zero positive overage tax. If no nonouter full-width or full-height type is missing, the sharp sector cardinality bound n≤F holds regardless of how many outer and/or small types are missing. This subsumes full occupancy and all one-outer-hole cases but is substantially broader. It also gives a finite quantitative bound for sparse nonouter vacancies.

This is a true theorem with the specified extra ordinary cap bound, not the full original D2 conclusion. Coefficients a−1,b−1 need not be optimal. The actual global inequality n≤F with nonouter missing types remains open. The earlier all-interlaced abstract vacancy bank shows why the local debt constraints alone, even imposed for every W, cannot be naively summed with unit incidence.

## 3. Independent controls and scope

The control code exhausts the ideal-type geometry for all small dimensions, every simultaneously interlaced outer/start pair, every possible first retained source slot (including no surviving nonouter source slot), and both S'/T difference-coordinate bounds. It explicitly includes boundary D with full small width and/or height. It verifies the exact global incidence counts independently of the row formula. An actual GP integer stock bank independently checks the generalized deficit inequality and the local absent/present-outer debt for actual multiplicities. The prior explicit relaxed terminal record example tests the direction of a forced convex contradiction. These controls check the proof's combinatorial and physical premises; they are not the proof of generality.

The older sector-one-vacancy-outer-hook-closure packet remains a separately frozen special case. The generalized theorem above uses the same adjacent-arm mechanism but with actual arbitrary interlaced shapes and skipped source prefixes.
