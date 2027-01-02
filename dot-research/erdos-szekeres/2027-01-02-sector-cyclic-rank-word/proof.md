# Cyclic rank-word Hall conjecture, two-front extension, and exact local/periodic constraints

Scope: actual ordinary planar sector d=1 at zero surplus, K=a+b, a,b>=1, with distinct x,y projections and GP. Definitions as main `sector.md`. The full cyclic Hall assertion below is **UNPROVED**. It would imply the zero-surplus sector bound, hence through the earlier actual uniformization the leading width-two boundary bound. We prove specific structural facts, give exact negative controls to the noncyclic variants, and demonstrate that removing the convex-size hypothesis genuinely breaks the cyclic conjecture even below the proposed cardinality bound. This is not a proof of the remaining ES problem.

## 1. The two directional words

Order actual labels by x; B edges have positive slope, C negative. Ordinary cup<=a, the outgoing B-cap plus outgoing C-cup bound<=b, and C-cup<=1. In particular every C chain is a cap, ordinary B-only cup<=a, B-only cap<=b. We also impose chi<=K=a+b. Where explicitly specified, impose the additional full ordinary cap bound b+1 (the exact D=2 leading boundary subclass).

Perform the ascending actual B-secant event scan, with two integer coordinates initially zero at every label: incoming B-cup rank X and outgoing B-cap rank Y. At each B edge p<q update X_q=max(X_q,X_p+1), Y_p=max(Y_p,Y_q+1), append to q's word H for each unit increase and to p's word V for each unit increase. No other coordinates change. Identical secant slopes never share an endpoint, so ties harmless. By usual monotone-path DP, the final word F_p has exactly the actual max incoming B-cup H count and max outgoing B-cap V count. At the comparator of any B edge the two post-update coordinate states are strictly oppositely ordered: X_q>X_p and Y_p>Y_q. These are lattice vertices on the two cumulative word paths. Because a single monotone word path has totally coordinatewise ordered vertices, neither final word can be a prefix of the other. Later append operations cannot remove these vertices.

Reflect the x order and perform the same construction on the reflected stock; equivalently scan original B slopes decreasing and update original left X for outgoing B-cup, original right Y for incoming B-cap. Reflection reverses both slope signs and the direction of traversal, so a B cup/cap remains cup/cap for this rank count. Denote the word R_p. Its H count is outgoing B-cup, V count incoming B-cap. For original B edge p<q its strict post-comparison inequalities are X_p>X_q, Y_q>Y_p. Again words at any B pair prefix-incompatible. Both words have count bounds (a,b), and every label has possible completions to grade (a,b).

## 2. Cyclic matching conjecture and exact orbit formulation

Let W be all binary words of length K with a H letters and b V letters. For each label p, let its possible words be all w in W for which F_p or R_p occurs as a contiguous cyclic substring of w. Equivalently some rotation of w has the given word at its beginning. (A word of length zero is compatible with all w.) The allowed sets are unions of entire necklace orbits under cyclic rotation.

**Conjecture (cyclic rank-word Hall)**: the actual sector hypotheses including chi<=K imply there is an injection from every label into W using its possible words. The formulation without the extra ordinary cap bound is the stronger conjecture; with that bound it would already prove all D=2 leading width-two coefficients by actual uniformization.

Equivalently, for every collection S of necklace orbits, the number of labels all of whose compatible necklaces belong to S is at most the sum of the orbit sizes in S. This is exactly Hall: the expanded graph uses all distinct rotations as right vertices; any union of left neighborhoods is an orbit union, and conversely a Hall deficit forces an orbit union violating the stated bound. A necklace of period L has precisely L distinct rotations. If all hypotheses hold, this injection immediately gives |P|<=binom(K,a); we do not infer the injection merely from the desired cardinality bound.

We distinguish this proposal from completing either fixed direction individually, completing the union of both fixed prefixes, and allowing either prefix OR suffix without cyclic rotation. All the latter fail in genuine geometry. For example with x=0,...,8 and

    y=(7216,204227,144942,228469,598611,474538,345243,649376,559030),

