# Exact moment-identical canonical odd charts on actual YES and fixed-gap NO inventories

**Date:** 2026-12-29. Ordinary mathematical inventory construction, no raw data. This is a method boundary for unconditioned risk moments on a supplied, target-containing canonical policy family, not a lower bound on conditional queries, arbitrary raw chart algorithms, or NP solving. The supplied code relation is easily decoded by Gaussian elimination.

## 1. Regular low-density generator code with linear dual distance

Take n policy bits, m=2n output checks. A bipartite configuration has n input vertices each of degree six and m check vertices each of degree three. Choose a uniform bijection between their 6n labeled stubs. Define B over GF2 with one row per check, one column per input, and entries the parity of stub incidences; the configurations may have repeated input/check incidences, still distinct stub occurrences. Let C=im B ⊂ GF2^m, dimension at most n. Its dual is ker B^T.

We show that with probability tending to one, this dual has minimum nonzero Hamming weight >alpha n for some absolute alpha>0. A size-t subset of checks with even incidence at every input uses 3t stubs. Hence t must be even, and it can touch at most s=3t/2 distinct input vertices. For t<=alpha n, pad its touched set to exactly s inputs. For fixed check set and fixed s inputs, all 3t designated check stubs map uniformly without replacement into input stubs; the probability all land in the 6s stubs belonging to the chosen inputs is at most (s/n)^(3t), since each successive ratio (6s−i)/(6n−i) is <=s/n, or zero if unavailable. Union bound:

  Pr(exists such set of size t) <= binom(2n,t) binom(n,3t/2) (3t/(2n))^(3t)
  <= (K sqrt(t/n))^t

for an absolute K, by binom(N,j)<=(eN/j)^j. Choose alpha>0 so K sqrt(alpha)<1/4. Sum even t>=2 up to sqrt(n) is O(n^{-1/2}); the remaining t<=alpha n terms form a geometrically small tail. Odd t are impossible. Thus the claimed fixed positive dual-distance fraction follows without assuming simple configurations.

The configuration is connected with probability tending to one. Any disconnected component has s input vertices and exactly 2s check vertices, by degree balance, and there is a component with s<=n/2. For fixed such vertex sets, all 6s designated check stubs map exactly onto the 6s designated input stubs with probability 1/binom(6n,6s). Union bound over s:

  sum_{1<=s<=n/2} binom(n,s) binom(2n,2s) / binom(6n,6s).

For small s<=beta n, use binomial upper bound in numerator and binom(6n,6s)>=(n/s)^(6s), giving (e^3(s/n)^3)^s; split at sqrt(n) and choose beta small. For beta n<=s<=n/2 use the usual binary-entropy upper/lower estimates (lower within factor 6n+1), giving at most polynomial times 2^{-3n h_2(s/n)}. Both sums tend to zero. Connectedness and dual distance therefore hold simultaneously with high probability.

Choose a coset offset a∈GF2^m uniformly. For any fixed C of size<=2^n, the number of a within Hamming distance delta m of C is at most |C| times the Hamming ball volume, at most 2^{n+m h_2(delta)} up to rounding (or a harmless polynomial factor). Select delta=1/20, with h_2(delta)<1/2. Hence with exponentially high probability,

  min_{x∈GF2^n} wt(Bx+a) > delta m.

The YES offset is zero; its code contains zero. The NO offset is a chosen far coset. These are existence/randomized construction statements; no assumption on a hidden exact target is used.

## 2. Exact joint low moments on the two uniform policy laws

For every output coordinate subset S with |S| less than the dual minimum distance, the projection C→GF2^S is surjective. Otherwise a nonzero annihilating functional supported in S would produce a nonzero dual codeword of smaller weight. A uniform policy x gives a uniform element of C because every map fiber has equal size. Hence the projected codeword is uniform on GF2^S, and the projected far coset Bx+a is equally uniform.

Consequently all joint coordinate moments involving fewer than d_dual distinct coordinates agree exactly, not asymptotically, between the YES and NO laws. In particular every polynomial expectation in the output bits of ordinary total degree at most d_dual−1 agrees, after reducing repeated bit powers. This includes all aggregate Hamming-weight moments of those orders, arbitrary signed coefficients, and any polynomial risk tilt of that bounded degree. Despite that identity, YES has weight zero and NO has weight at least delta m for every policy. The dual-distance threshold grows linearly in m.

This is a finite-field code moment mechanism. We now embed it in genuine positive exact-one physical inventories with a target-containing odd policy family and a robust fixed-gap NO argument for all physical legal words.

## 3. Explicit positive exact-one logical gadget

Every logical row below is a triple of distinct variable IDs, required to have integer count one. An occurrence of the same input bit in multiple check slots is allowed by the configuration, but each occurrence has its own local complement copy, so no individual gadget row repeats a variable ID.

