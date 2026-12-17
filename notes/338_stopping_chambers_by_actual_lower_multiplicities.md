# 338　用真实低重相交数估计剩余腔室

2026-12-17 · [English proof](#english) · [抽样微分](177_partial_cuttings_from_chamber_derivatives.md#top) · [停止递推](186_covering_almost_all_true_vertices_by_stopping_chambers.md#contract) · [边界腔室](194_vertices_next_to_boundary_chambers.md#boundary) · [三维应用](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#main)

<a id="main"></a>

## 1　把低维相交也作为参数

固定 $d\ge2$。对一般位置的 $n$ 张闭 $(d-1)$ 维单形，以 $I_j$ 记有公共点的无序 $j$ 元组数，$I_1=n$，$I_d=m$。可要求来自不同标签的各面仿射包相遇时横截。给 $1\le K\le n$，记
$$
                     D_K=\sum_{j=1}^{d-1}K^{d-j}I_j .
$$

**定理 1。** 有常数 $\eta_d\in(0,1)$，可取 $O_d(m/K^d)$ 只内部互不相交的闭单形，每只开内部至多遇到 $K$ 个输入，遗漏的真 $d$ 重交点数至多
$$
            C_d m\min\{1,(D_K/m)^{\eta_d}\}.                 \tag{1}
$$
$m=0$ 取空族并将右侧读作零。这里按闭覆盖计，只覆盖真交点的要求沿用 [186](186_covering_almost_all_true_vertices_by_stopping_chambers.md#result)，允许空间有空隙。若只算开单形覆盖，可再加 $O_d(m/K)$。

**推论 2。** 令 $m_\partial$ 数至少属于一只边界腔室闭包的真 $d$ 重交点。这里包括无界腔室及闭包触及任一输入相对边界的腔室。则
$$
          m_\partial\le C_d m\min\{1,(D_1/m)^{\eta_d}\}.     \tag{2}
$$
特别在三维，$D_1=n+I_2$。即使 $m\ll n^2$，当 $m/(n+I_2)\to\infty$ 时，边界腔室也只用到 $o(m)$ 个三重交。

<a id="edges"></a>

## 2　只沿实际截片数边界事件

记 $A$ 为任意样本，$L=K/4$。好腔室指有界、闭包不遇已选标签的相对边界、遇到全体中至多 $L$ 个标签相对边界的开腔室。对真相交子族 $J$，写 $\mathbf1_A(J)$ 表示全部入样。定义
$$
 \begin{aligned}
 E(A)=\sum_{1\le |J|\le d-1,\ \cap_{j\in J} T_j\ne\varnothing}
 \left(\mathbf1_A(J)+
            K^{-1}\sum_{i\in J}\mathbf1_A(J\setminus\{i\})\right).
 \end{aligned}
$$

**引理 3。** 好腔室至少有 $m(A)-O_d(E(A))$ 只，$m(A)$ 是样本真 $d$ 重交数。

**证明。** [177 §3](177_partial_cuttings_from_chamber_derivatives.md#top) 的神经复形证明中，顶维边界算子的秩至多为样本实际相交的 $(d-1)$ 元组数。这已由第一项支付。只需估计因接触边界被丢掉的有界腔室。

在标签 $i$ 的一个真面 $F$ 的相对内部工作，$\dim F\le d-2$。只用样本中其他标签的**真实单形**截它。将接触点按包含该点的其他入样标签集合 $B$ 以及这些标签各自包含该点的唯一相对开面分类。固定这些面以后，尚未排除额外标签时，交集是相对开凸集 $U$，维数 $h\le d-2-|B|$。仍需从中去掉其余入样单形。在每个剩余分支上，附近腔室的组合不变。具体地，沿分支中的路，局部入射面及各自的线性不等式方向固定，其他真面在每个小邻域内缺席。局部开扇区能沿路接通，任一闭包接触都来自某个这样的扇区。只用有界个方向和有界个扇区，故每个分支只计 $O_d(1)$ 只腔室。这包括端点接触。

用到的初等计数如下。相对开凸的 $h$ 维区域中删去有限批闭凸超平面片，剩余分支数至多为在此区域有真实交点的至多 $h$ 个片的子族数，含空族。为看清这一点，逐片加入。一片在旧开区域内扣掉旧片后每个连通部分，至多多分出一块。沿这一部分的路径在其支撑两侧略作平移，可见每侧邻接至多一块。任两点间的旧路径可改成一般折线，只横穿片的相对内部。故把新块作为图顶点、横穿作为边，旧分支内所得图连通，块数的增加不超过这些部分数。低维片本身不能断开开集。对新片的相对内部与旧片的截面归纳即可，横截相遇时每个有用的截片仍降一维。零维时直接读出，只有非空区域有贡献。

因此这里的每次计数可记给 $i$、$B$ 及至多 $h$ 个另外入样标签。它们真有公共点，合计至多 $d-1$ 个。固定这一子族，面选择和角色分配只有维数常数种。若 $i$ 也入样，则用第一项。对全部 $i$ 求和，丢掉边界名单过长的腔室再除以 $L$，使用第二项。这证明引理。$\square$

<a id="iteration"></a>

## 3　旧壁固定的多轮估计

给出 [186 §§2–5](186_covering_almost_all_true_vertices_by_stopping_chambers.md#conditional) 中所需改动。选定旧样本 $R$ 和仍处理的旧开腔室并 $U$ 后，以概率 $q$ 抽未选标签，所得并样本记 $A(q)$。令
$$
             E_R(Q)=\mathbb E[E(A(Q))\mid R,U].
$$
在 $q\le Q$ 时引理 3 的期望误差由 $C_dE_R(Q)$ 支配，因为各项对样本单调。故 186 式 (3) 的下界可用此误差代换。旧壁微分式 (4) 未使用该计数。于是沿用该文的 $\theta,B,\lambda$，特别 $B\lambda>1$，其式 (6) 成为
$$
             \mathbb E[Z'\mid R,U]\le
                         \lambda Z+C_d E_R(Q)/Q^d .          \tag{3}
$$
这里 $V_b$ 只数仍在 $\overline U$ 中、恰有 $b$ 个生成标签已入样的真交点，$Z=\sum_b(\theta B/Q)^bV_b$，下一轮用新 $V_b'$ 及权 $(\theta/Q)^b$。

设 $\rho=m/D_K$。只需处理 $\rho\ge 2^d$。取
$$
      Q_1=K^{-1}\rho^{-1/d},\quad Q_j=B^{j-1}Q_1,\quad
      J_*=\max\{j:Q_j\le1/(2K)\}.
$$
每轮仍在 $[e^{-T}Q_j,Q_j]$ 上按对数均匀选择概率，在全体未选标签中独立抽取。对固定的 $a$ 个标签，都已进入本轮以 $Q_j$ 计算的并样本的概率至多 $(C Q_j)^a$。可预先为每轮每个标签给独立随机数，以各轮确定的上限支配。故
$$
 \begin{aligned}
 \mathbb E[E_{R_{j-1}}(Q_j)]/Q_j^d
    &\le C_d\sum_{i=1}^{d-1} I_i
         \left(Q_j^{i-d}+K^{-1}Q_j^{i-1-d}\right)\\
    &\le C'_d m B^{-(j-1)} .                                 \tag{4}
 \end{aligned}
$$
在首轮代入，括号至多 $2 K^{d-i}\rho$，以后每项至少按 $B^{-1}$ 衰减。(3)–(4) 给出 $\mathbb E Z_j=O_d(m\lambda^j)$ 和 $\sum_j\mathbb E Z_j=O_d(m)$。

每轮取走好腔室，细分的期望费用仍由 186 式 (9) 控制为 $C_d K^{-d}\mathbb E Z_{j-1}$。终轮权重各有维数常数下界，遗漏点仍在终轮闭包中。因 $J_*>\log_B(\rho^{1/d}/2)$，可取 $\eta_d=\min(1/2,-\log\lambda/(d\log B))$。对费用和遗漏数同时用 Markov 界得 (1)。开覆盖的边界项同 186。$K=1$ 时每只取走的腔室闭包都避开全体原边界，任何边界腔室必整只留在未处理区域中，无界腔室也不能被取走。因此其闭包内真交点同样受末轮估计，得到 (2)。$\square$

<a id="english"></a>

## English proof

**Statement.** In fixed dimension $d\ge2$, take $n$ closed $(d-1)$-simplices with the general position of [177](177_partial_cuttings_from_chamber_derivatives.md#result), including transverse incidences of faces from distinct labels. Let $I_i$ count intersecting $i$-subsets, $I_1=n$, $I_d=m$, and $D_K=\sum_{i<d} K^{d-i}I_i$ for $1\le K\le n$, starting at $i=1$. There are $O_d(m/K^d)$ closed full-dimensional simplices with disjoint interiors meeting at most $K$ inputs each in the interior. They miss at most
$$
                C_d m\min\{1,(D_K/m)^{\eta_d}\}
$$
true $d$-fold points for some $\eta_d>0$. Use the empty family when $m=0$. Counting only open coverage costs an additional $O_d(m/K)$ missed points. Space outside the union may remain uncovered. With $K=1$ the same closed-count bound holds for the number of true vertices incident to at least one unbounded chamber or chamber whose closure meets an original relative boundary.

**Boundary incidences.** For any sample $A$, use the good chambers of [186](186_covering_almost_all_true_vertices_by_stopping_chambers.md#conditional) with list threshold $K/4$. Write $\mathbf1_A(J)$ for $J\subseteq A$ and put
$$
 E(A)=\sum_{\substack{1\le|J|<d\\ \cap_{j\in J}T_j\ne\varnothing}}
     \left(\mathbf1_A(J)+K^{-1}\sum_{i\in J}\mathbf1_A(J\setminus\{i\})\right).
$$
There are at least $m(A)-O_d(E(A))$ good chambers. The nerve argument of [177 §3](177_partial_cuttings_from_chamber_derivatives.md#top) charges the rank of the top boundary map to actual intersecting $(d-1)$-subsets. For the remaining loss fix a proper face of input $i$. Stratify its relative interior by the other selected labels $B$ containing the point and their incident relatively open faces. For fixed choices one obtains a relatively open convex set of dimension $h\le d-2-|B|$ with the other selected simplices removed. Each component sees only boundedly many adjacent chambers. Along any path in it the incident linear inequalities have fixed orientations, the other sheets are locally absent, and each open sector continues along the path. This also handles contacts at a vertex.

In a relatively open convex $h$-domain, removing closed convex hyperplane patches creates at most as many components as there are subfamilies of at most $h$ patches meeting in the domain, including the empty choice. Insert patches in order. Within a previous open component, each component of the relative interior of the new patch away from the old patches sees at most one new region on each side by a small translation of paths. Generic polygonal paths connecting old points cross only such relative interiors. Thus the adjacency graph of new regions in the old component is connected and the increase is at most the number of those patch components. Lower-dimensional sets cannot separate the open domain. Induct on the relative interior of the inserted patch, with dimension zero immediate. This uses only transverse incidences.

Each charge therefore uses $i$, $B$ and at most $h$ more selected labels meeting at a real point. There are only boundedly many face and role choices per resulting subfamily. Charge selected $i$ to the first term. Count all $i$ and divide by $K/4$ for the list threshold, using the second term.

**Iteration.** In the stopping proof of [186 §§2–5](186_covering_almost_all_true_vertices_by_stopping_chambers.md#conditional), retain old sample $R$ and open region $U$. Set $E_R(Q)=\mathbb E[E(A(Q))\mid R,U]$, where $A(Q)$ adds each unused label independently with probability $Q$. Monotonicity bounds the error in the lower estimate (3) of that note for all $q\le Q$ by using $E_R(Q)$ in place of its original error parameter. The differential inequality (4) there is independent of this estimate. Its contraction (6) therefore reads
$$
            \mathbb E[Z'\mid R,U]\le \lambda Z+C_d E_R(Q)/Q^d ,
$$
with unchanged constants $\theta,B,\lambda$, $B\lambda>1$. Here $Z=\sum_b(\theta B/Q)^b V_b$ counts true vertices in $\overline U$ by the number $b$ of selected defining labels. The new weights are $(\theta/Q)^b$.

For $\rho=m/D_K\ge2^d$ take $Q_j=B^{j-1}K^{-1}\rho^{-1/d}$ through the last $J_*$ with $Q_{J_*}\le1/(2K)$. Smaller ratios are immediate by enlarging constants. The independent label uniforms at each step can be dominated by the deterministic probability caps, whose sum through round $j$ is $O(Q_j)$. Hence
$$
 \mathbb E[E_{R_{j-1}}(Q_j)]/Q_j^d
 \le C_d\sum_{i<d}I_i(Q_j^{i-d}+K^{-1}Q_j^{i-1-d})
 \le C'_d m B^{-(j-1)}.
$$
Indeed the first-round factor is at most $2K^{d-i}\rho$. Thus $\mathbb E Z_j=O_d(m\lambda^j)$. The refinement cost of round $j$ is still bounded in expectation by $C_d K^{-d}\mathbb E Z_{j-1}$ by (9) of 186. Final weights are bounded below, and $J_*>\log_B(\rho^{1/d}/2)$. Take $\eta_d=\min(1/2,-\log\lambda/(d\log B))$ and apply Markov's inequality to both totals. The open-count correction is unchanged. When $K=1$, all removed chamber closures avoid every original relative boundary. Full boundary chambers stay entirely in the residual region, so their incident vertices belong to its closure and satisfy the same bound. $\square$
