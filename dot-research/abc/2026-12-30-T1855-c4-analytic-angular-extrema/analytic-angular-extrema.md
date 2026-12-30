# Analytic proofs of the two angular extremal constants

This is an independent analytic replacement for the finite enumeration of the angular banks in the companion pair- and full-pair-cardinality theorems. All directions are nonzero and pairwise nonparallel, and every hemisphere trace is strict (normal dot products never vanish on the stock). No ellipsoidal assumption is needed in this finite angular statement.

## The ordered pair property has maximum length four

Say an ordered stock has the pair property if for each i<j there is a strict origin hemisphere whose trace on [i,j] is exactly {i,j}. Passing to an ordered subsequence preserves the property. Suppose a stock of five directions has the property. Take the hemisphere for (1,5). In affine coordinates from this witness we may express each direction after positive rescaling as σ_i(1,t_i), with signs `+,-,-,-,+`. The t_i are distinct by nonparallelism. Any other hemisphere with nonzero coefficient of t is of type I (plus hit for t<T, minus hit for t>T) or type II (plus hit for t>T, minus hit for t<T). A zero coefficient gives all of one sign group, so cannot realize any of the mixed endpoint pairs below or the pair (2,4) omitting the middle minus.

The witness for (2,4) forces t_3 outside the interval between t_2 and t_4. By a reversal of the t-coordinate assume t_3>t_2,t_4. The witness for (1,3) must be type I because it includes minus 3 and excludes minus 2; it implies t_3>t_1. The witness for (3,5) similarly implies t_3>t_5. Thus t_3 is the global maximum. The witness for (1,4) includes plus 1 and minus 4 but excludes minus 2 and minus 3. Type I is impossible because t_3>t_4, so type II forces t_4<t_2. The analogous witness for (2,5) includes minus 2 and plus 5 but excludes minus 3 and minus 4. Type I is impossible because t_3>t_2, so type II forces t_2<t_4, a contradiction.

For attainment take directions (-1,-1),(1,2),(1,3),(-1,-4), in this array order. Their projective order is t=1,2,3,4; half-plane masks in the cyclic sweeping sequence (LSB is label 1) are 6,7,5,1,9,8,10,14. Each pair interval gets exactly its two endpoints in some listed mask. Hence length four is sharp.

## Adding singleton suffix witnesses gives maximum length three

Strengthen the previous property by requiring, for each i, a strict hemisphere whose trace on [i,end] is {i}. Again this is preserved by ordered subsequences. Suppose there are four directions. The witness for (1,4) gives signs `+,-,-,+`; use the same threshold notation. Reverse t if needed so t_3>t_2. Pair (1,3) then forces type I and t_3>t_1; pair (2,4) forces type II and t_2<t_4.

The singleton witness for 2 on suffix [2,4] includes minus 2, excludes minus 3 and plus 4. It cannot be type I because t_2<t_3; type II gives t_4<T<t_3, in particular t_4<t_3. The singleton witness for 1 on the entire suffix includes plus 1, excludes minus 2, minus 3 and plus 4. Type I would force t_4>max(t_1,t_2,t_3), contrary to t_4<t_3. Type II would force t_4<min(t_1,t_2,t_3), contrary to t_4>t_2. Zero coefficient cannot realize the singleton tests because the included and excluded labels have the same sign in each test. Contradiction.

Attainment is given by the common-open-half directions (1,1),(1,3),(1,2). Adjacent pairs need only include their endpoints on the two-element interval and the nonadjacent pair is selected by t<T with 2<T<3. The three suffix singleton traces come respectively from t<T with 1<T<2, t>T with 2<T<3, and an unrestricted hemisphere containing the last direction. Hence length three is sharp.

These facts yield the stated n−4 nonanchor-only and n−3 full-pair metric-palette lower bounds in the companion physical lacunary radial-comb theorems, without enumerating sign/order patterns. Those companion physical exact witnesses and original finite angular checks remain separate independent controls. In the common-open-half pair-only variant the direct threshold property reduces to forbidding endpoint slopes that straddle or contain any middle slope, so the existing length-three bound follows from the same affine-order argument.
