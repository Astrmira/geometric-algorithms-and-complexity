# 1677　从非凹行取高相对密度的早段，并在预备名单上选坐标

2026-12-26 UTC · 手册第 2 问 · [跨段传递](1665_transferring_horizontal_separation_between_disjoint_intervals_of_rows.md#main) · [有序凹行](1666_a_logarithmic_gap_for_ordered_concave_incidence_tables.md#main) · [全样本聚类](1676_cleaning_an_incidence_table_with_unrestricted_point_pair_multiplicity.md#main) · [代数高度](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　要排除的表

令 $m\to\infty$，$L=\log(2m^2)$，$T_c=L^{1212}$，$0<\pi\le1$，$\pi n\le m^3$。沿用笔记 1675 的原始标号、行、梯形、支配关系及固定的 $C_d$。预列原始人口至少 $n/L^{105}$ 的全部半开二进横档 $[X,2X)$。取原始标号的一个辅助列表，命中由至多十个仿射半平面作布尔组合而成且含至少 $n/L^{105}$ 个标号的每个范围。开闭均可。由有界 VC 维列表可取 $L^{O(1)}$ 长。每个预列档和列表中每个非退化有序三元组给出一张图：
$$
     x'=(x-X)/X,\qquad Y_c=\frac{y-\ell_{12}(x')}{|y_3-\ell_{12}(x'_3)|}.
$$
$\ell_{12}$ 为前两点在 $(x',y)$ 中的连线。对这些图预置 1675 引理 1 的网，参数为 $T_c,\pi,L$。

**定理 1。** 不存在下述表列。各表有至多 $O(m^3)$ 个行及 $O(m^3)$ 个入样标号。对上述布尔范围 $U$，样本数 $X_U$ 与原始人数 $n_U$ 满足
$$
                    |X_U-\pi n_U|\le \pi n_U/2+L^2.                    \tag{1}
$$

* 各行凸集均未被局部网刺中，仅使用入样标号和 1675 引理 2 最近对删除后留下的旗。满足 1675 引理 3 的条件，梯形上限 $h=O(L)$。
* 每行至多 $O(m)$ 项，仅用一个二进横档，各行的档可以不同。旗总数至少 $m^4L^{-o(1)}$。有 $H_i>0$ 使 $H_i\le h_i(p)\le1.005H_i$，行按 $H_i$ 非降排序。
* 任意半宽 $b\ge0$ 的仿射带和正整数 $a$，一行在带内并有至少 $a$ 次高度 $H_j\ge16b$ 的此前出现的标号至多 $O(mL/a+L)$ 个。

常数沿序列固定。这里不要求全表严格凹，不要求任意点对只用一次。

## 2　先最大化，再选固定个数的段

由 1675 的分色和 1662 引理 1，任意 $N,J$ 两侧之间的旗数至多
$$
                     O(L((NJ)^{2/3}+N+J)).                             \tag{2}
$$
度至少 $t_0=mL^4$ 的点所占旗数 $A'$ 满足 $A'\lesssim L((A'J/t_0)^{2/3}+A'/t_0+J)$，故 $A'=O(m^4L^{-5}+m^3L)$。去掉它们。以 $m^3,m^3,m^4$ 归一化任一子表的两侧与旗数为 $a,b,e$，则
$$
              e\lesssim L^4\min\{(ab)^{3/5},(ab)^{2/3}+(a+b)/m\}.
$$
当 $a\le b$，用最大度及 $\min(a,b/m)\le a^{2/5}(b/m)^{3/5}\le(ab)^{3/5}$，末步用 $a\ge m^{-3}$。另一侧相同。

令 $p=11/20$，最大化 $\Phi=e/(ab)^p$。各档两侧均不重用，$\sum_j(a_j b_j)^p\le((\sum a_j)(\sum b_j))^p$，故能取单档最大者。$\Phi\ge L^{-o(1)}$，而 $\Phi\lesssim L^4(ab)^{1/20}$，故 $ab\ge L^{-80-o(1)}$，$e\ge L^{-44-o(1)}$。今后只在这一档用 $x'$。相对于最大者自身，任一矩形的两侧比例 $x,y$ 与旗占比满足
$$
                         \text{旗占比}\le(xy)^p .                     \tag{3}
$$
删一个顶点得最低度至少为相应平均度的 $p$ 倍。(3) 也给连通性，因为两侧非空的多个分量会有 $\sum_j(x_jy_j)^p<1$。

取一个足够大的**固定**整数 $q$，将有序行均分成 $q$ 段。每点指派给它使用次数最多的一段，由 (3) 及 Hölder，各点的最大段次数之和占比至多 $(2/q)^{2p-1}$。最大段次数超过自身度数十分之一的点占比至多 $10(2/q)^{2p-1}/p<1/2$。其余每点至少一半次数来自次数不低于自身度数 $1/(2q)$ 的段，所以可取五段。在至多 $q^5$ 种选择中固定一种，得到 $E,Z,W,T,F$ 和点侧固定正比例的共同标号 $U$，每个标号在每段出现至少为平均点度的固定正比例。

## 3　只在辅助表取凹行

记 $\tau_0=\max_E H_i$，$H_-,H_+$ 为 $W$ 的最小、最大高度，$H_F=\min_F H_i$。用自然对数置
$$
          G=\min\{\log(H_-/\tau_0),\log(H_F/H_+)\},\qquad
          w=\exp(-G/m^{0.0004}).
$$
取较小间隙中的 $Z$ 或 $T$。对任一 $S\subseteq U$，$|S|=m^{3-o(1)}$，先限于 $S$ 再按 1675 引理 3 取上凸链。仍有 $m^{4-o(1)}$ 旗。舍去不足平均长度一半的行，其余截齐到该数向下取整，行长 $m'=m^{1+o(1)}$，两侧各 $m^{3+o(1)}$，用最大度即知。删旗只减历史。行在抬高 $H_i$ 的带内误差至多 $0.005H_i$。上链割线在 $x'$ 下离基线方向至多 $1.005H_i$，而原角半径至少 $500H_i$。故半径 $10H_i$ 的行区间在共点处不交。历史参数 $m/m'=m^{o(1)}$，满足 951 第 1 节要求。

现用 953 定理 2、954 定理 1 和 1665 引理 1 的证明，只在这张截齐表内进行。为明确换参，取秩指数 $1$ 和 $0.001$。前者给 $G\ge m^{1-o(1)}$，后者给横距 $b_*$ 满足 $G\ge m^{0.001-o(1)}\log(8/b_*)$。在 954 的早期子表上，正纵向仿射变换后坐标至多 $m^{3+o(1)}$，误差至多 $(8/b_*)^{-m^{0.001-o(1)}}$。取 $v_a=(2m'/b_*)^{-\log^2(2m')}/4$。两种窗口的重数至多 $m^{0.001+o(1)}$。按 1660 第 2、3 节用固定层数聚类，所得 $0<r_a\le v_a$ 满足
$$
         \log(1/r_a)=O(\log^2(2m)\log(2m/b_*))\le G/m^{0.00065}.
$$
取 $m^{1/2}$ 为大簇门槛，亦可直接用 1676 引理 1，$b_0=m^{0.01}$。损失 $m^{4-\Omega(1)}$ 旗。由点最低度得 $S'\subseteq S$，$|S'|=m^{3-o(1)}$，其纵坐标模至多 $m^5$，每点半径 $r_a$ 内至多 $m^{0.51}$ 个标号。长 $v_a$ 的横区间至多含 $m^{2.01}$ 个，因逐行重数求和后可除以最低度。

回到未稀释的表。把横轴分成宽 $w$ 的半开格，每行标出其中有至少 $m^{0.001}$ 个 $U$ 项的格内全部 $U$ 旗，行格对数至多 $m^{4-0.001+o(1)}$。若总标记量可在子序列上达 $m^{4-o(1)}$，由最大度及去掉低标记度点，可取 $m^{3-o(1)}$ 个各有 $m^{1-o(1)}$ 次标记的点作 $S$。于是 $S'$ 上也有 $m^{4-o(1)}$ 次标记。只对这些标记取上链，仍有该量级。

按 1665 第 2 节去掉距各行两端不超过 $v_a$ 的项。每行至多付四个宽 $v_a$ 的格。各格有 $n_j$ 点、$d_j$ 个付费行，两者总和各至多 $m^{3+o(1)}$，$n_j\le m^{2.01}$。由 1662 引理 1 混合项费用至多常数倍 $(\sum n_j^2)^{1/3}(\sum d_j)^{2/3}\le m^{3.67+o(1)}$。辅助坐标保持凹性，故其余割线按原两端比较，斜率模至多 $2m^5/v_a$。同一行同一 $w$ 格内的两点距离至多 $(1+2m^5/v_a)w<r_a$。点对在这些凹行中不重复，故非单点格合计至多 $2|S'|m^{0.51}$ 项。单点格至多为原标记行格对数，矛盾。

故原标记仅有 $m^{4-\Omega(1)}$ 旗。删掉它们，在 $E,W,F$ 中任一段失去超过一半次数的点也丢掉。由次数下界和最大度损失仍有固定幂节省。余下每行每长 $w$ 的闭横区间至多有 $m^{0.002}$ 项。

## 4　相对密度、方向与图表

在早段和余下共同点上仍保留第 2 节最大者的固定比例旗。因此重做同一最大化后仍有 $\Phi\ge L^{-o(1)}$，两侧和旗数仍有第 2 节的粗下界，并有 (3)。用这次的规模 $N,J,A$，则
$$
                A/(NJ)^{2/3}=\Phi(ab)^{p-2/3}\ge L^{-o(1)}.           \tag{4}
$$
这是后面模型所需的密度。未把 $L^{O(1)}$ 的辅助稀释放入 (4)。

写 $n_1=N+J$。在 $F$ 内只看这些点，逐点略去最早一半出现，仍计它们为历史。某行余下 $m^{1-o(1)}$ 项，各有 $m^{1-o(1)}$ 次高度至少 $H_F$ 的历史。任一半宽 $H_F/16$ 的仿射带只含其中 $m^{o(1)}$ 项，故相对两端弦有一项偏差大于 $H_F/16$。

取当前早段在 $x'$ 下的**基线**斜率极差 $S_*$，减去最小斜率乘 $x'$。沿连通路径，纵向振幅至多 $n_1(S_*+2\tau_0)$。因 $\tau_0\le H_F e^{-2G}$，刚才的偏差迫使 $S_*\ge H_F/(32n_1)$。纵向平移后除以 $S_*$，将缩放后的中段高度仍记为 $H_-,H_+$，$\tau=\tau_0/S_*$。抬高后的行参数为 $s,b$，则
$$
 |Y|,|b|\le 3n_1,\quad 0\le s\le1,\quad \tau\le H_-e^{-G},\quad
                   H_+\le32n_1e^{-G},\quad\tau\le e^{-G}.
$$
两条极端行的跨度均至少 $w$。若全点到某仿射函数的一致距离为 $e_0$，两行各取两端得 $1\le4(e_0+\tau)/w$，故 $e_0\ge w/5$。

令 $v=(2m/w)^{-\log^2(2m)}$，$\log(1/v)\le G/m^{0.0003}$。沿 1666 第 3 节，把长 $v$ 方向区间的行按共点分成分量。区间左端为 $s_0$，每分量的 $Y-s_0x'$ 振幅至多 $2n_1(v+\tau)$。若一个分量至少有 $m^{2.003}$ 点，从这些点开始标记。已标点占比 $a'$ 时至少有 $pa'$ 的旗接到它们。每行至多 $m^{0.002}$ 个已标点的行合计仅占 $m^{-0.998+o(1)}=o(a')$。由 (3) 余下行占比至少 $c(a')^{9/11}$。每行可用两个相隔至少 $w$ 的已标点插值。将这些行的邻点全标出，最低度与 (3) 给出至少 $c'(a')^{9/11}$ 的点占比。在 $O(1+\log\log m)$ 轮内达到固定正比例。每轮把误差加 $2\tau$ 再至多乘 $8/w$，所得误差仍小于 $(2n_1/w)^{-D'(1+\log\log(4n_1))}$，对每一固定 $D'>0$ 成立。用 746 引理 1 将一次多项式小值传播至全表，因 (3) 及每行短窗占比趋零。与 $w/5$ 矛盾。

所以每分量点数 $P<m^{2.003}$。由最低行度和 (2)，行数 $D'\le m^{o(1)}(P^2/m^3+P/m)\le m^{1.006+o(1)}$。在宽 $v$ 的半开方向格中按分量删去局部点度至少 $m^{0.006}$ 的旗。按第 2 节的高次估计，损失至多 $m^{o(1)}\sum(D'+(D')^2/m^{0.012})\le m^{4-0.006+o(1)}$，每行只付一次。任一束在长 $v$ 的方向窗口至多有 $2m^{0.006}$ 项。

选择图表时仍用删方向前的早段。由 (1)，含至少 $N/2$ 个早段点的上述范围，其原始人口至少为 $n/L^{105}$，因 $N\ge m^3L^{-80-o(1)}$。故本档已被预列。取带区 $V=\{0\le x'<1,\ |Y|\le m^5\}$ 内一辅助点。去掉距它横向至多 $w$ 的竖条，按每行重数和点最低度至多去掉 $o(N)$ 点，仍能取第二个辅助点。两点在此坐标下的连线 $g$ 有 $|g'|\le2m^5/w$。若 $|Y-g|\le v$ 含一半早段点，直接用 746 引理 1 又与 $w/5$ 矛盾。故从 $V$ 去掉该薄带后能取第三个辅助点，离线高度 $\sigma_*\in[v,4m^5/w]$。预备图恰为 $Y_c=(Y-g)/\sigma_*$，因为纵坐标公共仿射变换在比值中消去。正逆两向可取 $Z_*=100m^6/(wv)$，$\log Z_*\le G/m^{0.0002}$。预备图中任意最大范数球是原图的平行四边形，由 (1) 得人口转移。

## 5　统一的七点检验

笔记 1676 定理 2 的条件现均成立，取 $C=100$。删旗后 (4) 仍成立，有双向割线表示和间距 $\xi$，$\log(1/\xi)\le G/m^{0.0001}$。令 $I=(NJ)^{2/3}$，$\Delta\le1$ 是 $L^{-o(1)}$ 量级的密度下界。用 1305 第 3 节，两个参数都取 $t_*=\lfloor\min(I/N,I/J)\rfloor=mL^{\pm O(1)}$，远大于 $1/\Delta$。有一块两侧各至多 $M^3$，旗数至少 $\Delta'M^4$，其中 $M\asymp t_*$，$\Delta'\asymp\Delta$。原标号不变。

用 1656 定理 1，局部重数一、半径 $\xi/4$、坐标界 $\mathcal B=16m^6/\xi$，$\ell=1+\log\log(4M)$。有 $\ell\log\mathcal B=o(G)$，精度足够，且
$$
        V_*=\exp((C'/\Delta')^{C'})(\log(4M))^{C'}=m^{o(1)}
$$
因 $(C'/\Delta')^{C'}=L^{o(1)}=o(\log m)$。按 1658 第 2 节将模型送回原图，位移至多 $\mathcal B^{O(\ell)}\tau\le H_- e^{-G/2}$。任一四点标架化后三点的归一行列式模若非零，至少为 $e^{-V_*}$，由 1656 的固定复杂度有理求值。

模型所用子图有 $m^{4-o(1)}$ 旗和 $m^{3-o(1)}$ 点。去掉短于 $m^{1/2}$ 的行，仍能选两条共点长行，各另选两点。它们互异。两直线平移至共点后，将这四点竖移至线上至多各 $2\tau$，每个三阶子式的模至少 $\xi^3$，为一个行内横距、另一行一点到中心的横距和方向差之积。

中段只看同一批模型标号的原出现。照晚段历史论证取得一行的两端和偏离弦大于 $H_-/16$ 的一点，端点横距至少 $w$，行自身在半宽 $H_+/100$ 的带内。三点行列式模在 $[wH_-/16,H_+/50]$ 内。返回真实点再施加模型位移，行列式误差 $O(m^5(\tau+H_-e^{-G/2}))$ 既是 $o(\xi^3)$ 又是 $o(wH_-)$。故前四点给标架，后三点读数非零。标架矩阵与逆由余子式公式至多为 $(m^5/\xi)^{O(1)}$，所以归一读数至多 $(m^5/\xi)^{O(1)}H_+\le e^{-G/2}<e^{-V_*}$，矛盾。$\square$

<a id="english"></a>

# An early table of high relative density and a finite choice of coordinates

**Theorem 1.** Let $m\to\infty$, $L=\log(2m^2)$, $T_c=L^{1212}$, $0<\pi\le1$, $\pi n\le m^3$. Use the original sites, rows, trapezoids and domination of Note 1675 with $C_d$ fixed. List the dyadic half-open abscissa bins $[X,2X)$ of original population at least $n/L^{105}$. Take a list of $L^{O(1)}$ original sites meeting every Boolean combination of at most ten open or closed half-planes of at least this population, by bounded VC dimension. For every listed bin and every nondegenerate ordered triple from the list use the chart
$$
        x'=(x-X)/X,\qquad Y_c=\frac{y-\ell_{12}(x')}{|y_3-\ell_{12}(x'_3)|},
$$
where $\ell_{12}$ joins the first two in $(x',y)$. Prepare a net as in Note 1675 Lemma 1 for these charts and $T_c,\pi,L$.

There is no sequence of tables on $O(m^3)$ rows and $O(m^3)$ sampled sites with the following properties. For every range above, without a lower mass restriction, its sampled and original counts satisfy
$$
                       |X_U-\pi n_U|\le\pi n_U/2+L^2 .                   \tag{1}
$$
* Row hulls miss the prepared net. Flags use sampled sites surviving the nearest-pair deletions of Note 1675 Lemma 2. Its Lemma 3 applies with $h=O(L)$.
* There are at least $m^4L^{-o(1)}$ flags. Each row has $O(m)$ entries in one dyadic abscissa bin, which may vary with the row. Actual heights lie in $[H_i,1.005H_i]$ for $H_i>0$. Order rows by nondecreasing $H_i$.
* In any affine band of vertical half-width $b\ge0$, entries of a row with at least $a$ earlier occurrences having $H_j\ge16b$ number $O(mL/a+L)$ for every positive integer $a$.

**Proof. Selection.** By coloring and Note 1662 Lemma 1 every restriction to $N,J$ vertices has
$$
                         O(L((NJ)^{2/3}+N+J))                           \tag{2}
$$
flags. If $A'$ flags are at sites of degree at least $t_0=mL^4$, use (2) on at most $A'/t_0$ sites. This costs $O(LJ+L^3J^2/t_0^2)=O(m^3L+m^4L^{-5})$. Drop them. Normalize sizes and flag count by $m^3,m^3,m^4$ to $a,b,e$. The degree cap and (2) give
$$
             e\lesssim L^4\min\{(ab)^{3/5},(ab)^{2/3}+(a+b)/m\}.
$$
For $a\le b$ use $\min(a,b/m)\le a^{2/5}(b/m)^{3/5}\le(ab)^{3/5}$ since $a\ge m^{-3}$ for nonempty sets. Exchange sides otherwise.

Maximize $\Phi=e/(ab)^p$ with $p=11/20$. Bins are disjoint on both sides, so $\sum_j(a_jb_j)^p\le((\sum a_j)(\sum b_j))^p$ allows a single-bin maximizer. We have $\Phi\ge L^{-o(1)}$ and $\Phi\lesssim L^4(ab)^{1/20}$, hence $ab\ge L^{-80-o(1)}$ and $e\ge L^{-44-o(1)}$. Normalize horizontally on this bin. Relative to the maximizer, rectangles of side fractions $x,y$ have flag fraction at most
$$
                                  (xy)^p .                              \tag{3}
$$
Single-vertex removal gives minimum degrees at least $p$ times the side averages. The graph is connected since for multiple components $\sum_j(x_jy_j)^p<1$.

Use a large fixed number $q$ of balanced consecutive row intervals. Assign each site to its most frequent interval. By (3) and Hölder the maxima sum to a fraction at most $(2/q)^{2p-1}$ of all flags. Sites with a maximum exceeding a tenth of their degree occupy fraction at most $10(2/q)^{2p-1}/p<1/2$. Each remaining site has at least half its uses in intervals with at least $1/(2q)$ of its degree each, so at least five such intervals. Fix one of at most $q^5$ choices. This gives successive intervals $E,Z,W,T,F$ and a constant fraction $U$ of the sites, each occurring in every interval at least a constant times the average site degree.

**Auxiliary chains.** Put $\tau_0=\max_E H_i$, let $H_-,H_+$ be the extreme heights in $W$, and put $H_F=\min_F H_i$. With natural logarithms set
$$
     G=\min\{\log(H_-/\tau_0),\log(H_F/H_+)\},\qquad w=\exp(-G/m^{0.0004}).
$$
Use $Z$ or $T$ inside the smaller gap. For any $S\subseteq U$, $|S|=m^{3-o(1)}$, restrict to $S$ before taking upper chains by Note 1675 Lemma 3. There are still $m^{4-o(1)}$ flags. Drop rows shorter than half the average, truncating the rest to that length rounded down. Row length is $m'=m^{1+o(1)}$ and both sizes are $m^{3+o(1)}$ by the degree caps. Each row lies within $0.005H_i$ of its translated baseline. Secants with respect to $x'$ differ from the baseline slope by at most $1.005H_i$ while the transformed angular radii are at least $500H_i$. Intervals of radius $10H_i$ therefore work. History counts cannot increase and $m/m'=m^{o(1)}$, giving the hypotheses in Note 951 §1.

Apply Note 953 Theorem 2, Note 954 Theorem 1 and the proof of Note 1665 Lemma 1 within this truncated table. The ranks $1$ and $0.001$ give $G\ge m^{1-o(1)}$ and a width $b_*$ with $G\ge m^{0.001-o(1)}\log(8/b_*)$. The early subtable of Note 954 has coordinates at most $m^{3+o(1)}$ after a positive vertical affine change and residual at most $(8/b_*)^{-m^{0.001-o(1)}}$. At $v_a=(2m'/b_*)^{-\log^2(2m')}/4$ the two window counts are at most $m^{0.001+o(1)}$. Use Note 1676 Lemma 1 with $b_0=m^{0.01}$ and threshold $\sqrt m$ for a fixed number of levels. The final radius $r_a\le v_a$ satisfies
$$
          \log(1/r_a)=O(\log^2(2m)\log(2m/b_*))\le G/m^{0.00065}.
$$
Removing large neighborhoods costs $m^{4-\Omega(1)}$ flags. By the minimum site degree this leaves $S'\subseteq S$, $|S'|=m^{3-o(1)}$, with ordinate moduli at most $m^5$ and at most $m^{0.51}$ sites within $r_a$ of each site. Each abscissa interval of length $v_a$ has at most $m^{2.01}$ sites by summing row counts and dividing by minimum degree.

Back in the unthinned table mark all $U$ flags in row-bins of width $w$ with at least $m^{0.001}$ such flags. At most $m^{4-0.001+o(1)}$ row-bins qualify. If the marked flags number $m^{4-o(1)}$ on a subsequence, the maximum degree and removal of small marked degrees give $m^{3-o(1)}$ sites with at least $m^{1-o(1)}$ marks each. Take these as $S$. On $S'$ there are still $m^{4-o(1)}$ marks. Take upper chains only on these marks, retaining this order of magnitude.

As in Note 1665 §2 remove entries within $v_a$ of either extreme of their row. Each row pays at most four $v_a$-bins. With $n_j$ sites and $d_j$ paying rows per bin, each sum is at most $m^{3+o(1)}$ and $n_j\le m^{2.01}$. By Note 1662 Lemma 1 the mixed cost is at most a constant times $(\sum n_j^2)^{1/3}(\sum d_j)^{2/3}\le m^{3.67+o(1)}$. Concavity persists in the auxiliary coordinates, so comparison with former extremes bounds remaining secant slopes by $2m^5/v_a$ in modulus. Two entries of one row in the same $w$-bin have distance at most $(1+2m^5/v_a)w<r_a$. Each such pair occurs at most once on the extracted chains. Nonsingleton row-bins cost at most $2|S'|m^{0.51}$ and singletons at most the original count of marked row-bins, a contradiction.

Thus only $m^{4-\Omega(1)}$ original flags were marked. Remove them and sites losing over half their uses in any of $E,W,F$. The degree bounds preserve a power saving in the loss. Every row now has at most $m^{0.002}$ entries in any closed window of length $w$.

**Relative density and slopes.** On the remaining common sites in $E$ we still have a constant fraction of the first maximizer's flags. Repeat the maximization. Again $\Phi\ge L^{-o(1)}$ with the same coarse size bounds and (3). For the new counts $N,J,A$ this gives
$$
                     A/(NJ)^{2/3}=\Phi(ab)^{p-2/3}\ge L^{-o(1)} .       \tag{4}
$$
No auxiliary thinning factor enters (4).

Write $n_1=N+J$. In $F$ use these sites, omitting the first half of each site's uses but counting them for history. Some row has $m^{1-o(1)}$ remaining entries with $m^{1-o(1)}$ earlier uses at heights at least $H_F$. Only $m^{o(1)}$ fit in any band of half-width $H_F/16$. One deviates by more than $H_F/16$ from the chord of their extremes.

Use the range $S_*$ of early **baseline** slopes with respect to $x'$ and subtract the least slope times $x'$. Connected paths give ordinate oscillation at most $n_1(S_*+2\tau_0)$. Since $\tau_0\le H_F e^{-2G}$, we have $S_*\ge H_F/(32n_1)$. Translate vertically and divide by $S_*$. Keep $H_-,H_+$ for the scaled heights and put $\tau=\tau_0/S_*$. With $(s,b)$ the translated baseline parameters,
$$
 |Y|,|b|\le3n_1,\quad0\le s\le1,\quad\tau\le H_-e^{-G},\quad
 H_+\le32n_1e^{-G},\quad\tau\le e^{-G}.
$$
The extreme rows span at least $w$ each. If all points are within $e_0$ of an affine function, the two endpoint comparisons give $1\le4(e_0+\tau)/w$, so $e_0\ge w/5$.

Let $v=(2m/w)^{-\log^2(2m)}$, with $\log(1/v)\le G/m^{0.0003}$. In a slope interval of length $v$ starting at $s_0$ group rows by connectivity through shared sites. On a component $Y-s_0x'$ has oscillation at most $2n_1(v+\tau)$. Start marking from a component of at least $m^{2.003}$ sites if one exists. Marked fraction $a'$ supports at least $pa'$ of the flags. Rows with at most $m^{0.002}$ marks account for at most $m^{-0.998+o(1)}=o(a')$. By (3) the remaining rows have fraction at least $c(a')^{9/11}$ and permit interpolation from marks separated by $w$. Mark all their neighbors. Minimum degree and (3) give site fraction at least $c'(a')^{9/11}$. A positive constant fraction is reached in $O(1+\log\log m)$ rounds, each adding $2\tau$ to the error and multiplying by at most $8/w$. The error is still below $(2n_1/w)^{-D'(1+\log\log(4n_1))}$ for every fixed $D'>0$. Note 746 Lemma 1 applies to affine propagation by (3) and the vanishing proportion per short window. This contradicts $w/5$.

Thus each component uses $P<m^{2.003}$ sites. By minimum row degree and (2), its row count $D'$ satisfies $D'\le m^{o(1)}(P^2/m^3+P/m)\le m^{1.006+o(1)}$. In half-open slope bins of width $v$ delete flags at sites of local degree at least $m^{0.006}$ per component. As in the high-degree estimate above the cost is at most $m^{o(1)}\sum(D'+(D')^2/m^{0.012})\le m^{4-0.006+o(1)}$. Each row pays once. Closed windows of length $v$ now contain at most $2m^{0.006}$ slopes per pencil.

**Choosing the chart.** Use the table before slope deletions. By (1), a range containing at least $N/2$ early sites has original population at least $n/L^{105}$ since $N\ge m^3 L^{-80-o(1)}$. The bin was listed. Take an auxiliary site in $V=\{0\le x'<1,\ |Y|\le m^5\}$. Remove the strip of horizontal radius $w$ about it. This loses only $o(N)$ early sites by the row window and minimum site degree bounds. Take a second auxiliary site there. Their line $g$ satisfies $|g'|\le2m^5/w$. If $|Y-g|\le v$ contains half the early sites, Note 746 Lemma 1 again contradicts $w/5$. Hence take a third auxiliary site in $V$ outside this band with vertical deviation $\sigma_*\in[v,4m^5/w]$. Its prepared chart is exactly $Y_c=(Y-g)/\sigma_*$, since the common affine ordinate change cancels. Both Lipschitz bounds hold with $Z_*=100m^6/(wv)$ and $\log Z_*\le G/m^{0.0002}$. The balls are parallelograms in the input plane so (1) applies.

**Seven points.** Apply Note 1676 Theorem 2 with $C=100$. We retain (4) and get both secant representations with gap $\xi$, $\log(1/\xi)\le G/m^{0.0001}$. Write $I=(NJ)^{2/3}$ and take a density lower bound $\Delta=L^{-o(1)}\le1$. In Note 1305 §3 use both parameters equal to $t_*=\lfloor\min(I/N,I/J)\rfloor=mL^{\pm O(1)}$, much larger than $1/\Delta$. Obtain a block of sizes at most $M^3$ with at least $\Delta'M^4$ flags for $M\asymp t_*$ and $\Delta'\asymp\Delta$, preserving original labels.

Use Note 1656 Theorem 1 with multiplicity one, radius $\xi/4$, bound $\mathcal B=16m^6/\xi$ and $\ell=1+\log\log(4M)$. Precision suffices as $\ell\log\mathcal B=o(G)$. We have
$$
       V_*=\exp((C'/\Delta')^{C'})(\log(4M))^{C'}=m^{o(1)}
$$
since $(C'/\Delta')^{C'}=L^{o(1)}=o(\log m)$. As in Note 1658 §2 model displacements in the original chart are at most $\mathcal B^{O(\ell)}\tau\le H_-e^{-G/2}$. Each nonzero normalized three-point determinant in any four-point frame has modulus at least $e^{-V_*}$ by bounded rational evaluation.

The modeled subgraph has $m^{4-o(1)}$ flags and $m^{3-o(1)}$ sites. Drop rows shorter than $m^{1/2}$. Two long rows share a center. Select two further sites on each. They are distinct. Translate the lines through the center and move the four sites vertically to them by at most $2\tau$. Each triple minor has modulus at least $\xi^3$, the product of one horizontal gap, a horizontal distance to the center on the other row and the slope gap.

In $W$ use the original occurrences of exactly the model site labels. As for $F$, take a row's extremes and one entry deviating by more than $H_-/16$ from their chord. The span is at least $w$ and the row is in a band of half-width $H_+/100$. The determinant modulus is in $[wH_-/16,H_+/50]$. Returning to actual coordinates and applying the model moves costs $O(m^5(\tau+H_-e^{-G/2}))$ in determinants, both $o(\xi^3)$ and $o(wH_-)$. The first four give a frame and the other three a nonzero reading. By cofactors the frame matrix and inverse are bounded by $(m^5/\xi)^{O(1)}$, giving normalized reading at most $(m^5/\xi)^{O(1)}H_+\le e^{-G/2}<e^{-V_*}$, a contradiction. $\square$
