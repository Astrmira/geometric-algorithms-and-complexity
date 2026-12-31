# Same-dimensional stable top-k payload information lower, with optional packed-bit refinement

This strengthens c1_ann_topk_payload_information_transfer: no extra physical dimension is required. True original Euclidean points and queries are only perturbed slightly in the available coordinate directions of the SAME R^d. Exact top-k label sets remain stable, but a uniform accurate read-free distance-aggregate index still faces the original strong-net-derived linear information lower. The optional many-bit encoding in one coordinate needs explicitly much finer numerical accuracy. Neither result asserts a recall/time lower for ordinary approximate NN or performance of any production index.

## 1. Direct same-dimensional Euclidean perturbation

Fix distinct original data P={p_i}_{i=1}^N⊂R^d and a finite true ball family of query centers q_j, with nonempty proper original strict-separated hit sets F_j, each exactly the top-k_j set of q_j as proved in the predecessor. Let
       g=min_j min_{u outside F_j, i in F_j}
               (||p_u-q_j||²−||p_i-q_j||²)>0 .
Define D=max_{i,j}||p_i−q_j|| and let σ>0 be the minimum distinct-data separation if N>1. Give m≤d independent bits y_{i,l}∈{0,1} to each original row. Choose δ,λ>0 small such that
       r0=δ√m+λ,
       4D r0+2 r0²<g,
       2δ√m<σ .
The last constraint keeps all perturbed points distinct. For N=1 it can be omitted. Define actual physical perturbed data and actual signed query centers in the SAME dimension:
             p_i'=p_i+δ Σ_{l=1}^m y_{i,l} e_l,
             q_{j,l}^±=q_j±λ e_l .
For either new query and any row, the displacement in its distance vector relative to p_i−q_j has norm≤r0, so its squared-distance change is at most 2D r0+r0² in absolute value by direct Euclidean expansion. Thus every original positive in/out gap remains strictly positive. The exact top-k_j label set is F_j for both signed queries, all channels, and ALL possible bit assignments. No output-ranking changes are needed.