the actual sector bounds are a=b=3, chi=6, C-cup=1, full cap=4. Its forward words are
    VVV,VVH,VHV,HVHV,VHHH,VHHH,HHV,HHH,HHH
and reflected words
    HHH,VHHH,HHV,HVHV,VVH,VHV,HVV,VVV,VVV.
The union of the forward/reflected prefix and suffix candidate sets on labels 0,7,8 consists of only HHHVVV and VVVHHH. Hence the true maximum matching size of that construction is eight of nine, despite the overall grade having twenty words. The cyclic extension fixes this particular instance. The exact replay uses actual secants and exhaustive matching; the rank words are not arbitrary binary data.

## 3. Two-front version and its own failure

At any common B-slope threshold s between event values (or a tie group of disjoint endpoint comparisons), use only the forward scan events up to s and only the reflected scan events above s. Their respective partial words F_p(s), R_p(s) satisfy
    #H(F_p(s)) + #H(R_p(s)) <= a,
    #V(F_p(s)) + #V(R_p(s)) <= b.
Indeed concatenate the corresponding incoming cup ending at p along slopes <=s with outgoing cup starting at p along slopes >s to get a genuine B-only cup. For caps concatenate the incoming cap with last slope >s (reflected count V) and outgoing cap with first slope <=s (forward count V). At most one edge incident at any tie, and strict concatenation follows from distinct incident slopes. Thus every label has a full grade word beginning with F_p(s) and ending with the reversal of R_p(s), arbitrary middle residual. Such a cylinder depends on a common threshold, not a pointwise unrelated rank budget.

For any original B pair, the comparison lies in one or the other scan. Consequently its two such cylinders are disjoint, either by prefix-incomparability at the forward event or by suffix-incomparability (incomparability of the reflected prefix) at the reverse event. Only C-cliques can share a candidate word at any fixed threshold.

This gives another natural representation: take each label's union of these cylinders over all thresholds, optionally its cyclic closure. It is a distinct representation, not in general a superset of both fixed directional prefix families: at the two extreme thresholds it contains the entire forward-prefix family and the reflected-suffix (reversed word) family. Neither a common successful threshold nor even matching in the union of all unrotated two-front cylinders follows from the actual sector hypotheses. With x=0,...,5 and
    y=(263992,306601,54481,536156,946109,902169)
we have a=3,b=2,chi=5,C-cup=1,full cap=3; every common threshold and their union have maximum matching size five of six. Labels 4 and 5 each have the same singleton union of candidates (native output has degree one for each). Cyclic closure matches all six. Both cyclic proposals remain conjectural. The exact forward and reflected B scan fronts and every slope split are enumerated in the companion verifier.

## 4. A primitive-completion lemma

A binary word f using at most a H and b V has a primitive grade-(a,b) completion (one with period K) whenever both residual letter counts are positive.

Proof: complete the word by any string of all remaining H followed by all remaining V. A second completion interchanges the adjacent HV at their boundary. The two full words differ exactly in two adjacent positions. They cannot both have proper cyclic periods d,e dividing K, hence d,e<=K/2. For K<=3 no mixed nonprimitive word exists. For K>=4 remove the two adjacent differing positions on the circle; the common contiguous substring of length K-2 has both periods d,e. Its length is at least d+e-gcd(d,e): if d=e the requirement is d<=K-2; otherwise d+e<=K-1 and gcd>=1. The elementary Fine-Wilf period bound now gives period g=gcd(d,e) on the shared substring. For self-containment this bound follows by induction on the sum of periods: for p<q, a word of length L>=p+q-g has prefix of length L-p with periods p and q-p, using w_i=w_(i+q)=w_(i+q-p) for i<=L-q. The prefix length meets the new induction bound, is at least p, and copying its p-periodic letters extends the gcd period to the last p symbols; equal periods are immediate. Thus the common circular substring has period g, contains complete blocks of lengths d and e, and each of the full periodic words is its repetition. Since g divides both d,e and K, both full words are identical, a contradiction. At least one completion is primitive.

