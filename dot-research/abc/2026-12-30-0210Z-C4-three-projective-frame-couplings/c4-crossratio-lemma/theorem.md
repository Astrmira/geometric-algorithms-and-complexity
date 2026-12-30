# Cross-frame four-direction projective matching branch for C4

## Exact necessary identity

Let u_i be any nonzero vectors in R^2, indexed by i, and let two angular frames be obtained by invertible real linear maps A and B, with arbitrary subsequent rotations. Write a_i=Au_i/||Au_i|| and b_i=Bu_i/||Bu_i||. For a pair ij define S_A(ij)=|det(a_i,a_j)| and similarly S_B. For any four distinct indices and any two perfect matchings M,N of those four indices,

    product_{e in M} S_A(e) * product_{e in N} S_B(e)
  = product_{e in N} S_A(e) * product_{e in M} S_B(e).

Indeed S_A(ij)=|det A|*|det(u_i,u_j)|/(||Au_i|| ||Au_j||); its product along any perfect matching has the same common numerator factor |det A|² and denominator product of the four lengths. The remaining determinant products cancel across frames. This proof does not divide by any pair determinant, so parallelism and zero products cause no exception. It applies to any pair of the three angular frames in the existing C4 atlas, including the midpoint frame. It is independent of the triangle sine-law cycles used within each individual frame.

## Exact disjunctive linear cut

Use projective direction coordinates theta in [0,1], normalized by pi. For each pair with known common direction order (for example from triangle-order transitive closure), let its directed gap be theta_j-theta_i in [0,1], choosing i before j. The corresponding S equals sin(pi gap). Form lists L and R of four affine angle gaps from the two sides of the matching identity, in any order. For any permutation of the R factors, and optionally replacing each R gap beta by 1-beta, the following eight alternatives cover every actual geometry:

    alpha_i <= beta_i  OR  alpha_i + beta_i >= 1,  i=1,2,3,4

(where alpha_i runs over L). If every alternative failed, beta_i<alpha_i<1-beta_i, hence all sin(pi alpha_i)>sin(pi beta_i), contradiction of the exact product identity; in particular all left sine factors would be positive, even if some right factor were zero. This is another exact prefix-disjunction branch like the existing sine cycle: list the eight alternatives as homogeneous rows <=0, and child j includes the negations of every earlier row. The children cover the actual geometry. Any candidate whose increasing lists of four acute gaps min(gap,1-gap) are componentwise strictly separated triggers such a branch; choose the matching permutation accordingly and use the acute side of each right gap as beta. There is no need for unknown direction orders: use only pairs whose order follows from the strict triangle order rows, or explicitly branch on direction order first.

## Rigorous independence control

Here are two actual planar integer stocks:
    
    P = [(16,40),(117,52),(207,-65),(319,-68),(418,-131)]
    Q = [(17,35),(120,68),(213,-90),(333,-84),(404,-137)]

Their 10 chord directions (lexicographic edge indices 0..9) have exactly the same full projective slope order

    [4,9,6,5,1,3,2,8,7,0].

All ten oriented triangles have the same nonzero sign in both stocks. Each stock is genuine straight-line geometry; therefore *all* within-frame triangle sine-law cycles hold individually, not just the tested short cycles. But for the four distinct chord directions 2,3,5,6 and matchings U=((2,3),(5,6)), V=((2,5),(3,6)), the sorted squared-sine factors on the two cross-frame product sides satisfy strict componentwise dominance:

L, increasing:
  178929/1712566090
  870489/243793885
  502681/11900057
  514609225/7807086041

R, increasing:
  247009/8400336113
  37249/11059649
  2169729/105253138
  5875776/158670097

All four L entries strictly exceed the corresponding R entries. Thus the projective matching identity fails and no common invertible linear map takes the labeled chord-direction collection of P to that of Q (even without lengths). This gives an exact control distinguishing the new constraint from the earlier same-frame geometric cycles plus common order. The control does not assert that the two independent stocks survive every other particular C4 angle bound.

The replay also verifies 118,800 exact four-direction matching-product identities across 80 actual linear maps, including 37 negative-determinant maps and 15,050 zero-product cases with deliberately parallel directions, by literal integer determinant squares. No numerical trigonometry is needed.

## Exploratory application

A numerical pilot in the class-3 eight-point angle relaxation at G=11 found cross-projective acute-gap domination in all 12 sampled base LP solutions, with minimum sorted component separation about 0.067–0.098. Of 160 deeply partitioned old G=10 leaf regions tested at G=11, 54 had positive-margin LP points, and all 54 permit this new cross-frame branch (separation roughly 0.045–0.09). The same-frame sine-cycle checker still found violations in these particular 54 points, so this pilot **does not prove a speedup or an improved global bound**. A new matcher is useful for exact searches because it imposes a physically independent coupling of frames. Any future claimed G improvement requires full exact branch-and-leaf replay and prior atlas coverage. The exact theorem here is the identity and disjunction, not that numerical performance claim.

