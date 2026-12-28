# Strict full integer defect-affine lattice method boundary: cone over K6 with disjoint outer triangles; growing actual fixed-gap cubic NO

2026-12-28, C3. Companion to the polynomial exact integer evaluation lattice by diagonal Möbius/HNF closure (21,290 bytes). A true unsatisfiable rank-six logical odd chart has ZERO in the full INTEGER affine lattice of its count-three defect profiles, not merely all tested congruences or a mod-two relaxation. Gluing actual row-disjoint modules yields a proper connected square cubic physical family with a fixed positive arbitrary-legal gap, yet the entire exact physical integer defect-affine lattice contains zero. This is an obstruction to this certificate representation, NOT a complexity lower bound. No new raw instance or sampled lift. On verified exact-repeat accepted lifts the affine-lattice failure persists; the high-girth fixed-gap guarantee needs the separate inherited joint-good gap event.

## 1. Explicit actual proper logical cone module and exact NO proof

Use six indexed logical materials a_1,...,a_6 and fifteen actual logical materials c_ij for 1≤i<j≤6. Include the fifteen actual positive proper ternary rows

       (a_i,a_j,c_ij),  1≤i<j≤6,

and these two additional actual rows

       (c_12,c_13,c_23), (c_45,c_46,c_56).

There are M=17 rows, all distinct, connected actual material-row incidence. Each a_i occurs five times, each c_ij occurs once or twice. The true homogeneous binary normal chart is exactly rank six: a_i independent, c_ij=a_i+a_j in the normal space, and the last two rows tautologically satisfy their homogeneous XOR. Every linear functional φ on this measured rank-six space gives a true odd word, selected bit 1−φ(t) on the actual label t. Write x_i=φ(a_i)∈{0,1}, and c_ij evaluation x_i XOR x_j.

In a true odd word, the count-three defect indicator q of a row is 1 iff its three homogeneous evaluation bits all vanish. Thus a cone row has integer value

       q_ij=(1−x_i)(1−x_j)=1−x_i−x_j+x_i x_j,                  (1)

and an outer triangle on a,b,c indices has

       q_abc=1−x_a−x_b−x_c+x_ax_b+x_ax_c+x_bx_c.                (2)

Indeed outer edge evaluations vanish exactly when the three x bits are all equal. These formulas also follow directly from q=1−sum(homogeneous eval bits)/2.

If all actual rows count one, the word is odd and all its q vanish. From (1) at most one of the six actual x_i is zero. But (2) requires each of the two disjoint index triples 123 and 456 to have both bits present, so at least two x_i are zero. Contradiction. This proves impossibility for ANY actual arbitrary Boolean word, since an exact word must be odd, not just a selected phase parametrization. True minimum Q3 for odd words is at least one (no exact minimum needed here).

## 2. Full integer affine lattice accepts the impossible target exactly

Consider the full vector q indexed by the seventeen actual rows, and its integer affine hull

       L_q = { Σ_w m_w q(w) : m_w∈Z, Σ_w m_w=1 },

where w ranges over all TRUE odd words of this actual logical chart. All coordinates are actual row IDs. The integer affine hull is exactly q(0) plus the integer span of the vector coefficient columns of the nonempty multilinear expansion in (1)–(2). Proof: each true evaluation q(x) is the constant plus a sum of those coefficient columns for supported monomials. Conversely, each nonempty multilinear coefficient column is by ordinary integer Boolean-lattice Möbius inversion a signed integer combination of true vector evaluations with coefficient sum zero. This is true for all degrees, here only singleton/pair columns survive. In particular independent FORMAL integer values on the singleton and pair coefficient columns are allowed for affine-lattice membership; their products need NOT be consistent as actual Boolean values.

Take formal singleton coefficients

       X=(1,1,0,1,1,0),

and for all fifteen distinct pair columns the formal integer coefficients

       Z_ij=X_i+X_j−1.

These are integers in {-1,0,1}, including Z_36=−1. Equation (1) evaluated on these formal coefficients gives zero on EVERY cone row. For a triple abc, the formal value of (2) is

       1−Σ X + Σ Z = Σ X−2,

