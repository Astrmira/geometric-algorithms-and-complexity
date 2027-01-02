# Three consecutive terminal weak missing peaks, arbitrary previous full run

## Theorem

Let an actual finite GP no-four-cap legal weighted stock have positive integral fees and budget D=a+3. Regular rows 0,...,a-1 are full. Each of the last three rows a,b=a+1,c=a+2=D-1 has its fee-one weak zero h_y with E=e=lambda=y, but no fee-one peak. Tail is saturated (weak h_D and final f, both fees1). There may be arbitrarily many high points of arbitrary positive integral fees. Then W<=D+1.

The proof uses only actual cup/cap type definitions, prefix/run half-debt and the double-record Kraft bound in the corrected two-vacancy theorem. It solves a truly adjacent three-vacancy subfamily and is not the unrestricted weak-gap conjecture.

## Geometry and simple local bounds

All native highs of the preceding full run follow its last peak P=p_(a-1) when a>=1. Those earlier-lambda points necessarily follow h_b: if x<h_b, P→x has type2 A>=a+1=e_h_b, forcing cap P,x,h_b, while P,h_a,h_b cups by true equal-e P→h_a. Margin E_h_b-S_P=2 forbids this combination. For a=0 there are no previous-run points. All regular highs precede h_D, since λ descent from h_D would require F_h_D>=2 though F_h_D=1.

Both row b and row c have local high mass<=1/2 individually. In top row c, nonlast q has later same-row q' and A_qq'>=e_q+1>=c+2>e_hD, forcing cap to h_D and S_q<=c-1. All positive offsets d distinct, nonlast fee>=d+1, last>=d. In penultimate row b and any nonlast q of d>=2, actual minimum successor w has lambda=c (E>=e>lambda, and min A=b+1<e_q+1 implies type1). Append h_D to w using this actual incoming type1; gives U>=2. Later same-row q' has A_qq'>=e_q+1>=b+3>e_h_D, so cap to h_D forces S_q<=b-1. At d=1 high fee>=2 already gives baseline. Thus same <=1/2 sum. No assumption about high counts or position with respect to h_c is needed.

Let m denote the number of row-a highs before h_b, all after h_a. Let r be the last such when m>=1. Every nonlast early q has later same-row q', before h_b, with A_qq'>=e_q+1>=a+2>e_h_b, so cap to h_b and S_q<=a-1. Distinct positive offsets then imply early total<=1/2; if last r also has S_r<=a-1, all early have discounted t>=d+1 and early total<=1/2-2^(-m-1). The order h_a<h_b<h_c<h_D follows weak zeros lambda=e increasing, and each earlier zero precedes its entire row by strict e order.

## Case 1: no early row-a high, m=0

Let Q contain every high of lambda<=a, namely earlier-run carry and row-a highs, all after h_b. If a=0, all are row 0 and e>=a+2 by h_b→q type2, so raw positive offsets d>=2 sum <=1/2.

Otherwise use radial slope about P. For any type1 x→z in Q lambda_x<=a-1, so P→x type2 A>=a+1 precludes cup into A_xz=lambda_z<=a; conversely type2 forces predecessor cup. The usual I,J exact radial rank definitions apply. Prefix P,h_a,h_b,I-chain is actual: first edge P→h_a is equal-e type1, h_b→firstQ has descending lambda/type2, and every increasing-radial edge type2. Length I+2 and S_P=a-1 yield E>=a+I+1, with extra1 on nonprefix records via actual earlier cap from P. Since lambda<=a-J+1, t>=I+J+indicator(nonprefix), and the fixed-I half-debt Kraft argument yields Q<=1/2. Adding b,c local masses <=1/2 each gives total high<=3/2.

## Case 2: m>=1 and last early point r is saturated S_r=a

Let Q consist of ALL highs after h_b with lambda<=b: every preceding full-run carry, delayed row-a high, and all row-b highs. Each follows h_b and precedes h_D. Since h_b→q type2, e_q>=b+1. Relative radial slope about r, increasing iff type2: actual type1 x→z implies lambda_x<=b-1=a, so r→x type2 A>=e_r+1>=a+2>b, ruling out cup into A_xz=lambda_z<=b. Type2 imposes cup with r directly.

A true prefix cup r,h_b,I-chain has I+1 edges (h_b→firstQ type2), source S_r=a=b-1, so E>=b+I, with additional1 on nonprefix records from cap through earlier larger radial slope. For suffix, take J-decreasing chain and true attained minimizing type1 successors until row c reached: every intermediate vertex of lambda<=b after h_b has positive offset, and λ increases exactly one per minimizing step. The reached z of row c may be actual weak h_c or a high; append h_D to z, which cups from the incoming real type1. This gives length at least J+1 to E=e_hD=b+2, hence S<=b+1-J. On a nonsuffix record, later greater-alpha x in Q has A_qx>=e_q+1>=b+2=e_hD, forcing cap to that same tail zero and a further unit decrement of S. The exact scaled double-record inequality t>=I+J-1+both surcharges gives W_Q<=1/2. Early row-a mass<=1/2, and row-c highs<=1/2. Total high<=3/2.

## Case 3: m>=1 and last early r has S_r<=a-1

All early local high has t>=d+1, so mass<=1/2-2^(-m-1). Now let Q only include lambda<=a highs after h_b (all prior carry and delayed row-a highs), excluding b and c natives. If a>=1, radial about P exact as in Case 1. The actual prefix cup P,h_a,all m early local highs,I-chain has length m+I+1: P→h_a equal-e type1, same-row early transitions type2, r→first Q nonincreasing lambda/type2, all increasing-radial Q edges type2. Thus E>=a+m+I and cap through earlier larger-alpha gives extra1 on nonprefix records. Suffix J-decreasing chain followed by actual minimizing type1 steps rising in lambda until row c, then append h_D, is genuine: h_b already precedes Q, so intermediate λ<=b points all positive offset, and incoming min into row c guarantees cup to h_D whether reached h_c or a high. Length>=J+2 to E_D=a+3, S<=a+1-J. Since e_r>=a+m, type2 r→q gives e_q>=a+m+1. Thus nonsuffix q with later greater-alpha x in Q has A>=a+m+2>=a+3=e_hD, and cap to h_D gives extra decrement. The resulting t>=m+I+J-1+both record surcharges yields W_Q<=2^(-m-1) by exact double-record Kraft.

If a=0, Q consists of row-0 native highs only. Starting after r, same-row type2 increases e, so the I-th late point has e>=e_r+I>=m+I and t>=m+I. Every nonlast such q has subsequent q' and cap to h_D since A_qq'>=e_q+1>=m+I+1>=3=e_hD. Its genuine min ladder to row1, then row2 (or weak h_c), and append h_D has length>=3. Pair gives S_q<=-1 and fee>=m+I+1. The finite telescoping sum (nonlast weight<=2^(-m-I-1), last<=2^(-m-I)) is <=2^(-m-1), the same bound. No preceding peak needed.

Thus early mass plus Q mass <=1/2, while b,c local highs each <=1/2. All regular high mass<=3/2. The three vacancies leave n1=2D-1, fee-one mass D-1/2, so W<=D+1. All cases are exhausted.

## Scope

This argument depends on the terminal location of the three defects, all weak zeros, and saturated tail. It does not yet close arbitrary-length continuous runs or interior three-defect blocks. The actual minimizing ladder never passes a weak zero in an intermediate step; it stays on positive offsets until the last distinct row, where one actual incoming true type1 permits appending the terminal anchor. The prefix and suffix contain no unproved zero-to-zero turn.
