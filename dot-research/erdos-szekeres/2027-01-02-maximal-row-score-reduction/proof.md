# Maximal virtual and abstract row scores: sharper reduction and nonnegative-cost boundary

The previous row proof used maximum geometric path scores with starting value zero. Those scores are not the largest scores allowed by the row argument. We give two canonical enlargements, and an exact obstruction showing that even the maximal abstraction cannot generally make the entire regular mass at most D when zero costs occur. This is a research reduction, not a new complete mixed weighted proof.

## 1. Maximal legal labels for fixed costs and D
Given a feasible table, one can replace its E component by the coordinatewise largest feasible vector at the same t,D by backward recurrence
[
E_i^{max}=\min(D+t_i-v_i,\min_{j>i}(E_j^{max}+t_i-H_{ij}+1)).
]
Every feasible vector is dominated, by backward induction; this maximal vector is feasible because it dominates the given feasible vector's individual lower bounds u_i, respects every pair difference by construction, and has F=D+t-E>=v. This is the dual counterpart of the prior minimal-forward-E recurrence.

## 2. Largest virtual initial values preserving true path semantics
Let L_ij be the maximum cup-style descent-paid path score of any increasing sequence starting at i and ending at j, with initial value zero and no cost at the starting point. Set L_ii=0. For any feasible E define
[
\lambda_i=\min_{j>=i}(E_j-L_{ij})\ge0.
]
Nonnegativity follows from the ordinary path-score upper bound by E. Now allow an increasing sequence starting at i to begin with virtual score lambda_i, and otherwise score it exactly as before. Every score ending j is at most E_j by the definition. The resulting maxima e_i,b_i still satisfy 0<=b<=e<=E and all type-1/type-2 extension inequalities, with the singleton i allowed at value lambda_i. These lambda_i are the largest independent initial values with this property. Increasing E to its maximal feasible value only increases them and all resulting scores.

The affordable-row-prefix reduction proof continues to hold: its argument only needs valid extension of a scored sequence and the upper by E, not an actual zero-valued start. Thus these virtual initial values can improve the reduction criterion while retaining true path semantics. Earlier row-counter examples can disappear under this modification.

## 3. Largest abstract values for the row potential alone
For the weighted row/tail argument only the following numerical inequalities are needed, not actual path semantics: 0<=b_i<=e_i<=E_i; across type 2 i->j, e_j>=e_i+1; across type 1, b_j>=b_i+1 and b_j>=e_i-t_i+1. For fixed E their maximal solution is the backward recurrence
[
e_i=\min(E_i,\min_{i\to j\ type2}(e_j-1),\min_{i\to j\ type1}(b_j+t_i-1)),\quad
b_i=\min(e_i,\min_{i\to j\ type1}(b_j-1)).
]
Every feasible solution is dominated componentwise by backward induction, and the recurrence is feasible because genuine path scores furnish a lower feasible vector. Combining it with E_max thus maximizes both scores over every feasible choice of labels and all numerical row-score solutions. Here automatically e_i-t_i<=b_i, and y_i=b_i. At the actual last vertex b=e. Its type-1 incoming edges force maximal b strictly larger than every earlier b. All earlier row-potential and tail arguments apply; no prefix-deletion claim is made for abstract scores without genuine path semantics.

In particular if the total mass on regular points b_i<D were <=D, then the unchanged tail bound <=1 would prove the entire weighted inequality. The maximal scores make this test as favorable as possible for the numerical edge model.

## 4. Exact obstruction when zero cost is allowed
Take six actual integer points x=0,...,5, y=(91271,58935,2099,36764,11894,28574), costs t=(0,1,3,1,4,1). The exact legal minimum is D=2, maximum actual cap rank two, and the largest E vector is (0,1,3,2,5,3). The maximal abstract scores are e=(0,1,1,2,5,3), b=(0,0,1,1,2,3). Thus the regular mass is 1+1/2+1/8+1/2=17/8>2. Every other feasible label/score choice is componentwise dominated in b, so it cannot reduce that regular mass. The replay proves all actual labels and orientation ranks, calculates both backward maxima, and verifies this failure. The total W=43/16<3, so no weighted-conjecture counterexample: it rules out simply choosing more advantageous scores to make regular mass<=D in complete generality.

For minimum cost one, extensive random and targeted tests so far support the stronger maximal-score regular bound, but it remains unproved and may fail. No general result beyond the original min-cost-two bound and stated subclasses is inferred from this evidence.
