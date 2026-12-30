# A single fixed compact sparse palette also defeats the sqrt-epsilon packing upper in d>=3

This is an additional construction, not an inference from the varying-palette negative theorem. The ambient dimension d>=3 and a<b are fixed. We construct one compact countable actual axis palette S for which, for every fixed c>0,

    limsup_{epsilon -> 0} H_epsilon(S)/P_S(c sqrt(epsilon)) = infinity.

It does not concern the full palette; indeed the earlier full-palette sharp exponent remains valid. The previously stated finite varying-palette result also remains independently valid.

## Fixed clusters, separated across scales

Fix any north axis e0 and a great-circle meridian through it. For sufficiently large integers n, let the cluster center axis c_n be along that meridian at distance r_n=2^{-n} from north. Set theta_n=2^{-n²-L} with L a fixed large integer, choose any fixed gamma>0, and put epsilon_n=(theta_n/gamma)^2. Use the varying-palette construction within the angular cap of radius theta_n about c_n: choose a separated azimuth family in the (d-2)-sphere perpendicular to c_n with spacing alpha_n=K epsilon_n^{1/4} for the fixed K established there. Choose its maximal packing size m_n, so

    m_n = Theta_{a,b,d,gamma}(epsilon_n^{-(d-2)/4})
        = Theta(theta_n^{-(d-2)/2}).

The actual finite axes S_n consist of cos(theta_n)c_n+sin(theta_n)w_i as before. All lie in the small cap about c_n. Define the *single fixed* palette

    S = {north} union (union_n S_n).

Since theta_n=o(r_n), each cluster converges toward north and these are the only possible accumulation points of the union; S is compact and countable. For all sufficiently large n, S_n has distance at least r_n/3 from every other cluster and from north: compare center distances along the meridian (previous centers at least r_n farther, subsequent centers at least r_n/2 closer), and subtract the two small cap radii; for much earlier clusters use theta_j<=r_j/100 and center distance at least r_j/2. Thus the target cluster's separation from all outside actual axes is much larger than sqrt(epsilon_n).

## Full-stock obstruction at ALL axes of the fixed palette

At scale epsilon_n, use the m_n target antipodal site pairs from the finite-cap lower proof, with their common radius selected in its strict interval. These pairs alone guarantee full-stock nonfit at each actual axis of S_n, and if target pair i is omitted all other target pairs strictly fit at that actual axis u_i.

We must also obstruct every outside allowed axis; it is not permissible to simply restrict the actual palette to S_n. Let t_n=2 sqrt(epsilon_n b/(b-a)), as in the universal guard lower construction. For n large, distance(S_n,S\S_n)>=r_n/3>4t_n. Choose a finite t_n/2-net of the compact outside set S\S_n with guard directions *in that outside set* (compactness follows because S_n is a separated finite open-and-closed cluster in S). For each such guard direction v add a pair +/-rho_g v, where g_n(s)=b-(b-a)sin²s and common rho_g satisfies

    (1+epsilon_n)^2/g_n(t_n/2) < rho_g² < 1/g_n(2 t_n).

This strict interval is nonempty for all sufficiently large n, since sin²(2t)-sin²(t/2)~(15/4)t² and t_n²=4epsilon_n b/(b-a). At every target axis, every guard ray has distance >=4t_n, so all guard sites strictly fit centered (Q norm <=rho_g² g_n(2t_n)<1). Conversely every outside actual axis lies within t_n/2 of one guard, and its guard antipodal pair has centered squared norm > (1+epsilon_n)^2. Arbitrary translation cannot reduce the average squared norm of an antipodal pair.

The finite stock consists of target pairs and these guard pairs. Any substock of at most m_n-1 sites misses an entire target pair; at its actual target axis all remaining target pairs and all guards fit strictly by translation zero. The full stock fails on every actual target axis by its own target pair, and at every outside actual axis by at least one guard. Therefore H_{epsilon_n}(S)>=m_n for this one fixed S.

If a cluster is rationally approximated, its strict margins permit small site perturbations; rationality of S is not needed for the proof. The finite exact control below uses rational axes and sites.

## Actual packing count on the same fixed palette

Fix any c>0 and write s_n=c sqrt(epsilon_n)=c theta_n/gamma. Every earlier cluster j<n contributes at most m_j to an s_n-separated subset. The target S_n cap contributes O_{c,gamma,d}(1) because its diameter is O(s_n). For all sufficiently large n, every later cluster cap radius theta_j<=theta_{n+1}=o(s_n), so each contributes at most one separated point. There are only O_c(n²) later centers with r_j>=s_n/8, since r_j=2^{-j} and theta_n=2^{-n²-L}. All remaining later clusters and north lie within distance s_n/4 of north (theta_j<=r_j/100), and hence together contribute at most one point. Thus

    P_S(s_n) <= sum_{j<n} m_j + O_{a,b,d,c,gamma}(n²+1).

Since m_j=Theta(2^{(d-2)(j²+L)/2}) and d>=3, the right-hand side is o(m_n). For example sum_{j<n}m_j/m_n <= C n 2^{-(d-2)(2n-1)/2}->0. Consequently H_{epsilon_n}(S)/P_S(c sqrt(epsilon_n)) tends to infinity for every fixed c>0 along this same sequence, proving the fixed-palette claim.

## Independent exact finite guard controls

The supplied replay uses a single finite rational palette containing two isolated rational latitude clusters with different scales, together with north. It tests both epsilon scales on that same palette. For each target cluster it forms rational target antipodal sites (with self/other norm slack exactly computed) and rational guard pairs along every actual outside axis. It selects separate rational target/guard radii in the strict real squared-radius intervals. For every target axis it verifies all other target sites and every guard site strictly fit, and its own pair obstructs enlargement under any translation. At every outside actual axis a designated guard pair obstructs enlargement. Counts and exact strict power margins are printed. This demonstrates the mechanism of protecting target deletions while obstructing all outside actual axes; the infinite compact-palette asymptotic follows from the preceding analytic construction, not from the finite controls alone.