since each local singleton occurs in exactly two of the three pair expressions for Z. Both designated triples have sum X=2, so each outer row also has formal value zero. Hence

                         0 ∈ L_q exactly over Z.

There is NO actual odd word attaining this vector by §1. The formal negative pair coefficient is not a Boolean bit. This is not a merely modular consistency claim: the preceding integral Möbius argument gives exact affine membership. Therefore every single-modulus or full integer congruence test valid for the entire affine hull also accepts zero. The previous exact HNF closure computes a true lattice and correctly returns membership, not a bug in acquisition. Any algorithm inferring YES solely from membership is unsound. Conversely, the valid use of lattice NONmembership as a NO certificate remains entirely sound.

## 3. Growing connected logical chain, exact global affine membership

For any integer s≥1 make s actual copies of §1, and join successive modules by identifying one a label per adjacency. Specifically reserve a_1 as the left port and a_2 as the right port in each interior module, both distinct and both have formal coefficient X=1; identify a_2 of module i with a_1 of i+1. For endpoints use only the needed port. All original row IDs retained. Only one actual material shared per adjacent pair, no other logical labels identified; thus all actual rows still proper and distinct. Each c material remains private to its own original module. Shared a labels have actual degree ten (five from either module), others degree at most five. The incidence is connected.

The full homogeneous chart still consists exactly of independent a labels with these true shared-port aliases, and the c labels determined by their XOR pair. Its true rank is 6s−(s−1)=5s+1. Each designated outer triangle remains homogeneous automatically. No extra relations or hidden constraints. All nonzero a and c forms distinct except the intended shared a identifications. The full true odd phase space is arbitrary evaluation on the independent global a labels.

Every arbitrary logical Boolean word violates at least one actual assigned row in EACH module by §1. The s modules own disjoint actual row sets even where a material is shared. Therefore if Q_logic counts actual rows of selected count different from one, Q_logic≥s. Total M=17s.

For exact global affine membership, assign each global independent singleton column the coefficient X prescribed locally; this is well-defined on shared ports because they both have X=1. Formal coefficients on each actual pair of distinct a labels appearing in any local formula similarly use Z=X_i+X_j−1. There is no conflicting prescription (even if a pair happened to recur, the same rule would apply); other global pairs not appearing in any actual row formula may be set arbitrarily. All global q coordinate polynomials still of degree at most two, using these same global independent variables. Integer Möbius inversion on the full global cube therefore puts 0 in the actual whole integer affine hull, not a fictitious product of independently chosen local affine points. The chart rank grows linearly.

## 4. Actual proper connected square cubic 21× occurrence-cloud completion and fixed-gap proof

Use the same verified ordinary native occurrence-cloud construction as prior C3 PG line chain and NAV cloud mothers. For each logical material of degree d≥1 create 3d distinct physical clones, one per occurrence in each of three payload copies; replace every logical row by its three distinct physical clone rows (one clone per occurrence). To supply the remaining two incidences per clone, use two partitions of its 3d clone list into d triples. The first partition consists of {3j,3j+1,3j+2}, j=0,...,d−1; the second consists of {3j+1,3j+2,3(j+1) mod 3d}. Each triple is three distinct clones, including d=1 where the two triples have the same clone set but DISTINCT private materials. The incidence graph on clones connected through the union of these partitions. For every triple, introduce TWO new private physical materials p,q (unique to this actual triple), and three physical equality rows (a,p,q), one for each actual clone a in that triple. Every clone now has exactly three distinct row incidences (one payload, one from each partition); every private p,q appears in exactly the three rows for its own triple. All rows proper and distinct; different equality triples use different private IDs even if same clone set. Every original logical label cloud connected; base logical incidence connected, hence actual physical incidence connected.

The total logical material degree sum is 3M. Physical clones: 9M. Equality triple groups: 6M; private material count12M; equality rows18M; payload rows3M. Thus exactly N0=21M=357s actual materials and actual rows, each physical degree3 and proper 3-uniform. N0 divisible by3. This is the regular native base, with short girth allowed at this stage.

