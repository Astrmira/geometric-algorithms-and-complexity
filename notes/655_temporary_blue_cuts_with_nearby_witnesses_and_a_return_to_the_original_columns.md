# 655　沿蓝线临时分列，最后回到原列，不必重建中间凸包

2026-12-19 · [English proof](#english) · [闭层内降面](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [读回](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main) · [交集树](649_a_tree_of_intersections_from_laminarity_inside_each_column.md#main) · [无多米诺](650_sharp_cuttings_for_components_without_an_induced_domino.md#main) · [传送](654_transporting_a_negative_chord_end_along_a_true_fold.md#main)

<a id="main"></a>

## 1　只需在一头能找到记录

固定 $k\ge0$。在 633 的长列曲面上工作，允许先按 652、653 从两端截去有界层数。下文的原列、原端点均指这些选择之后的长列和记录，$b$ 为相应的终态图。

在任意多条原列内，沿完整蓝小边临时断开。每条新切线至少有一端具备 654 中距离不超过 $k$ 的见证。按这些切线得到临时列，长度一的可任选留下或删去，删去时只取消以它为一端的红配对。其余红配对不动。保留原来所有小格和切线的位置，以备最后复原。临时选择可以依赖整个输入和大样本。

**定理 1。** 若这样可使各分支的临时列接触图为树，且行列关联二部图无诱导多米诺，则这些原分支上的余层及 631 的中间部分合计可以期望
$$
                         O_k(r^2+mp^3)
$$
只四面体切完，开部两两不交、避开 $L$，每只至多遇到 $1/p$ 张实际输入。隐常数也可依赖预先给定的截短界。不要求新切线两端同时在原端点表上。

<a id="table"></a>

## 2　列出位置，不列出所有可能的配对

将一个新切线的见证再沿本线走一步，就给出另一端距离至多 $k+1$ 的见证。每个旧端点只给 $O_k(1)$ 个可能位置。因而新增的列数和外露红单位数期望均为 $O_k(N)$，$N=r^2+mp^3$。删去一个单格至多取消两处红配对。每条余行都是直的、有两端，故总行数的期望也为 $O_k(N)$。

固定真面，把纯标记减半。在小样本从全部原端点沿所属真面交段走至多 $k+1$ 次。每步在所入格同一高度的常规片上，取与该交段相同的普通蓝弦，读到其另一头。再按局部入射转到邻格，允许从任一蓝侧出发。只使用格上已有的真屋面和**未按端点分列的排**。不论该格在小样本中分成多少列，一根指定的普通横弦在所选格和排内是唯一的。若落在入射端，就按扇区和方向读。每步有常数种延续。将所有所得位置按 650 第 2 节登记在入射红侧和真交段两种轴上，记录支撑和直线。期望表长为 $O_k(N)$。

给定大样本中任一实际位置，保住见证的原端点和沿路的 $O(k+1)$ 只原格及入射方向。由 633 和 652，这些格和原端点均可保住，每格内未分列的排和折线由真面确定。故这个位置一定出现在小表。每次只需同时使用常数个位置，成功率下界只依赖固定参数。临时选择本身无须在小样本重现。

<a id="terminal"></a>

## 3　对临时终态图付费

对每条临时列 $C$，包括暂时拿掉的单格，取四角图 $b_C$。同一原列上的红侧区间有界重叠，两端都有第 2 节的见证。由 654，每列任选一侧红弦，实际纯标记数的指数矩可以求和。蓝端同样成立，每个原见证给有界多次真实交段。由 637 的横贯，遇图而不遇两蓝边者必到达所选侧。因此
$$
                    \mathbb E\sum_C e^{c_k|G(b_C)|}=O_k(N).    \tag{1}
$$

在临时曲面上用 649、650 的顺序。每个矩形 $K$ 穿过 $C$ 时，相应小带内有 $b_C\le V_K\le U$。按 629 第 3 节，把小带上的图在 $C$ 中与两端的 $U$ 拼起来即可。$b_C\ge b$ 由同一论证得出。所以临时步骤和原步骤一样可用闭层避边。

650 引理 2 的记录结论依然成立。若一条外红侧上本岸列内部的一条蓝线在对岸没有端点，则紧邻的两段仍属于同一对岸临时列，且没有单格在此删去。两段的红配对都在。内部红拆的一段接触若两列都继续，配对也继续。故该引理只把所用端点换成第 2 节的位置。长为一的保留列本身提供两个端点，未假定每条临时列有内部折线。

按 650 的项数分档。蓝并时，两张旧图在红主侧上的弦均有两端的见证，同档在每条原列侧上有界重叠。用 654、两条真实交段和 637 的横贯。红拆时，旧图两条蓝边各有一条在此终止的临时列。若没有蓝边接触，沿横贯线取负号端所指定列中的一点，向该端真角走，必实际遇到 $b_C$，见 637。每条临时列的每个角至多供应一次这样的拆线。因此用 (1) 和两条真实交段。629 的追溯给出每档全部步骤对象的纯标记指数矩之和为 $O_k(N)$。

从蓝并中点或红拆端点出发，在第 2 节的表中照 650 第 3、4 节读。原列上连续的临时列只有端点重合，红侧走法的重数界不变。蓝侧按小边和扇区计，649 的主侧选择仍给常数重数。中间撤去的蓝边或打开的红接触仍只用一次。因而 639 式 (2) 的全部条件成立，实际输入的指数矩合计为 $O_k(N)$。

<a id="return"></a>

## 4　把临时切口全部撤回

每个删去的单格仍保有 $b_C=U$。目前每条原列上都是一串连续的 $b_C$。按临时列的项数平衡二分，倒序沿整条蓝边合并至每条原列只余一张 $b$。这一步已无需任何红配对。每次都是 629 的降面。

按二分母块的项数再分档。同档的旧块红弦在一条原列侧上重数有界，两头仍是临时端点。由 654、637 及 629，纯标记的指数矩按档为 $O_k(N)$。在原列任取一侧，从撤去的端点沿该侧往两向读两端。另一侧由中间折线在原格中的另一头确定。对应原格已随中间端点保留。读法有界重用，因为每条本列切线只撤去一次。第 $j$ 档母块含 $[2^j,2^{j+1})$ 项，期望步数 $O_k(N2^{-j})$。由 639 得到全部归还步骤的实际冲突指数矩总界。

两段步骤沿各竖线恰从 $U$ 走到原来的 $b$。按 635 切开各步的常数片，连同未改动的中间部分得定理。$\square$

若把所有临时端点永久加进 $P_Q$，还须重新估计经过这些端点的竖直截段。这里仅支付四角图上的实际接触，最后撤回临时切口，省去了这项要求。

<a id="english"></a>

## English proof

**Theorem.** Fix $k$. Start from the long columns of 633, optionally after bounded trimming as in 652–653. Use the resulting columns, endpoints and terminal roof $b$ as the original ones. Make temporary cuts along full blue units in any of the columns. Each new cut must have at least one end witnessed within $k$ as in 654. The resulting columns of length one may individually be kept or omitted. Remove only red pairings incident to omitted cells. The choice may use the full input and sample. If every remaining component has a column contact tree and no induced domino in its row-column incidence graph, the original components so treated, together with the middle part of 631, admit an expected $O_k(N)$ tetrahedra with disjoint interiors avoiding $L$ and meeting at most $1/p$ inputs each, where $N=r^2+mp^3$. Constants may also depend on the fixed trimming bound.

**Positions.** One further step along a temporary cut witnesses its other end within $k+1$. Each old record supplies $O_k(1)$ candidate positions. The expected numbers of temporary columns, exposed red units and remaining rows are $O_k(N)$, since omitting a singleton cancels at most two red pairings and every straight row has two ends.

Thin pure marks with real faces fixed. From every old record in the smaller sample follow its real intersection run for at most $k+1$ steps. In the incident cell read the other end of the specified ordinary blue chord in the regular chain before subdivision into columns. At a junction use local sectors on either side of the fold. At each step there are constantly many choices, irrespective of how many selected ends now lie in the chain. Put all these positions on both the incident red axes and the real runs as in Section 2 of 650, with their supports and lines. This table has expected size $O_k(N)$. For a specified position in the larger sample retain the old witness and the $O(k+1)$ cells and incident directions along the path by 633 and 652. Their uncut chains and true folds are fixed. Thus any constantly many specified positions appear simultaneously with probability bounded below in terms of the fixed parameters. The adaptive cuts themselves need not recur.

**Terminal graphs.** For each temporary column $C$, including omitted singletons, take its four-corner graph $b_C$. Choose one red chord per column. These intervals have bounded depth on each original side and both ends have witnesses. Use 654 for the chords and the bounded repetitions of old witnesses for the two real runs. By 637 every pure mark meeting the graph without hitting a blue side reaches the chosen red chord. Hence
$$
                   \mathbb E\sum_C e^{c_k |G(b_C)|}=O_k(N).
$$

Use the order of 649–650 on the temporary surface. Wherever a rectangle $K$ traverses $C$, we have $b\le b_C\le V_K\le U$ on the corresponding strip. Splice the graph to $U$ on the unused ends inside $C$, then use the same argument for $C$ inside its original column, as in Section 3 of 629. Thus all closed layers still avoid original marked edges.

Lemma 2 of 650 still gives records. At a fold internal to the column on an outer red side, absence of a record opposite it means that the same opposite temporary column continues over both units. Neither unit was omitted and both pairings are present. At an internal red split the contact continues whenever both columns continue. Hence that lemma uses just the positions above. A retained singleton supplies both its ends.

Group steps as in 650. In a blue merger the old chords on the chosen red side have witnessed ends and bounded depth in each class, also on the original sides. Apply 654, the two real runs and the crossing argument of 637. In a red split each blue side has a temporary column ending there. In the absence of a blue contact, take a point of the crossing in the column specified by the negative side and walk to its true corner on that side. One meets $b_C$ on the actual triangle by 637. Each temporary corner supplies at most one such split. Use the preceding estimate and the two real runs. By 629 the sum of pure-mark exponential moments for the steps in each class is $O_k(N)$.

Read from the merger point or split endpoint as in Sections 3 and 4 of 650 on the table above. Consecutive temporary columns in an original one overlap only at ends. The red walks keep bounded depth. On blue units use the primary sides of 649 and bounded local incidence. Each removed blue seam or opened red contact is still used once. Formula (2) of 639 gives the total exponential moment bound $O_k(N)$ for actual inputs.

**Return.** Each omitted singleton still has $b_C=U$. Along each original column we now have a sequence of consecutive $b_C$. Merge them along whole blue edges by a balanced binary tree on these items until only the original $b$ remains. No red pairings are needed. These are lowering steps of 629. Group again by parent size. Old chords have bounded depth in each class and endpoints among the same temporary positions. Apply 654, 637 and 629. On one original side read from the removed endpoint to the two outer ends. The other side is given by the other end of the middle fold in the retained original cell. Each cut is removed once. The expected number of steps with parent size in $[2^j,2^{j+1})$ is $O_k(N2^{-j})$. Formula (2) of 639 again gives the total actual moment bound. The two stages take every vertical interval from $U$ to the original $b$. Apply 635 and include the unchanged middle part. $\square$

Permanently adding these positions to $P_Q$ would also require estimates on the vertical sections through them. The return to the original columns dispenses with this requirement.
