# 1155　一张原片的边界面与其余支撑的交，按余维分别计价

2026-12-24 UTC · [三维](1154_the_handbook_cutting_bound_for_triangles_in_three_dimensions.md#main) · [事后确定的旧格](1145_closed_contacts_delta_and_second_perturbation_relative_to_a_fixed_polyhedral_partition.md#main) · [手册原问](151_handbook47_cuttings_and_exact_subdivisions.md) · [English proof](#english)

<a id="main"></a>

## 1　哪些截面需要跟着划分走

固定 $d\ge3$，在大单形 $W$ 内给 $n$ 张有身份的闭 $(d-1)$ 维单形 $T_i$，支撑超平面为 $H_i$。先取所有输入顶点坐标代数独立。每个 $T_i$ 有 $d$ 个维数 $d-2$ 的边界面 $E$，均带着母标号 $i$。

对 $1\le j\le d-1$，取标号 $i$ 的一个 $E$ 和不含 $i$ 的 $j-1$ 个不同标号组成的无序集 $J$，定义
$$
            G(E,J)=E\cap\bigcap_{h\in J} H_h,\qquad k=d-1-j.      \tag{1}
$$
这里其他标号只用支撑，不要求真片到达。非空截面维数为 $k$，用 $(E,J)$ 区别身份。对开部不交的有限凸格族 $\mathcal D$ 和 $q>0$ 记
$$
      X_j(q,\mathcal D)=q^j\sum_{E,J}
                \#\{P\in\mathcal D:G(E,J)\cap P^\circ\ne\varnothing\}.
$$
最低一层计实际边界面，最高一层满足
$$
                   X_{d-1}(q,\mathcal D)\le d(nq)^{d-1}.          \tag{2}
$$
因为交点唯一。使用完整支撑可以在下一次横切时仍落在同一张表内。

<a id="cut"></a>

## 2　先只切出凸格

固定凸格族 $\mathcal D$。在每格 $P$ 内用若干原支撑超平面作完整排列。可以先按标号抽样再根据几何条件决定在哪些格启用。设所得开排列室的闭包组成 $\mathcal D_1$。

**引理 1。** 若对每格内任意 $a$ 个指定的不同标号，同时启用概率至多 $C(tq)^a$，则
$$
        \boxed{\displaystyle
       \mathbb E X_j(q,\mathcal D_1)
          \le X_j(q,\mathcal D)+C\sum_{a=1}^{d-1-j}
               {j+a-1\choose a}\,t^a X_{j+a}(q,\mathcal D).}    \tag{3}
$$
不要求各格之间独立。凡 $j=d-1$ 右端和为空。

**证明。** 固定 $G=G(E,J)$ 和开格 $P^\circ$。若启用一道包含 $G$ 的支撑，则没有开室到访。否则在凸集 $G\cap P^\circ$ 的相对内部中数超平面排列的开室。该集合非空时每个开室到访都能在相对内部取点。每次插入新超平面只增加至多该截面上先前排列的开室数。逐次降维，至多需要为空集付一次起步，再为每一组新增标号 $A$ 付一次，其中 $1\le |A|\le k$，$A\cap(J\cup\{i\})=\varnothing$，$G(E,J\cup A)$ 仍遇 $P^\circ$。从 $J\cup A$ 中指定这 $a$ 位有 $\binom{j+a-1}{a}$ 种。取期望并乘权即得。$\square$

<a id="test"></a>

## 3　下一轮从另一份输入读截面

划分若根据原输入构成，某一标号的支撑面可恰好包含许多截面。把某只旧格的所有闭接触次数改用开接触时，不能假定每格只损失常数个截面。其他 $j-1$ 道支撑甚至不必对应进入这只格的原片。以下把测试放在生成新划分**之前**。

**引理 2。** 固定有限凸格族 $\mathcal D$，当前输入 $T$ 对其相对一般。给定在每格启用的当前支撑名单，令 $\mathcal D_1$ 如上。用任意充分靠近 $T$ 的另一份一般输入 $T^+$ 作截面表，记相应量为 $X_j^+$。即使 $T^+$ 在看过所有选择后才取，也有
$$
\begin{split}
 X_j^+(q,\mathcal D_1)
 \le 2^j q^j\sum_{P,E,J}
 \ \sum_{\substack{A\subseteq S_P\setminus(J\cup\{i\})\\ |A|\le k}}
    {\bf1}\{G(E,J\cup A)\cap P^\circ\ne\varnothing\}.             \tag{4}
\end{split}
$$
$S_P$ 是当前启用名单，右边全部是当前输入。相对一般只需要各非空 $G(E,J)$ 若遇闭 $P$ 就遇 $P^\circ$。在联合启用概率同引理 1 的情形，(3) 的右边乘 $2^j$ 即控制 $\mathbb E X_j^+(q,\mathcal D_1)$。

**证明。** 先略去定义标号 $J\cup\{i\}$ 的当前支撑。在下一份截面上依然可以数其余当前支撑的排列。若 $G^+(E,J)$ 在 $P^\circ$ 内碰到一组其余当前支撑的公共交，令扰动趋于零，利用 $E$ 的紧性，当前的 $G(E,J\cup A)$ 必遇闭 $P$，从而遇开 $P$。精确地说，若原来没有闭接触，对充分小的一切扰动仍没有这种混合交。有限性给出同时的邻域。引理 1 的计数适用。最后把略去的至多 $j$ 道平面放回，它们也许会切穿另一份输入的截面，但在每只开室内至多给 $2^j$ 个开符号。$\square$

<a id="two"></a>

## 4　两轮之间可以有凸合并

先按引理 2 切开，在两次抽样之间将若干室合并成凸体。对固定的相邻两轮抽样结果，可取同一份 $T^+$，使其非空截面相对合并前后所有格均一般。每次进入开合并体，有相对开的小片避开合并前全部墙，所以到访不增加。点截面也可避开这些墙。

若要对第二轮使用 (4)，不能假定当前输入相对合并体一般。可在合并以后另取一份中间输入 $T^*$，用第一轮的 (4) 估计它在合并体上的到访。对第二轮由 $T^*$ 产生的支撑与之后更靠近 $T^*$ 的测试输入，再用一次 (4)。只须保持第二次抽样所需的实际名单与真实交量上界。还可以在同一份旧名单上直接计两批当前支撑，见后续的联合计数。

<a id="english"></a>

## English proof

A flag consists of one physical rim facet and $j-1$ further supporting hyperplanes. Its dimension is $d-1-j$ when nonempty. The last level consists of single points, giving (2). Restrict a local arrangement to a flag. Each additional chamber is charged to a subset of new planes having a common point on that flag inside the old cell. Joint sampling probabilities give (3).

Read the next flags on a sufficiently close test input. Omit the at most $j$ planes defining a given flag. An incidence with any subset of other current planes persists backwards as a closed incidence of the current input, hence an open one by genericity relative to the old partition. Restoring the omitted planes multiplies the count by at most $2^j$. This proves (4) without any bound on how many distant labels have supports meeting the same cell. Test flags in general position can only lose visits under convex merging.