If every physical row count one, each equality triple forces its clones' selected bits equal, hence every clone cloud consistent and all logical rows exact. The converse follows by making each group's clones equal to the logical bit X_sel, then setting p=0,q=1−X_sel. More generally, for EVERY TRUE logical odd word, the SAME completion gives all actual equality rows count one, payload rows odd (count one or three), hence a TRUE physical odd word. Private values here are actual selected Boolean bits, not the formal affine coefficients used in §2. The resulting physical q vector equals the logical q duplicated three times on actual payload IDs, and zero on actual equality IDs.

This last map E: q_logical→q_phys is a fixed INTEGER linear map, independent of the odd word. Apply it to the exact integer affine combination established in §3 with sum of coefficients one. Each term is the defect vector of an actual physical odd word after the indicated private completion; their integer affine combination equals E(0)=0. Thus zero belongs to the FULL exact affine hull of all TRUE physical odd q vectors (even restricting to these completions suffices). The exact polynomial original incidence-based lattice test therefore accepts the false zero Boolean target even on actual native proper cubic inputs. All physical row IDs and duplicate payload copies are accounted.

To prove the physical arbitrary-legal fixed gap separately, write Q_phys for number of actual physical rows with selected count other than one, and split it into payload and equality portions Q_payload,Q_eq. Every nonuniform clone cloud owns at least one actually failed equality row: if all equality rows in that cloud exact, its two triple partitions force global clone consistency. Clouds have disjoint equality row owners. Each cloud contains at most 3*10=30 clones, so majority repair to a common logical bit changes at most fifteen clones per nonuniform cloud. Every changed clone occurs in precisely one payload row, no extra multiplicity. Majority on all clouds therefore yields a logical word with

       3 Q_logic ≤ Q_payload +15 Q_eq ≤15 Q_phys.

The factor three counts the actual distinct payload copies of EVERY majority-rounded logical failed row. Each is either a formerly failed payload row or touches a changed clone (one payload per clone). Since Q_logic≥s, Q_phys≥s/5 on all arbitrary physical words.

Now impose the genuine native legality W_selected≤N0/3. Let n_j count physical rows of selected count j=0,1,2,3. Then 3W_selected= n_1+2n_2+3n_3 ≤N0 gives n_2+2n_3≤n_0. Actual native parity defect D=n_0+n_2 (equivalently parity of complement rows), and Q_phys=D+n_3≤(3/2) D. Hence

       D ≥ (2/3) Q_phys ≥ 2s/15
         = N0/(357*15/2)
         ≥ N0/2678.

This is a TRUE fixed positive gap for every legal word in the growing actual base, independent of the odd affine-lattice failure. No inference of a legal gap from the arithmetic hull alone.

## 5. Scope under subsequent typed high-girth lift

Under the earlier verified polynomial-width full-IID same-pool compensated exact-repeat lift theorem, the proper connected base above is within its base hypotheses. On its stipulated accepted joint-good event, logarithmic native incidence girth and fixed positive allword/legality gap transfer hold (possibly smaller positive constant); exact kernel repetition alone is not a fixed-gap proof.

For the affine-lattice obstruction itself, even exact rank retention is unnecessary. Every true base odd word repeats to a true actual typed-cover odd word: row count identical on its L copies after arbitrary same-type matching permutations and permitted same-pool switches. The physical q profile is therefore the base q profile repeated L times by a fixed integer row-copy map. Repeating the same affine combination of §4 proves zero in the lifted actual integer affine defect hull, even if the lifted chart has additional odd phases. Hence on the JOINT-GOOD high-girth fixed-gap NO family, the strongest full integer affine-lattice certificate still cannot exclude the all-zero target. No actual large lift was run here.

This strictly delineates the new polynomial lattice theorem's role: exact global common arithmetic, not its Boolean image or a complete target-safe cut. No general lower bound for stronger nonlinear, convex, local or global algorithms, no claim NP/QP/BPP. The example itself is logically simple and directly certifiable by its cone and disjoint triangle structure.