Now the direct same-dimensional signed-query distance difference is
 ||p_i'−q_{j,l}^-||²−||p_i'−q_{j,l}^+||²
                   =4λ(p_i'−q_j)_l
                   =4λ[(p_i−q_j)_l+δ y_{i,l}].
Therefore their actual top-k_j squared-distance sum difference satisfies
 D^-_{j,l}−D^+_{j,l}−4λ Σ_{i∈F_j}(p_i−q_j)_l
                         =4λδ Σ_{i∈F_j} y_{i,l}.            (1)
The subtracted baseline is completely known from the fixed original P, actual original query, and original F_j, which the lower-bound decoder may be given for free. For actual mean squared distances use the analogous baseline mean and divide by 4λδ. Thus each independent channel's exact row average is encoded in a pair of stable real distance aggregates without any dimension augmentation. The geometry used is ordinary Euclidean translation and exact squared-distance differences, not a numerical first-variation approximation.

## 2. Original hard range information lower in the same dimension

As in the previous transfer, use the proved Cost-of-a-prediction proposition from the monograph chapter 12-messages: if the original actual ball family has transversal τ(F)≥cN for fixed c>0, then for uniformly independent bits any one fixed prediction of all normalized row averages has probability ≤exp(−βN) of simultaneous ε_0 accuracy, for sufficiently small fixed ε_0>0 and β>0 depending on c. For m independent channels the corresponding bound is exp(−β mN) by independence.

If an encoder stores at most B bits about the independent input payloads and its read-free decoder answers the actual signed-query mean squared distances with error at most 2ε_0 λδ each uniformly over all j,l, (1) gives row-average prediction errors ≤ε_0 after subtracting known baselines. For each possible summary the decoder outputs one fixed prediction vector; union bound over at most 2^B summaries yields success probability
                        ≤2^B exp(−β mN).
For fixed positive success probability it requires B=Ω_c(mN), in particular Ω(N) for m=1 in the original 3D setting. The two-phase exact membership oracle can be granted entirely free; the lower is on additional information needed to recover accurate scalar aggregate payload effects. Randomized summaries/decoders with coins independent of payloads yield the same bound by conditioning on all their coins. If decoder can read unrecorded payload data at query time, that is additional information outside the stated read-free summary contract.

Thus the critical full-log 3D sphere families with transversal Θ(N) give the same-dimensional information transfer. No artificial higher-dimensional geometry is needed. The accuracy requirement here is **absolute** O_c(λδ) on actual mean squared distances (or O_c(λδ k_j) on sums). One must not replace it by an arbitrary fixed relative approximation guarantee. Original ranking itself is perfectly stable on the supplied hard query bank; there is no implication that recovering only the true IDs takes that many payload bits.

For rational original physical P and q with b-bit coordinates in fixed dimension, the true g and σ have inverse-exponential lower bounds 2^−O(b+1), and D has upper bound 2^O(b+1). Choose δ,λ positive dyadic of O(b+1) bits satisfying the stated inequalities. All actual perturbed data and query coordinates stay rational of O(b+1) bit size. In the case of growing d,m include the corresponding explicit dimension factors in the norm and bit estimates; the critical 3D transfer uses m≤3.

## 3. Optional many independent bits in a SINGLE original coordinate

For any m≥1, encode the m independent bits per row into a small displaced coordinate as
             w_i=Σ_{l=1}^m B0^(−l) y_{i,l},   B0=N+1 .
Here 0≤w_i≤1, and only the first coordinate is perturbed:
                   p_i'=p_i+δ w_i e_1 .
Use the SAME pair of actual signed queries q_j±λ e_1. Choose δ,λ so 4D(δ+λ)+2(δ+λ)²<g and 2δ<σ, independent of m. All top-k label sets exactly remain F_j by the same real distance expansion. The baseline-corrected distance sum difference divided by 4λδ is
                   S_F=Σ_{i∈F} w_i
                      =Σ_{l=1}^m B0^(−l) n_{F,l},
                   n_{F,l}=Σ_{i∈F} y_{i,l}.
Each n_{F,l} is an integer between 0 and N<B0. Hence B0^m S_F is an integer whose base-B0 digits uniquely give every independent channel count; there is no carry. If both actual aggregate SUMS are individually approximated with absolute errors strictly less than λδ B0^(−m), the normalized aggregate difference multiplied by B0^m is within 1/2 of the true integer, and integer rounding recovers it exactly. If using means, it suffices to require uniform absolute accuracy <λδ B0^(−m)/N (or the corresponding per-query k_j denominator). The original row averages for all independent channels can then be predicted exactly, so the same message argument imposes Ω(mN) bits for any read-free summary that succeeds on this much stronger numerical contract.

This refinement is mathematically valid in the SAME original physical dimension even for m>d, but deliberately pays m log(N+1) additional coordinate bits and exponentially fine aggregate tolerance. It is not a statement that practical fixed tolerance indexes must store m bits per coordinate. With rational original geometry, final data coordinate heights are O(b+m log(N+1)) bits, and actual query shifts use only O(b) bits. All sign stability is independent of the digit packing length because |w_i|≤1.

## 4. Exact physical replay

Run node check.js. The reference rebuilds the earlier eight actual 3D points, five actual ball queries and minimum squared in/out gap three. For each of m=1,2,3 payload channels, it constructs 30 same-dimensional distinct perturbed integer-scaled stocks, computes exact actual distances to all signed query centers, and checks every invariant top-k set and every true baseline-corrected aggregate identity (1). Separately it packs m=2,8,25 independent bits into one original coordinate using B0=9, with exact integer scaling for δ and λ. For 60 such stocks it checks the actual unchanged top-k sets and recovers every digit count by actual true signed-query distance sums and no-carry division. The controls are exact integer physical distance calculations, not a measurement of empirical entropy or actual production index throughput; the Ω(mN) bound follows from the already proved message theorem and the genuine geometric reduction.
