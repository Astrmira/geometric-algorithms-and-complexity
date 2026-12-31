# A3: a one-sided six-site family raises the single-residual sharp lower bound to 2 sin(π/5)

## Main result

The previous lower bound 2/√3 is **not sharp for general one-residual length optima** in strict convex position. There are all-distances-distinct six-site stocks with one optimal residual edge whose ratio tends to

    sqrt((5−sqrt(5))/2)=2 sin(π/5)=1.175570504584946….

Together with the existing general convex-roof upper bound sqrt(6sqrt(3)−9)=1.17995967957…, the unrestricted one-residual supremum now lies in this much tighter interval (a relative gap of about 0.3734%). This does not assert equality. The earlier exact 2/√3 theorem for genuinely two-sided crossing witnesses is unchanged.

## Full real family

Let p=(sqrt(5)−1)/2, ω=sqrt((7+4p)/5), and 0<e≤1/10000. Form six labeled sites in the following list, multiplying displayed y by ω:

    0=(-1,0)                  a
    1=(1,0)                   b
    2=(p+e,1−p−3e/4)          v
    3=(−e²,−(2p−1+e/3))       t
    4=(e²,1+3e/5)             w
    5=(1+e³,e³)               y

The cyclic counterclockwise order is 0,3,1,5,2,4. The complete increasing strict order of squared pair distances is

    15, 25, 12, 23, 03, 13, 35, 24, 02, 45, 14, 04, 34, 01, 05.

Consequently nearest-neighbor choices are 3,5,5,2,2,1, and the forced set F={03,15,23,24,25} is a tree. The only uncovered ordered rows are 0→4, 1→0, 1→3. Edge 01 serves all three but crosses the forced edge 23. Here 2 is a local witness because it is nearest to 3, while 3 is not a local reverse witness because 12<23. Crucially, 3 genuinely fails 0→4 (the more distant upper-arc target, reached by the original 01). Hence it is invalid to substitute the geometrically cheaper helper 3 at both ends. This is a *true all-demands nearest-neighbor stock*, not just a four-point witness gadget.

The two spokes 02 and 12 serve all uncovered rows and are plane with F. Apart from 01, each valid solution must buy separate incident edges at sources 0 and 1. The least nonforced choice at 0 is 02, and at 1 is 12, by the strict distance order. Their sum exceeds |01|=2: the uniform sign certificate includes |02|>1.70, |12|>0.64. Thus the unique unrestricted residual optimum is 01 and the unique planar residual optimum is {02,12}. The verifier enumerates all 1,024 residual subsets as a second route: 848 feasible and exactly 16 plane-feasible throughout the family. At every e in the stated interval every point is a strict hull vertex, and all fifteen pair distances differ.

At e=0 the limiting configuration is degenerate, so do not use it as a valid input. For the limit only, put A=|02| and B=|12|. By p²=1−p and ω²=(7+4p)/5, the squared limit identities are A²=(2+p)² B² and (3+p)² B²=4(2−p). Hence lim(A+B)/2=sqrt(2−p). All finite configurations satisfy strict inequalities, so rational approximations and uniform clearing of denominators yield integer stocks with the same strict row/crossing/optimizer pattern and the same limiting ratio.

## Exact continuum audit

Scale x and the displayed pre-ω y coordinates by 60. Every coordinate is a polynomial in e with coefficients in Z[p], p²=1−p. Squared lengths after multiplying by 5 become 5 dx²+(7+4p) dy². Pair and orientation polynomial signs are decided exactly in the quadratic number field using p=(sqrt(5)−1)/2 and integer square comparisons. For each polynomial factor out its first nonzero power, and compare its leading absolute coefficient with the sum of the absolute tail coefficients evaluated at e=1/10000. All such inequalities are strictly positive. This proves uniform signs over the entire interval, not floating-point sampling. The 20 orientation signs establish strict convexity; all 105 pair-order comparisons establish the complete distance order. Two polynomial constant-term checks establish the golden-ratio limit. See replay.json.

Interpretation: the full nearest and greedy navigation requirements do not collapse the general upper bound to the two-sided 2/√3. A more relevant candidate endpoint is now sqrt((5−sqrt(5))/2), but a general upper at that constant is still to be proved. This construction sharpens the prior six-site examples, rather than increasing the minimum site count. 