A local force motif has three rows (P,F,G), (P,F,H), (P,G,H). Subtracting integer equalities gives F=G=H; binary values then imply F=G=H=0,P=1. Keep these force variables private to each XOR gadget. Given inputs x,y, use a private result z, private complements xb,yb,zb, and three rows (x,xb,F), (y,yb,F), (z,zb,F). Add four private selector bits a00,a01,a10,a11 and private r,s. The three rows

  (a00,a01,r), (a10,a11,s), (r,s,F)

force exactly one selector because r+s=1 and the two pair sums are 1−r and 1−s. Finally add rows

  (a10,a11,xb), (a01,a11,yb), (a01,a10,zb).

Thus the one selected case sets x,y to its first/second indices and z to their exclusive-or. Conversely for every binary input pair, choosing its unique selector, the true XOR result, complementary values, force bits and r,s gives an exact assignment, unique for these private variables. Each XOR gadget has 12 logical rows and 14 new private variables, besides its two input variables.

For each code check on its three policy occurrences, use two successive XOR gadgets to compute z equal to the parity of the three inputs. Take q=z if the coset offset bit is zero and q=zb if it is one. Use three more private variables q',p,t, with two alias rows (q,p,t),(q',p,t) forcing q'=q; the backfill p=0,t=1−q always works. Add penalty row (q,q',P) using the P of the second private force motif. It has count one when q=0 and count three when q=1, in the canonical backfill. If all these rows are exact, their forced equations imply q=0 and correct code parity.

Each check has exactly 27 logical rows and 31 private variables, plus its input occurrences. Only the n policy variables are shared across gadgets. Every variable appears at least once and the maximum number of row occurrences is six: the input policy uses one complement row per stub occurrence, the local F uses two motif rows plus three complement rows and the r,s row; selectors, complements, alias variables, P,G,H all use fewer. Logical row count R=27m for both offsets. Connectivity follows from the connected bipartite configuration and each gadget's connected incidence structure, including its input and output rows.

For an arbitrary logical binary word, decode its n policy input values directly. Each predicted nonzero coset code bit q=1 requires at least one bad logical row in that check's gadget, since otherwise the all-row equations just proved force q=0. Distinct check gadgets have disjoint row owners. Therefore

  Q_log >= wt(Bx+a)

for every arbitrary logical word. This bound does not assume local gadget consistency, correct force bits, legal weight, or canonical backfill. In particular the far coset NO has Q_log>delta m. The YES x=0 gives an exact logical assignment. Its canonical policy family (for arbitrary x) gives every logical row count one except penalty rows, with exactly wt(Bx+a) count-three rows and no count-zero/two.

## 4. Actual cubic physical compiler and robust gap

Use the previously accepted 21-fold occurrence-cloud compiler. For clarity its direct construction and charge are included. For a logical variable v occurring d>=1 times, create 3d distinct clone materials, one for each logical occurrence j and payload replica t∈{0,1,2}. For the variable create d left groups and d right groups. Each clone j,t joins left group j and right group j+shift(t) modulo d, with shifts 0,+1,−1. Parallel group edges are distinct clone IDs; the group bipartite multigraph is connected even for d=1,2. Each group vertex has three incident clone IDs; give it two unique private materials p_g,q_g and three equality rows (clone,p_g,q_g), one per incident clone. Also replicate each original logical row three times, using its distinct occurrence clone of the corresponding replica in every payload row.

Sum of logical occurrences is 3R. There are 9R clone materials, 6R group vertices and 12R group-private materials. Equality rows number 18R, payload rows 3R. Thus both physical materials and rows number

  N_0=21R=567m.

Each clone has its two group rows and one payload row; each private material has precisely three group rows. Every physical row has three distinct materials, row triples are distinct, and the incidence graph is connected by the logical connectivity and connected equality clouds. This is an actual proper square cubic inventory. Physical equality row colors may also be supplied by the earlier 21x compiler, but no color property is needed in this moment argument.

For any logical word, its canonical cloud backfill assigns all clones the logical bit and p_g=0,q_g=1−bit, making every equality row exact. A logical row's count is repeated three times. So YES is actual exact; in the canonical odd policy family,

  Q_3=3 wt(Bx+a),  a_0=a_2=0,  W=N_0/3+2 wt(Bx+a).

The family can be overweight before trimming, intentionally an odd-word policy chart. It contains a canonical exact witness whenever one exists: any physical exact word has all equality rows exact, giving consistent logical clones, and hence the code target. We make no claim that the family is the whole physical raw affine odd chart, nor that uniform sampling from that raw chart induces this policy law.

For arbitrary physical binary word, declare a logical variable dirty if its clone bits are not all equal. If every row in its equality cloud were exact, all clones along each group would be equal (same p_g,q_g), and cloud connectivity would force all clones equal. Thus each dirty variable requires at least one bad equality row; these charges are disjoint across clouds. Decode its logical bit by any fixed clone. A clean logical row (one incident only to clean variables) that has wrong integer count yields three bad payload rows. Dirty variables touch at most six logical rows each. If Q_eq,Q_pay are physical bad row counts, then

  Q_log <= Q_pay/3 + 6 Q_eq <=6 (Q_eq+Q_pay).

