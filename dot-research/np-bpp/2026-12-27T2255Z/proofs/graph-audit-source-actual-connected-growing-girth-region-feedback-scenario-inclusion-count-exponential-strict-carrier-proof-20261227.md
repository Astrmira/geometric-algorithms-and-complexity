# Strict exponential scenario-menu count in an actual connected growing-girth region

This is a method-parameter control for the actual material-feedback forest common-observation nogood DP. It is not a global cubic native construction or a lower bound on any solver.

For integers t>=2 and ell>=6, take t separate actual cyclic exact-one regions indexed j=1,...,t. In region j introduce ell cycle materials x_{j,i} and ell initially private leaf materials b_{j,i}, i modulo ell, with ell genuine rows

    (x_{j,i}, x_{j,i+1}, b_{j,i}).

Introduce two distinct fresh leaf materials a_j,c_j and the actual guard row (x_{j,0},a_j,c_j). For j=1,...,t−1, add one true connector row

    (b_{j,3}, b_{j+1,2}, f_j)

with fresh leaf f_j. All materials and rows are proper and actual; IDs from different regions are disjoint except the named actual material incidences in the connector rows. Every cycle material has degree two except x_{j,0}, which has degree three. The b materials used by a connector have degree two (each is used by at most one connector), and all other b, a, c, f materials degree one. All and only the degree-one materials are considered boundary. Row scopes are distinct by their original label supports.

The incidence graph is connected via the chain of connectors. Each original cycle has bipartite incidence length 2ell. No new cycle traverses a connector: contracting the disjoint original cycle-plus-guard regions to vertices gives an actual path (with leaf attachments); every connecting incidence on that path is a bridge. Every guard row's attachments outside x_{j,0} are leaves. Thus the actual incidence girth is precisely 2ell, or Berge girth ell. The actual row count is M=t(ell+1)+(t−1)=t(ell+2)−1; material count is 2t ell+2t+(t−1)=t(2ell+3)−1. In particular choosing ell=max(6,ceil(log₂ t)) produces connected regions of growing logarithmic girth in their total actual size. They are NOT full square cubic native inventories; degree-one and degree-two material ports are essential to this response construction.

Delete the private material x_{j,0} in every region, a verified material feedback set D of size t. Each original cycle is broken, and the unchanged connectors are bridges, so the retained actual incidence is a forest. The t original edge-disjoint cycles require at least one material deletion per cycle, hence this is a minimum material feedback set. The exact common-observation DP thus has initial scenario count 2^t.

Every one of these scenarios theta_j=x_{j,0}∈{0,1} is genuinely feasible. Set x_{j,3}=1, x_{j,0}=theta_j, and all other x_{j,i}=0. Since ell>=6, x_0 and x_3 are distinct nonadjacent cycle positions. Every cycle row extends uniquely by b_{j,i}=1−x_{j,i}−x_{j,i+1} in {0,1}. In particular b_{j,2}=b_{j,3}=0 for all j and all theta. Set every connector f_j=1, satisfying every connector row. For each guard choose a_j=1−theta_j,c_j=0, satisfying its true row. This gives a full exact original physical extension simultaneously for every scenario.

Moreover every full boundary profile in scenario theta satisfies its actual guard identity

    a_j+c_j=1−theta_j

as ordinary integers for each j. Both guard labels are untouched distinct visible boundary degree-one materials. Hence two different theta values have disjoint full boundary response menus: choose a coordinate where they differ, then the possible pair sums are distinct. Each menu is nonempty by the preceding physical witness. Thus no scenario's true full response is contained in another, and even containment by the UNION of all other menus fails. The exact pairwise response inclusion compression retains all 2^t scenarios on this family, with no deduplication rescue.

This is a strict parameter limitation for scenario enumeration/compression in an otherwise extremely easy exact YES region. A direct construction just given finds an exact solution, so neither hardness nor runtime lower bounds are claimed. It also does not imply a large count for other response representations or for full regular native high-girth inventories. The statement concerns precisely the actual feedback assignment bank and its true full leaf-boundary menus under this deterministic strict control.
