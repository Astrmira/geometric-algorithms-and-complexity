# Universal 14/9 low-contact clique coefficient by excluding the next two T-zero face patterns

## Statement

In the same original physical signed plane clique model with old contact degree at most two and no direct old-old wires,

    c_2(t) <= floor((14t+8)/9),   t>=1.

This refines the analytic 11/7 and 8/5 coefficients. The new structural fact is that a non-special bad face cannot have two T-zeros and only two short gaps, nor three T-zeros and only three short gaps. No claim of asymptotic sharpness is made.

## 1. First-counterexample and inherited notation

Use f(t)=floor((14t+8)/9). Its t=1,2 values are two and four, its unit increments are at least one and its two-unit increments at least three. Thus the previous first-violation safe singleton and protected-center-plus-mate-singleton deletions preserve a hypothetical violation, including if extra globally fixed coordinates are removed. At a zero-paid reduction more than one actual old survives, impossible. Normalize to five-thirds/eight-fifths/eleven-sevenths setup: every old word is an irredundant feasible two-contact word, all hidden signs feasible, every counted protected center has isolated actual matching mate.

Use the genuine unjoined M/S skeleton Q; let m be number old words, g=2t−m, L isolated hidden poles, c actual Q component count. In the cyclic facial orbits, every S-gap between matching darts has length 0,1,2, every orbit contains M. There are 2g−L short gaps (length0 or1), and F=t−g+2c face rotation orbits.

An orbit is good if all gaps double or exactly one is short length1 and the remainder double. No unique-zero-short orbit is possible. Every clean double gap and every double gap in a one-short orbit supplies a distinct protected actual center. Denote by T the number of clean one-M triangles, whose centers are actual physical double fibres with their distinct real isolated mates; U the one-short-good orbit count; G total good orbits. Previous proof gives

    2G−T−U<=L, T<=L.

For D other (bad) orbits let s_f be its short-gap count >=2 and E=sum_bad(s_f−2). The exact short-gap count is U+2D+E=2g−L, so

    F=G+D<=g+(T−E)/2.                (1)

Every T triangle center contributes one unique T-zero gap at its isolated matching mate, on a bad orbit. Write tau_f for the T-zero count in that bad orbit. The previous 11/7 proof identifies a **special** bad orbit with exactly two short gaps both T-zeros as its own six-hidden-pole component (one S square split by its actual internal matching diagonal, two T centers' isolated matching mates, and no other S contact), at most one such special orbit per Q component. Write J for their number, J<=c.

We strengthen the two short-gap case to show **every** bad orbit with s=2 and any T-zero is special; and for s=3, tau=3 impossible.

## 2. One zero and one length-one gap cannot occur in a smallest violation

Such an orbit has exactly one immediate matching reversal at an isolated physical pole and one short old word W (length-one gap); all remaining gaps double. For any actual full-bank witness of an old not W, the short word is absent, so its gap satisfies the forward q-negative implication in that state (otherwise its sole two-contact word would be active). The other nonzero gaps satisfy the full-bank implications from their double-S outer negative incompatibilities. The unique zero gap flips between the two opposite q labels of the actual matching pair there. Around the rest of the cyclic orbit the q indicator is nondecreasing, hence that reversal can only be a descent: its preceding q label (the isolated leaf in the physical p--M--leaf--M--p block) is negative and its following label (actual nonisolated mate p) positive in every such witness. If it were an ascent the remaining chain would force a literal to imply its opposite. This uses occurrence labels and the absence of the actual short **old word**, even if that word has another occurrence elsewhere.

Thus conditioning on the isolated pole's negative sign preserves the entire trace of every old except possibly W, whose trace may be lost or survive. Delete that paid coordinate and additional forced data, losing at most one old. This is the permitted singleton-style safe reduction in a smallest numerical counterexample (it does not require an actual singleton old). Contradiction. Hence no bad s=2 orbit has one zero and one length-one gap.

## 3. Two zero gaps with at least one T-zero: the other is also a T-zero

Suppose s=2 and both gaps are zero reversals; one belongs to a T center q with its actual matching mate isolated, and the other occurs at some distinct isolated pole bar r, whose matching mate we denote r. Since the face also includes q's zero and actual S edges, it cannot be the tiny component consisting of just a matching edge. Thus r is nonisolated. The physical matching pairs (q,bar q),(r,bar r) are distinct (otherwise the two zero gaps would be the two ends of one fully isolated edge, contradicting q being a T triangle center). The S neighbors of q are exactly a,b, opposite poles of one actual retained M pair, and both a,b are nonisolated. Consequently r differs from a,b because its matching mate is isolated, and no r-incident actual S word is one of q's two physical-double-fibre words.

Consider a feasible witness of **any** actual S word at r, so r is negative. Along this exact face orbit, all other gaps double and give their full-bank q-indicator nondecrease, while a zero reversal at a nonisolated center r is an ascent when r-negative (isolated mate positive before the reversal, r negative after it). If q were also negative, both zeros would be ascents and there could be no descent anywhere in the cyclic list, impossible. Hence q-positive, so its reversal is a descent. The two zero transitions cancel; every double gap is constant in q-indicator and its outer negatives are complementary in this witness.

The two S edges at q are immediately adjacent to the two ends of q's zero block, and both lie in double gaps because the only short gaps are the two zero reversals (q's S contacts prevent either neighboring gap from being another immediate matching reversal). Hence a,b each occur as a middle pole of such a double gap. They are actual mates, so exactly one is negative in the selected r-word witness. Its two gap-neighbor S words have complementary outer negatives; therefore a negative middle pole always satisfies one of its two actual S neighbor words in this witness. By clique disjointness that satisfied word must be the very selected r-word. As the selected word contains r, its other required physical pole is necessarily this a or b (neither a nor b is r itself). This reasoning applies to **every actual S word of r**, not merely its two occurrences neighboring the zero block. Thus the entire actual S neighbor set of r is a nonempty subset of {a,b}.