In the NO, Q_log>delta m by the arbitrary logical word bound. Hence every physical binary word has Q_phys=Q_eq+Q_pay>delta m/6. For an actual legal word, W<=N_0/3. Let a_j count physical rows with exactly j selected materials. Cubic incidence gives sum j a_j=3W<=N_0, so a_2+2a_3<=a_0. The native legal parity defect for complement 1−word is D=a_0+a_2. Therefore Q_phys=a_0+a_2+a_3<=3D/2. Combining,

  D > delta m/9 = delta N_0/5103.

This is a fixed positive legal gap for all legal physical words, not only the stipulated policy family. The YES has exact physical target. No conclusion about matching the distribution of trimmed legal defect follows from the moment comparison.

## 5. Transfer to true connected logarithmic-girth fixed-gap promise

Use the previously accepted full-IID polynomial type-lift fixed-gap theorem, specifically archive dot-research/np-bpp/2026-12-28T1665Z/proofs/B2-native-actual-21x-occurrence-cloud-three-exact-dual-row-colors-ordinary-legal-fixedgap-compiler-delta189-unconditioned-type-IID-loggirth-gap-transfer-supplied-bipartite-rainbow-matching-reduction-proof-NAV-C3-C7-Graph-20261228.md. Its scope is arbitrary proper connected square cubic base of size divisible by three with a fixed legal NO gap, polynomial IID occurrence-type permutations, and same-type repairs preserving fixed-gap with high probability and connected growing logarithmic girth. The present base meets its hypotheses: N_0 divisible by three, proper connected cubic, YES exact or explicit constant delta/5103 legal NO gap. We use that accepted theorem, not a new proof of the lift.

For both bases of the same size choose the same polynomial sheet count L allowed by the theorem. Any type-preserving incidence cover, including all of its same-type switches, repeats every base word to an actual sheet-constant word. Each lifted row of a given base type has exactly its base count on this repeated word, irrespective of permutations or repairs. Thus for each canonical policy x the lifted actual Q_3=3L wt(Bx+a), all other original row counts on this family are one, and each penalty owner has its code coordinate's bit, replicated over sheets. The complete finite YES/NO policy moment comparison therefore remains exact under these lifts, while the fixed-gap NO for all legal words is furnished by the separate accepted full-IID theorem. We do not assert that all lifted odd words are repeated, rank preservation, or moment identities on a raw lifted chart.

If L is bounded by a fixed power of N_0, the comparison holds to degree Ω(m)=Ω(N_0), hence a positive polynomial power of the final size N=L N_0. This is far beyond every fixed polylogarithmic moment degree. The actual ownerwise comparison allows matching corresponding penalty replica rows across YES/NO (all other owners have zero bad indicator on the family). The two incidence matrices themselves are different, and an algorithm can inspect or exploit that difference. A conditional policy query can also reveal the offset immediately by pinning a check's inputs to zero. Thus there is no indistinguishability claim under arbitrary prefix conditioning, arbitrary coordinate gauges, arbitrary policy selection, or input-adaptive algorithms.

## 6. Independent actual finite controls

Fixed generated regular simple check configurations with n=6,8,10 and m=12,16,20. Exact code enumeration gives size 2^n in each, and exhaustive dual enumeration gives minimum dual weight four with 19,12,7 minimum-weight words. Fixed far-coset searches found offsets 3563,17228,384170 (binary mask IDs) with exact distances 3,4,5 from their codes. These finite dimensions are illustrative, not the asymptotic linear-distance argument.

Compiled each zero/coset pair literally using the above positive XOR gadget and equality clouds, producing six actual inventories of respective sizes N=6804,9072,11340, total 54,432 original physical rows. Every row proper, row triple distinct, every material degree three, graph connected. Exhaustive single-XOR private assignment replay (65,536 possibilities across the four fixed input pairs) confirmed unique exact local assignment and correct XOR. Across 2,688 total complete policy words, independently verified 28,740,096 physical row counts, actual Q3 and W as stated, and every literal penalty coordinate against the code bit. YES minimum Q3=0; NO canonical chart minima 9,12,15. Exact aggregate moments degrees zero through three matched for every pair (12 comparisons). Across all 2,344 distinct subsets of at most three output coordinates, independently compared complete binary profile counts under both uniform laws (3,159,296 subset-policy evaluations): all matched the uniform projection law.

Finally 600 fixed random physical legal words, 5,443,200 actual row checks, independent dirty decoding verified Q_log>=predicted code weight, dirty count<=Q_eq, Q_log<=Q_pay/3+6Q_eq, and Q_phys<=3D/2. No finite lifted large-girth implementation is claimed; transfer is the exact type-preserving policy identity and the previously accepted high-girth fixed-gap theorem.

**Conclusion:** unconditioned polynomial moments of a supplied canonical odd policy risk, even exact and degree a positive polynomial power of the actual high-girth size, are insufficient by themselves to distinguish these YES and fixed-gap NO families. Their code is deliberately easy to solve by Gaussian elimination. This does not rule out conditional expectation, representation-aware or raw-chart methods, and does not establish any NP containment or complexity lower bound.
