# Feige triple-deficit native compiler: exact base chart and blind rank-light source reconstruction

Frozen 2026-12-27. This analyzes the actual base construction in the parent bridge
 root-b2-native-independent-feige-triple-deficit-compiler-all-word-entropy-loggirth-promise-reduction-20261227-proof.md
No raw instance scan and no new random lift. This is a bridge-specific algebraic/source recovery theorem, not the rank-safe probability theorem or a general solver. It distinguishes GF2 constants, real chart, and exact physical zero/selector constraints.

## 1. Actual base compiler definitions

Start from the proper ordinary Feige exact-five 3CNF source on n original variables, m=5n/3 clauses. For connectivity add the stated connector clauses, each with two original-component representative variables and a fresh positive variable occurring only in that connector. Write M for total clauses and n_c for total actual source variables including fresh connectors. Original variables still occur at least five times; each fresh connector variable once. If no connectors, M=m,n_c=n. There are 3M actual occurrence IDs i, cyclically ordered within each source variable.

For each occurrence i introduce partial material labels a_i,b_i and external zero labels z_i,z'_i, with actual rows
       (a_i,b_i,z_i),       (a_i,b_next(i),z'_i).
For EACH external zero label z use four distinct private labels p,r,s,t and actual rows
       (p,r,z), (p,r,s), (z,s,t).
For each occurrence also introduce private h_i,l_i and the row
       (h_i, neg_i, l_i),
where neg_i=b_i for an original positive source literal and neg_i=a_i for an original negative one (a is the chosen source bit and b its complement). For each original or connector source clause with its three occurrence IDs 1,2,3 add actual row (h_1,h_2,h_3). All rows have intended exact-one truth. Every distinct private label and occurrence ID is physical.

There are 14 partial labels and nine partial rows per occurrence, plus one row per source clause: V=42M,R=28M. Every partial material degree <=3. The completion takes three disjoint copies of the partial rows and materials. For each missing incidence slot j of each partial label x, add two private fresh labels u_j,v_j and three rows
       (x_1,u_j,v_j), (x_2,u_j,v_j), (x_3,u_j,v_j).
Missing partial incidence count 3V-3R=42M, so completed native square cubic base has N0=3V+2(42M)=210M actual labels and rows. Each label degree3, each row three labels. We use the parent's connectedness and physical base conditions; no claim that this base itself has large girth.

## 2. Exact affine parity chart of the partial stock

Use GF2, each original exact-one row implies odd equation (RHS 1). The partial system is explicitly parametrized as follows.

Choose every a_i,b_i independently (6M bits). Then
       z_i=1+a_i+b_i,   z'_i=1+a_i+b_next(i).
For every external zero z:
       s=z,   t=1,   r=1+p+z,
with p arbitrary. This follows from the two p,r rows and third z,s,t row; importantly parity alone does NOT force z=0. There are 6M independent p parameters.
For each source clause choose h_1,h_2 independently, h_3=1+h_1+h_2, and set
       l_i=1+h_i+neg_i.
These contribute 2M independent h parameters. All row equations now hold, and every parity solution is obtained uniquely in this parametrization. Thus partial affine dimension 6M+6M+2M=14M, rank 28M (all partial rows independent over GF2). The occurrence gradient identity
       z_i+z'_i = b_i+b_next(i)
is exact in this chart; pinning both external zeros kills the occurrence gradient and enforces cyclic equality of all b_i in a source variable. This is a real physical row-derived identity, not an assumed source label.

The analogous real affine chart of the partial equations Bx=1 is obtained by replacing the formulas with
       z_i=1-a_i-b_i, z'_i=1-a_i-b_next,
       s=z, t=1-2z, r=1-p-z,
       h_3=1-h_1-h_2, l_i=1-h_i-neg_i.
Its real dimension is also 14M. In contrast to GF2, t is not constantly 1 in the real affine relaxation. The parity constant below is a Boolean-target valid pin, not a claim about every real fractional solution.

## 3. Full cubic base ties and dimensions

For each missing slot j, the three new rows immediately force x_1=x_2=x_3 in GF2 (and in R, by subtraction), with u_j free and v_j=1+x+u_j (real v_j=1-x-u_j).

It remains to check that ALL partial labels, including degree-three exceptions, have copies tied. A zero gadget's p,r,s have degree2 (each appears in two of its gadget rows), t degree1 and hence each has a deficit slot tying copies. External z has degree3 (one occurrence equation plus its two gadget rows involving z), but s=z in both affine charts, so z copies are tied as well. Each occurrence a_i,b_i has two cycle incidences, even if a cyclic variable has only one occurrence (then these are two distinct rows with different zeros). Exactly one is used as neg_i in the selector and has degree3; the other degree2 and hence tied by completion. Their complement row with tied z_i forces the degree3 label copies tied to each other as well. Each h_i degree2, l_i degree1, directly tied. This exhausts all partial labels. Therefore there is precisely one partial affine parameter family shared across three copies, plus one independent u bit/coordinate per slot. No extra copy-dependent partial modes survive the actual base completion.

Full base GF2 affine dimension and full base real affine dimension are both
       d0=14M+42M=56M.
Allones is one odd GF2 solution. Equality of the two homogeneous dimensions will be useful for rank-light lifts.

## 4. Actual exact-one pins and reduced chart

For every external zero gadget, parity makes t constant1: XOR of its three actual rows has support {t} and RHS1. Since full exact targets are Boolean odd solutions, the actual material t is identically 1 on every exact target, even though not on the full real relaxation. The row (z,s,t) then forces z=s=0 on exact solutions. The two p/r rows become p+r=1. The two deficit slots of every t label also have each of their two private materials u,v forced0 by their rows containing x=t=1. Thus pin all constant-one t material readouts, propagate physical exact-one constraints to all their co-row zero labels. Compute the restricted parity affine chart.

On this chart all z,z' and s are zero; a_i+b_i=1 and a_i+b_next=1 enforce one source bit per variable. Source variables and all occurrences with that variable have their actual a/b readouts complementary; the gradient identity of Section 2 is explicitly killed. Each h clause still has two independent parity degrees; each l_i determined as before. All 6M p variables remain free with r=1+p. There are two missing slots per t label (6M labels), so 12M of the 42M private slot phases were pinned to zero; the remaining 30M are free. Hence the restricted parity affine dimension is
       d_pin = n_c + 6M + 2M + 30M = n_c+38M.
The exact-valid real affine restriction (interest only in exact solutions) has the same dimension and same free parameter sets, with complements arithmetic rather than XOR. This follows directly by imposing t=1 (or z=s=0) in the real formulas. These are actual material-coordinate pins, not arbitrary source linear relations introduced without row meaning.

No other constants are necessary in the restricted chart: every source bit is independent, every p independent, each h clause readout nonconstant, each l has both an independent clause and source contribution, and each remaining u slot phase independent. Before these pins, t is exactly the constant material type in the base parity chart, since z,z' are nonconstant from independent a,b and every private parameter listed above is free (v of a t slot is equal to u but nonconstant until exact pin). Detection of all t pins can therefore be purely from raw affine chart constants under correct fiberconstant acquisition.

## 5. Exact raw normal dictionary and one-pass mechanical reconstruction

We detail the reconstruction on the correct lifted fiberconstant parity chart (acquisition conditions in Section 7). No source occurrence labels, connector labels, base material IDs, or target bit string are given to the reconstruction algorithm. It operates on physical rows and exact affine readouts computed from the actual matrix and valid pins.

Represent each physical bit as affine readout f_v=epsilon_v+ell_v(z) in the full restricted parity coordinate space. Group by actual nonzero **linear normal** ell_v, keeping the affine offset/sign of every occurrence. Equal linear normals may have opposite offsets, so do not confuse normal alias with identical actual bit. Constant rows and rows with zero normals are simplified by their exact row truth table. In the correct chart:
- every affine rank-one physical row with one constant0 has two complementary bit readouts, hence is automatically exact-one;
- any row containing a constant1 had its two other actual bits pinned0 by the preceding propagation;
- all-constant rows are exact under this parametrization.
Thus the only remaining nontrivial constraints are rank-two physical rows with three distinct nonzero normals summing to zero. Deduplicate these by their actual unordered normal triple, verifying that all copies have the same actual affine readout triple/associated offsets. In the correct chart this is true by the explicit dictionary below. On an arbitrary candidate chart where such verification fails, do not replace different physical constraints with one. One may instead store full affine row types and decline the claimed reconstruction.

The dictionary of nonconstant linear normals in the restricted chart has these independent parameter signatures:
- S_v, one independent normal per actual source variable; all a_i,b_i of its occurrences have this same normal, with opposite physical affine offsets.
- P_g, independent per external zero gadget; p and r have this normal with opposite offsets.
- H_{c,1},H_{c,2},H_{c,3}=H_{c,1}+H_{c,2}, three distinct nonzero normals of one independent rank-two plane per source clause c. Different clause planes and all S/P axes are mutually direct.
- L_i=H_i+S_{var(i)}, the selector l_i normal. These are all distinct from each other (H_i distinct) and from any prior normal types.
- For each remaining deficit slot j, a private independent U_j; the other label's normal is U_j+ell_x. If x is pinned0, these are the same normal and its exact row is the tautological complementary rank-one kind. If x is nonconstant, the two U_j-based normals are distinct nonzero and unique to this slot, because ell_x is a partial label normal independent of ALL slot axes. Both differ from all prior and all other slot normals.

Consider the deduplicated hypergraph of the rank-two normal triples just defined. A leaf normal means degree one in this **deduplicated rank-two row-type hypergraph**, not physical material occurrence degree. Initially its degree-one normals are precisely the private U_j and U_j+ell_x of the nonconstant deficit slot rows, each appearing only in that private rank-two line. To prove no accidental leaf:
- every source S_v occurs in at least one selector line and, for each occurrence, the a/b label not used as neg has degree2 in the partial stock and supplies a distinct nonconstant deficit line anchored at S_v; hence degree>=2;
- each H_i occurs in its selector line, its clause line, and a nonconstant deficit line since h_i degree2 in partial;
- each L_i occurs in its selector line and its two nonconstant deficit lines since l_i degree1;
- each P_g anchors at least two distinct nonconstant deficit lines, one from each of p,r degree2.
All these lines are distinct by their independent slot/selector normals. Constant-x slot rows have rank-one and do not enter this hypergraph. P/U normal types absent from rank-two rows do not count as leaf degree one.

Consequently the set of rank-two row types with at least TWO leaf normals in this initial dictionary is **exactly the set of nonconstant deficit-completion row types**. One simultaneous pass identifies them, not an arbitrary repeated peel that could later remove source constraints. Such row type has an actual anchor bit x and two genuine private bits u,v with exact constraint x+u+v=1. It is existentially removable for the upstream semantic quotient with exact backfill: when x=1 choose u=v=0; when x=0 choose one of u,v=1. Their affine relation and independent slot phase allow either feasible case. Physical copies/lift rows of this type have the same actual affine readouts, not independent hidden values. Keep the true row IDs for backfill/validation. All other physical rank-one or constant equations stay accounted for as automatically exact under the correctly pinned/affine chart. The removed private phases can be assigned after upstream values.

After this ONE pass, the remaining rank-two types are exactly:
- selector triples {H_i, S_{var(i)}, L_i};
- clause triples {H_{c,1},H_{c,2},H_{c,3}}.
Their deduplicated degrees are now: H_i degree2 (its clause and selector); L_i degree1; S_v degree equal its number of source occurrences (each selector distinct because H_i unique); P and slot normals absent. In particular every clause row has NO leaf normal, and every selector row has at least its L_i leaf. Thus raw mark the no-leaf triples as clause rows and their vertex set as selector-head normals. Every other remaining rank-two row has exactly one such head normal in the correct chart. For each head normal there is exactly one clause row and one selector row. This structural check is mechanical. It separates selectors from clauses without the decoder knowing any source-variable identity.

In a selector row of an original clause, the remaining two normals consist of a leaf L_i and a source normal of degree>=5 (original Feige variable occurs exactly five plus connectors if used). The fresh connector variable instead has degree1, so its corresponding selector has two leaf normals; each connector clause has a fresh variable with that property. Such two-leaf selector is fully freely extendable for either selected h bit, since its two remaining labels satisfy h+u+v=1 with private normal flexibility. In particular its h can be chosen true and both leaves false. We can therefore mark each clause with such a two-leaf selector as a connector and ignore it for the original-source satisfaction test, keeping it for later exact completion. No original clause has this property under the stated exact-five original-source occurrence and proper connector construction. We have recovered the actual original clause count and incidence pattern (up to variable/row renaming).

## 6. Signs, exact equivalence and full physical backfill

For every recovered original source normal S_v choose an actual representative bit y_v with that normal, by any fixed physical-ID rule. Its affine offset gives a gauge for y_v. In each associated selector row, read the offset of its actual neg_i bit: it is either y_v or 1-y_v according to the original source sign relative to this recovered gauge. The exact selector row
       h_i+neg_i+l_i=1
with Boolean labels allows, after minimizing over its private l_i, exactly the condition h_i+neg_i<=1. In other words, if h_i=1 the corresponding recovered literal 1-neg_i must be true. The actual clause row imposes exactly one true h among its three occurrence heads, so the three selectors together are existentially equivalent to the OR of the three recovered signed literal bits. This determines the source literal signs without knowing which original variable was called a/b or the original satisfying assignment. The h variable's own actual affine offset is retained; it is its physical truth bit that is set to 1, not an arbitrary homogeneous parameter.

Necessity: any native exact word in the correctly pinned fiberconstant chart restricts to a recovered source assignment satisfying every original source clause, since each clause selects one head whose actual literal is true. Fresh connector clauses were omitted only because they can be satisfied by their private fresh variable.

Sufficiency and mechanical backfill: given any satisfying assignment of the recovered ordinary source, set each actual representative source bit by this assignment, with complementary aliases obtained from the chart. In each original recovered clause choose any one true recovered literal and set its actual h bit 1, the other two 0; set each selector-private actual l bit to 1-h-neg. These are Boolean and satisfy the physical selector/ clause types. For each ignored connector clause choose its two-leaf selector as selected h=1 (other h=0); set both of its leaves0 and fill other selectors accordingly. This chooses its fresh positive source literal when viewed in original labels, but the raw backfill only needs the private two-leaf physical row truth. The corresponding h clause parity parameters are independent across clauses and compatible with the chosen one-hot triple. Source parameters are independent. Choose p/r and any other free complementary actual phases arbitrarily. For each removed nonconstant deficit line, assign private pair u,v as above given its actual anchor. For constant0 deficit lines choose the complementary free phase arbitrarily; pinned t slots already zero. All these choices lie in independent chart axes (S, separate H planes, P, U); the determined L/V forms agree with the chosen exact values. Thus the physical chart can be backfilled by solving its linear affine equations with the assigned representative actual readout pins; correct-chart independence guarantees consistency. This is a fully raw procedure, not a need to identify original deck fibers after solving. Finally verify EVERY original physical native row exact-one, including all duplicates and lift rows. In the correct chart their actual affine triples agree with the completed row types, so this verification passes. In any merely proposed chart, do not accept without full physical verification.

The reconstructed ordinary source is exactly the original Feige formula up to variable gauge, variable/row permutation, and deletion of the explicitly dummy connector clauses. It need not have any easier general structure. Thus even a perfect gradient/alias quotient does not by itself solve the hard source; it recovers its exact original nonlinear constraints. This is a precise bridge-specific reconstruction rather than a generic rank-reduction claim.

## 7. Conditional raw rank-light quotient acquisition and real rank consequence

Assume the actual high-girth inventory is a typed per-incidence lift of this cubic base with L copies per base label, including any type-preserving repair. Let K be its raw homogeneous GF2 kernel. The fiberconstant subspace K0 is exactly the repeats of the base kernel, dimension d0=56M. If actual extra dimension r=dim K-d0 is small, its annihilator H in K* has rank r and is spanned by actual normal differences p_u+p_v of labels in the same base fiber: intersecting the corresponding hyperplanes is precisely the condition of being constant on each fiber and hence belonging to K0. This is a correctness/existence statement; no fiber labels are supplied to the algorithm. Allones is a particular repeated odd word, so restricting homogeneous parameter to H=0 selects the entire repeated-base parity affine chart, with no unknown affine offset or exact target bit. Enumerating a rank-r basis from all actual pair differences (N^2 possibilities) includes the true H. The rank-light enumeration idea is known adjacent work; its application to the explicit chart above is the stated use. If r=0 it is unnecessary. Runtime N^{O(r)} times recovery/backend, so QP for r=O(log N); r need not be universally small. In a correct chart every affine physical readout class count and row-type count is a multiple of L (known lift size in the reduction), providing a mechanical optional filter but not a proof a candidate equals H. All branch outputs must pass full original row verification. A failed candidate/recovery is UNKNOWN unless independent exact proof is available. Even successful correct recovery leaves the actual hard source solver unresolved.

Moreover, the repeated real base kernel has dimension d0=56M by Section 3. For any integer incidence matrix, rank_R >= rank_GF2 (a nonzero mod2 minor is a nonzero integer minor). Hence real raw nullity between d0 and d0+r; in a rank-safe GF2 lift (r=0) the full real kernel is also precisely repeated base. More generally real extra dimension e<=r. This conclusion follows from this compiler's equal base dimensions, not from any arbitrary lift rank claim.

No proof here that the parent's random gap-retaining realization simultaneously has r small or that its switch repairs retain a rank-safe property. Those probabilities/compatibility require an independent theorem with actual hypotheses. This is a conditional raw quotient acquisition and exact reconstruction theorem, plus the strict structural observation that the residual source can be the original arbitrary proper Feige source. There is no NP inclusion, low-width claim, or source-girth inference. Independent audit requested.