If r contacts both a and b, they are actual mates, making r a physical double-fibre center of degree two. We must additionally show its associated clean triangle is an actual T orbit, not just a nonfacial circuit. The four S edges q--a--r--b--q form a simple S cycle (q,r distinct and different from a,b). Both q,r have degree two, while a,b each have at least the two nonleaf neighbors q,r. The support-spine lemma says these two core contacts are precisely the S darts immediately adjacent to the physical M(a,b) in the rotation at a,b; any extra S leaf attachments are on the opposite sector. Along this even S cycle the actual matching side alternates, so the retained M(a,b) chord is on one geometric side of the cycle, and the leaf M(r,bar r) is on the other. On the M(a,b) side, the chord separates the r-side triangle r--S--a--M--b--S--r from the q-side triangle. At a and b the specified two darts are consecutive on this chord side by the core extreme-dart property; at r the two S darts are consecutive on this side (its only other retained dart M(r,bar r) leaves to the other side). Thus the r triangle is exactly a clean actual rotation orbit, a T triangle. Its zero is therefore another T-zero.

If instead r has just one S neighbor, say a, then r is an S leaf with its actual isolated matching mate bar r. The original Q path a--S--r--M--bar r is pendant, and the two darts of S(r,a) occur immediately before and after the r leaf reversal in the designated bad face. Both lie in double gaps since there are no length-one gaps. At a their two respective turns along the sides of this S contact are ordinary. The two other S darts neighboring the r contact in those two turns are distinct actual old-contact darts: if the same physical dart bounded both local turns, no place would remain for a’s distinct retained M. Hence there are two distinct actual other S words adjacent to a in these two double-gap occurrences.

Now use a feasible witness of S(q,a), imposing a-negative and q-negative. It cannot also require r-negative: the two zero gaps would both be ascents, impossible around the remaining monotone double gaps. Thus r-positive. The zero transitions again cancel, all double gaps' outer signs complementary in this witness. At both of the above actual middle-a occurrences, r-positive forces the other outer pole negative, and a-negative is fixed. Therefore each of those two distinct other S words is simultaneously satisfied. At most one could be S(q,a), and in any case they are distinct old labels, contradiction. The case of a sole neighbor b is symmetric.

Thus r must also be a T center. The two T neighbor pairs coincide, and the special-component classification of the 11/7 proof applies. This proves every bad orbit with exactly two short gaps and at least one T-zero is a special orbit. In particular any nonspecial orbit with s=2 has tau=0.

## 4. Three short gaps cannot all be T-zeros

Suppose a bad orbit has exactly three short gaps and all three are T-zeros, at distinct T centers q,r,w with distinct actual isolated mates. All other gaps double. All three centers are physical double fibres and each has exactly two S neighbors forming an actual matching pair. No center q,r,w can itself belong to one of these neighbor pairs, since their own mates are isolated while both members of such a neighbor pair have S contacts. The centre fibres are disjoint: selecting any one center negative already witnesses one of its two S words, and witness of an old in another center's negative fibre would overlap. Thus choosing an old word at one of these three centers (say q) forces that center negative and both other centers positive.