In particular any label having both residual counts in either of its two primary words has at least K cyclic candidate words. More generally any Hall-deficient label subset of size at most K contains only labels with no compatible primitive necklace. Such a label has at least one coordinate saturated in each directional word. Its directional grade completion is unique in each fixed prefix orientation (remaining letters all of one type), although its rotations may be many. When gcd(a,b)=1, all mixed grade words have full period K, hence no deficient subset of size<=K exists, independent of the convex-size hypothesis. This does not assert the full Hall bound for larger subsets.

## 5. Exact identical-directional-word class bound under the extra cap hypothesis

Assume full ordinary cap<=b+1 in this section. Take an arbitrary group I of distinct actual labels all sharing exactly the same pair (F,R). We prove that the common cyclic candidate set has cardinality at least |I|.

If |I|=1 this is immediate. Otherwise every pair of labels is C by the B-comparison prefix incompatibility. The entire group in x order is a strict actual C-cap chain. Thus |I|<=K from chi<=K. If its common neighborhood contains a primitive orbit, that orbit alone has K words. Otherwise Section 4 implies at least one coordinate saturated in each of F and R.

Every C successor at a point forces its outgoing B-cap rank <=b-1 (its outgoing C-cup rank is one); hence the common F word has V count<=b-1 and therefore H count=a. Every C predecessor forces outgoing B-cup<=a-1 (prepend the negative incoming C edge to any positive B cup); hence the common R has H count<=a-1 and V count=b. At the earliest point of I take a longest incoming B-cap of b edges and append the actual C-cap chain through all remaining I in order. The positive B slopes precede the negative C slopes, and the C chain is decreasing by d=1, so this is one real cap of b+|I|-1 edges. The extra cap assumption gives |I|<=2. Every grade with a,b>=1 is mixed, so any compatible necklace has at least two rotations. This proves the exact claimed bound.

The theorem excludes identical-pair deficient groups not merely computationally but in all dimensions. It does not prove Hall for a mix of different directional word pairs, even if they have the same neighborhood. Without the extra ordinary cap restriction the same argument only bounds the group from both the cap and its rotated version by min(a,b) when no primitive orbit is compatible: the rotated full cap bound is then chi-1, and old C caps become rotated positive caps followed by reverse old B-cups (negative); use the incoming B-cup a at the final group point. This weaker bound need not suffice for a short periodic orbit.

## 6. Structure of the alternating necklace, and the exact role of chi

A particularly restrictive neighborhood consists of ONLY the period-two alternating necklace. It can occur only when a=b=m, K=2m. Write P=HVHV...HV and Q=VHVH...VH, the two rotations. Let S be the labels whose complete cyclic neighborhood is this necklace.

The primary words are prefixes of alternating rotations after rotation; since no primitive completion exists, each has one saturated coordinate by Section 4. Hence a unique full grade prefix completion in {P,Q}. The unfinished word has at most one residual letter (an alternating prefix with one count saturated). Denote the forward and reflected completed words by F*,R*.

A label cannot have (F*,R*)=(P,P): F begins H, so its earliest incident B-slope event is incoming (an outgoing B event would create a V first). R*=P implies full outgoing B-cup m: a residual, if any, is V (P ends V). The smallest incoming B slope is strictly smaller than all outgoing B slopes, so prepend that edge to an outgoing B-cup of m, contradicting the cup bound. Similarly (Q,Q) is impossible: the first forward event is outgoing, while R*=Q gives full incoming B-cap m; append that minimum-slope outgoing edge to this cap (all incoming slopes larger) to exceed the B-cap bound. Thus only types (Q,P) and (P,Q) occur.

