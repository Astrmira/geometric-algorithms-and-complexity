# Normalized path deletion, exact upset slack, and outer-antichain BPG upward augmentation

This packet proves combinatorial monotone-capacity properties of rectangular ideal lattices, and a new actual geometric subclass of the directed upward Hall conjecture. It is independent of the extra-cap-only deficit theorem and works for general zero-surplus d1 in the stated BPG subfamily. The unrestricted UA conjecture remains open.

Let L be the full ideal lattice of [a]×[b], a,b≥2, with F=binom(a+b,a), N=a+b. Embed the source subrectangle L_S=[a]×[b−1], sink subrectangle L_V=[a−1]×[b], and common-small lattice L_0=[a−1]×[b−1] into L as ideals in the bottom-left. Their cardinalities are F_S=(b/N)F, F_V=(a/N)F, and G=(ab/(N(N−1)))F. An upset U⊆L is upward closed in inclusion.

## 1. Uniform deletion and strict normalized matching

Encode an ideal by its H/V boundary word with a horizontal and b vertical steps, reading rows from top to bottom (take H until the current row width, then V; any remaining H follow the last V). Deleting one V removes the corresponding row, aligning the remaining rows with the bottom and padding the original rectangle by a zero top row. The resulting ideal is pointwise contained in the original: rows below the deleted one are unchanged, and rows above it shift down one index from an old smaller or equal width. Deleting one H removes the corresponding column, likewise yielding a contained ideal.

Choose a full grade word uniformly and one of its b V letters uniformly to delete. The remaining word is uniform in the source grade: every smaller word has exactly N insertion positions for a marked V (including equal resulting unmarked words as distinct marked insertions), and each full word has b choices of deleted V. Thus the resulting distribution on L_S is uniform. Since a deletion only shrinks an ideal, if the smaller type is in U the full type was also in U. Hence
    |U∩L_S|/F_S ≤ |U|/F.
Similarly |U∩L_V|/F_V ≤ |U|/F.

For any nonempty proper upset both inequalities are strict. If equality held for the source inequality, every V deletion from every full-lattice member T∈U would have to remain in U (each finite marked outcome has positive probability and the contained-event probability equals that of T∈U). View the smaller ideal again in the full rectangle with zero padding and repeat. From any nonempty ideal, delete one row having positive width; this strictly decreases area. Continuing finitely would yield the empty ideal in U, forcing U=L. Contradiction. The H deletion argument is the transpose. Thus for every proper nonempty U,
    |U∩L_S|+|U∩L_V| ≤ |U|−1.

Deleting one H and one V independently from a uniform full word likewise gives a uniform word of the common-small grade. This follows either by sequential uniform deletion in the two dimensions or by marked insertion counting: each smaller word has N(N−1) ordered placements for its two new labeled letters, each full word has ab choices. The smaller ideal is contained in the original by both deletion arguments. Consequently
    |U∩L_0|/G ≤ |U|/F.
It follows by ordinary bipartite Hall that any abstract multiset supported only on small types with every multiplicity ≤floor(F/G) admits an injective upward augmentation to full ideal types. For every U the total demand is at most floor(F/G)|U∩L_0|≤|U|. Since F/G=N(N−1)/(ab)≥3 for a,b≥2, this includes all such abstract multisets with multiplicities at most three. No geometry is required for this last statement.

## 2. Exact combinatorial slack and minimal-antichain lower bound

Let L_O be the outer ideal types, touching full width and height. Every small D with row widths d_1,...,d_(b−1) has a unique shifted outer W_D=(a,d_1+1,...,d_(b−1)+1); this is a bijection L_0→L_O and W_D contains D (when D embedded bottom-left). For any upset U define
    s(U)=|U|−|U∩L_S|−|U∩L_V|
        =|U∩L_O|−|U∩L_0|
        =#{D∉U in L_0 : W_D∈U}.
The first equality after the definition is inclusion-exclusion, as the union L_S∪L_V excludes exactly the outers, and intersection is L_0. The last equality uses the bijection and upward closure.

There is an exact boundary-flow identity as well. Count all pairs of full word T∈U and a marked V deletion. There are b|U| such pairs. Exactly N|U∩L_S| of them delete to a member of U, by the insertion counting above and upward closure. Thus the number crossing from U to outside under V deletion is b|U|−N|U∩L_S|; H deletion gives a|U|−N|U∩L_V|. Summing and dividing by N gives precisely s(U). This is an exact discrete boundary measure, not a continuum approximation.

For any proper nonempty upset, s(U)≥1 by Section 1. More generally it is at least the number of its minimal small generators:
    s(U) ≥ |min(U) ∩ L_0|.