In this witness, the zero reversal of q is an ascent, the other two zero reversals descents. Every other transition around the cyclic q-indicator list is at a double gap and nondecreasing. Hence exactly **one double gap is an ascent**; all other double gaps have constant q indicator and their outer pair of negative signs complementary. If an actual middle pole is negative at such a nonascent gap, one of its two S old words is necessarily satisfied.

Again each T center's two S neighbors occur as double-gap middle poles adjacent to its zero reversal: the neighboring gaps cannot be zero because that center has its two S contacts, nor length-one because all short gaps are the three zeros. In each physical neighbor matching pair precisely one pole is negative in every assignment.

First suppose the three neighbor matching pairs are pairwise distinct. In a q-word witness, the negative members of each of the two other physical pairs appear as middle poles in this orbit. Their actual endpoints are distinct from q and its chosen other requirement, so if either corresponding double gap is nonascent it activates a different old word, contradiction. Thus both of these distinct middle occurrences must be the unique ascent gap, impossible. Therefore at least two T centers share their actual neighbor matching pair.

Three T centers cannot all share one actual neighbor pair {a,b}: this would give each of a,b at least three S contacts to distinct nonleaf centers, violating the support-spine theorem that each nonleaf hidden pole has at most two nonleaf S neighbors. Thus exactly two centers, say q,r, share pair a,b, while w has a distinct pair c,d. They form the actual S four-cycle q--a--r--b--q, with M a--b and q/r matching leaves.

Use a feasible witness of the actual q-word S(q,a). Then a-negative, b-positive, q-negative, r-positive, w-positive. One of c,d is negative, with a corresponding middle double-gap occurrence adjacent to the w reversal. Its active S word at a nonascent gap would differ from S(q,a) (both c,d distinct from q,a). Therefore this specific middle occurrence must be the unique ascent of the whole bad orbit. Every double-gap occurrence whose actual middle is a or b is consequently nonascent in this witness, because their actual poles differ from c,d. If a had additional actual S contacts beyond q,r, the physical argument of the 11/7 special-component proof shows that the dirty sides of q--a and r--a in this same orbit use distinct ordinary turns at a (the two cycle contacts are the M-adjacent extremes; all extra contacts lie between them on the complementary side). With a-negative at the occurrence containing r--a and r-positive, that other complementary outer pair forces its other S neighbor negative, activating an actual old distinct from S(q,a) (q is not the other neighbor at this extra-contact turn). Contradiction. Hence a has no extras. Use a feasible witness of S(q,b) to obtain the same conclusion at b: exactly one ascent again at a negative member of {c,d}, so every b-middle occurrence nonascent. The two q/r centres themselves have precisely two S contacts and their actual mates are isolated.

Thus just as in the special-component classification, q,r,a,b and the two isolated mates constitute a whole connected matching/S-skeleton component, with no S or M edge to any other vertex. But the designated bad orbit also contains the third zero reversal at the distinct T center w, which cannot lie in that component. This is impossible. The only possible sharing pattern is excluded, so three T-zeros in an orbit with exactly three short gaps cannot occur.

## 5. Improved global T-zero accounting

For every nonspecial bad orbit with s short gaps:

- if s=2, Sections2–3 prove tau=0;
- if s=3, Section4 proves tau<=2;
- if s>=4, the trivial tau<=s implies tau<=2(s−2).

Thus uniformly a nonspecial bad orbit has tau<=2(s−2). A special bad orbit, necessarily s=2 and tau=2, is a whole component of the classified form (one exterior bad orbit + two T triangles), so there is at most one per such component and J<=c. Every T triangle's distinct isolated mate gives one T-zero in some bad orbit. Summation yields

    T <= 2E+2J.

Combined with T<=L<=g, this implies T−E <= T/2+J <= g/2+J. Put this into (1):

    F <= g+(T−E)/2 <= (5/4)g+J/2 <= (5/4)g+c/2.

Euler therefore gives

    t−g+2c <= (5/4)g+c/2,
    t+(3/2)c <= (9/4)g,
    9g >= 4t+6c,
    m=2t−g <= (14t−6c)/9.

This contradicts the candidate f(t), completing the universal integer bound with its conservative small-base additive constant. Neither the degree-2 clique's asymptotic exact value nor a matching lower for coefficient 14/9 is asserted.

Every local occurrence argument above explicitly refers to actual hidden identity and actual old-word labels; multiple appearances of a physical hidden pole in the same face do not create extra distinct requirements. The special component continues to have the independent rational plane positive control b5-degree2-special-two-T-physical-control-replay.js supplied for the 11/7 proof.