For a forward scan lattice path with completed word P, every prefix has coordinates either (t,t) or (t+1,t); for Q, either (t,t) or (t,t+1). At any B edge p<q, a state for p with Y_p>Y_q and a state for q with X_q>X_p can therefore occur only if F_p*=Q and F_q*=P: same-phase paths are comparable, and the other orientation is impossible by their one-unit difference. In reflected order the corresponding inequalities require R_p*=P and R_q*=Q. Consequently every B edge between S labels goes from type (Q,P) to type (P,Q), in true original x order. The first type has full outgoing B-cap m (F*=Q ends H) and outgoing B-cup m (R*=P ends V). It has no C successor or predecessor anywhere in the original stock by the same sector prepend and second-direction restrictions as Section 5. Thus at most one such label, and if present it is earlier than every other label of S. The second type has full incoming B-cup m and incoming B-cap m; any two such labels form a C pair. They form a C-cap chain, so under extra cap<=m+1 there are at most two of that type. This proves |S|<=3 in the extra-cap model, with a single remaining possible period-two Hall deficit: one (Q,P) followed by two (P,Q).

That pattern genuinely exists if the chi restriction is removed; therefore the use of convex-size geometry cannot be bypassed. The following fifteen-point integer stock is a smaller explicit instance (not an oversized-stock pigeonhole):
    (69000,1000),(85000,3000),(1446000,4000),(1459000,5000),
    (1462000,6000),(1565000,7000),(1581000,9000),(33222000,10000),
    (33238000,12000),(33341000,13000),(33344000,14000),
    (33344001,13999),(33357000,15000),(34718000,16000),(34721000,17000).
It has actual a=b=3, C-cup=1, full cap=4, chi=7 (violates chi<=6), and fifteen points < twenty grade words. Labels 3,10,11 have compatible cyclic neighborhoods exactly {HVHVHV,VHVHVH}. The true cyclic Hall maximum is fourteen, so this three-label obstruction survives arbitrary matching of all other labels. The mixed-front cyclic closure also fails on the same stock. This controls the necessity of the omitted hypothesis rather than refuting either actual sector conjecture.

The natural stronger endpoint-saturation conjecture H(p,q)=a+b for an actual opposite-phase B pair in S is **false**, even with the extra cap hypothesis and even when q is itself a C source. A six-point exact counterexample has x=0,...,5 and
    y=(39181,49365,828080,834557,65412,859444).
Here a=b=2, C-cup=1, chi=4, full cap=3. Label p=1 has F=VHV,R=HVH, type (Q,P), and q=3 has F=HVH,R=VHV, type (P,Q). But U(p,q)=1,C(p,q)=2, so H=3<4. Label q has a genuine C successor (label 4). The exact default native control logs the actual counterexample from the stock stream, rejecting the proposed endpoint lemma rather than interpreting the numerical search as proof.

This also clarifies the remaining triple obstruction. If the unique (Q,P) and both (P,Q) labels are present, a full B-cap from the former to the first (P,Q) could append the C edge to the second, but one still needs a full cup with those same extremes (or a different shared extreme). Endpoint saturation alone cannot supply it. The local alternating three-label classification and the two cyclic conjectures remain as stated; the six-point counterexample is NOT a cyclic Hall failure.

## 7. Replay

The companion standalone Node.js verifier uses exact integer homogeneous geometry for GP, actual secant order, cup/cap DP, forward and reflected scan rank words, explicit grade words and matching, and all possible common B thresholds. It verifies the three negative controls and one actual sharp a=b=3,chi=6 twenty-point instance from exploratory search, with all rank constraints checked exactly. The random control loop independently checks actual sector constraints and the stated repeated-pair and alternating-structure bounds; for any table with either fixed direction Hall already satisfied cyclic matching is automatic, otherwise it runs all matching variants. The exact finite outputs are not a theorem for cyclic Hall; endpoint saturation is explicitly false by the logged counterexample. Exploratory near-boundary optimization was only numerical candidate generation; the selected finite integer stocks are certified by this exact source, and only those appear as mathematical controls.