For each such D, nonempty because U proper, form w=(d_2,...,d_(b−1),0) by dropping its bottom row in the small rectangle and padding a zero top row. Then w is strictly contained in D, hence outside U by minimality. Its shifted outer W_w contains D (bottom width a, subsequent row widths d_2+1,...,d_(b−1)+1,1), hence belongs to U. Distinct minimal D are incomparable, and if they had the same w then they would differ only in the bottom row width and be comparable. This is an injection into the boundary types counted by s(U), proving the bound.

## 3. Geometric UA for BPG with antichain outer inner types

Now consider an actual general GP d1 sector stock with directional X/Y cups ≤a,b and convex size ≤a+b; **no extra ordinary cap hypothesis is needed** in this section. Assume its C graph has no directed two-edge chain (height≤2 as a poset), so each label is a pure C-source (outgoing C only), pure C-sink (incoming C only), or isolated. Exact outgoing B rank ideals are as in the preceding packets. Every source fits L_S (C outgoing lowers Bcap to ≤b−1) and every sink fits L_V (C incoming lowers Bcup to ≤a−1). Within the sources and within sinks all pairs are B, because a C edge in either group would create a two-edge C-chain. Isolated labels are B-related to all others.

Let W be the actual outer isolated labels (the double-tight isolates: full outgoing Bcup=a and Bcap=b). Partition all remaining labels into disjoint pools A and B: all sources into A, all sinks into B, and each nonouter isolate into whichever of L_S,L_V its exact type fits, choosing either if both. Both pools are B-only, so their global outgoing ideals are injective within their respective rectangles. For any upset U write
    δ_A(U)=|U∩L_S|−#{A labels with exact type in U},
    δ_B(U)=|U∩L_V|−#{B labels with exact type in U}.
These deficits count precisely unoccupied pool-specific type slots; a common-small type empty in A vs in B is distinguished as two potential deficits.

**Theorem.** If the inner types of the actual outer isolates W form an antichain in [a−1]×[b−1], then every actual label can be injected into a full ideal containing its exact type.

Indeed fix any upset U. Among outer actual labels with exact type in U, those whose inner type D is outside U are at most s(U), by the bijection of Section 2. For each remaining outer label w with inner D∈U, we charge a missing pool slot belonging to U. If D itself is absent from A or B, charge that pool endpoint slot. Otherwise the two pools have distinct labels of equal exact type D. Because same-type pairs cannot be B, these are necessarily an actual C-source p in A and C-sink q in B, with p→q C. They cannot be isolated. The actual outer w is their own-inner canonical common start. If all its source intermediate slots in A and sink slots in B were occupied, the full canonical cap and cup would be genuine B paths (each chosen pool B-only and w isolated), with lengths b and a to p,q. Appending p→q to the cap gives a convex K+1, contradiction. Therefore at least one intermediate pool slot is missing; charge it. The charged type always contains D, hence lies in U.

These charges can be chosen distinct: for different D, endpoint slots are distinct small types, whereas source/sink intermediate slots are nonouter full-width/full-height, so cannot coincide with any small endpoint. If two charges share an intermediate slot within the same pool, their incident own-inner D types are comparable by the exact vacancy-incidence chain theorem (sector-antichain-vacancy-hall, Section 1), contradicting the assumed antichain. Charges in different pools are counted as different deficits. Thus
    #{actual W in U} ≤ s(U)+δ_A(U)+δ_B(U).
Adding actual A/B counts gives total occupancy of U at most
    s(U)+|U∩L_S|+|U∩L_V|=|U|.
This is exactly the directed Hall condition for all upsets, so yields the desired injective upward augmentation.

This includes no double-tight W and the at-most-one exceptional double-tight case, but allows arbitrarily many mutually incomparable outer inner types. The ordinary cardinality at most-one case already follows from C5's augmented boundary saturation argument; the present statement is stronger because it constructs an upward injection and handles arbitrary antichain size. It is complementary to the earlier extra-cap duplicated-type antichain theorem, which restricts actual repeated small types rather than actual outer labels and allows mixed C ranks.

More quantitatively, if the height of the poset of actual outer inner types inside U is h≥1 instead of an antichain, each pool hole can be charged by at most h of the D labels (intermediate incidence is a chain; endpoints unique). Hence
    occupancy(U)−|U| ≤ (h−1)(δ_A(U)+δ_B(U)).
This does not establish UA on comparable outer chains, but pinpoints the unresolved interaction.

## 4. Controls and scope

The exact native verifier enumerates marked row/column deletions and double deletions, checks monotone containment and uniform preimage weights, and exhausts proper upsets in small rectangles for strictness, boundary-flow equality and the minimal-generator bound. It checks the geometric outer-antichain Hall assignments on actual reference BPG stocks. No extra-cap hypothesis is used in the geometric proof; the reference controls merely provide a finite actual subclass. The conjecture UA for all sector d1 (or all extra-cap sector d1) remains open. C5 separately ran exact general d1 upward matching on 1,003 stocks including nonrigid20/original20 and amplified70, all passed, but that is diagnostic evidence only.
