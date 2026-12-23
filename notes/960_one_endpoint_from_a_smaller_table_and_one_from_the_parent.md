# 960　小表只给一个端点，另一端在母表直接取

2026-12-23 · [两次末端抽样的三次和](457_sampling_overlapping_tables_by_a_cubic_moment.md#main) · [对偶分表](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#main) · [English proof](#english)

<a id="main"></a>

## 1　非对称的二点连线

设母表有至多 $Hn$ 个标号，$H\ge2$。不同行至多共用一个标号，每行至少有两项。子表的标号来自母表，允许相互重叠。设 $n=sk$，$s,k\ge1$。约定

* 子表至多 $Hs^2$ 张，每张至多 $Hk$ 个标号。
* 每个在用标号有至少 $n/H$ 条入射母行。每条这样的行至少在一张子表中保留，行内全部在用项都保留在一起。
* 有 $A\ge1$ 份清单。每份指定一个母标号 $u$ 和至少 $n/H$ 条经过 $u$ 的不同母行。每行指定两个不同于 $u$、也彼此不同的在用端点 $v_i,w_i$。要求 $v_i$ 可从包含它的任一子表读出。$w_i$ 可以直接取真实坐标。

第二条只需对所有可能的 $v_i$ 成立。子表使用哪条行读出 $v_i$ 不受限制。清单可在选子表前任意指定。

**引理 1。** 可以选至多
$$
        \lceil 2H^5\log(2A)\rceil\quad\text{张子表，及}\quad
        \lceil 2sH^5\log(2A)\rceil\quad\text{个母表标号}              \tag{1}
$$
使每份清单都有一行的 $v_i$ 在所选某张子表内，$w_i$ 在所选标号内。这里 $\log$ 用自然对数。无需估计子表支撑集的任意两两重叠。

**证明。** 一个在用标号 $v$ 在任一子表至多有 $Hk$ 条不同的在用行。给每行取另一标号，这些标号都不同。因此 $v$ 至少在 $s/H^2$ 张子表出现。

固定一份清单。由于这些行都通过 $u$，各行的 $v_i$ 不重复，各行的 $w_i$ 也不重复。记 $a_C$ 为子表 $C$ 含有的 $v_i$ 数。则
$$
       \sum_C a_C\ge ns/H^3=s^2 k/H^3,\qquad a_C\le Hk .
$$
其中 $a_C<k/(2H^4)$ 的表总计至多 $s^2k/(2H^3)$，所以至少 $s^2/(2H^4)$ 张表达到这个门槛。均匀有放回抽 (1) 中的表数，每份清单漏掉全部达标表的概率至多 $1/(2A)$。由并集界可固定一批表使每份清单都达标，给每份选一张达标表。

现在每份清单至少有 $k/(2H^4)$ 个**互异的** $w_i$ 可用。再从母表的全部标号中均匀有放回抽 (1) 中的标号数，单份未命中的概率至多
$$
      \exp\big(-\lceil2sH^5\log(2A)\rceil/(2sH^5)\big)\le1/(2A).
$$
再次取并，去掉重复抽取即得。$\square$

先有可读的点，再把它用于另一条行。选中子表不必含有所要连的母行。在只许子表给出本表某方向的直线、无法独立给出交点的模型里，这个论证不适用。

<a id="levels"></a>

## 2　连续降规模

固定整数 $t\ge1$。令 $s=m^{1/t}$，$n_j=s^{t-j}$，$0\le j<t$。给定深度 $t-1$ 的表树，第 $j$ 层的规模是 $n_j$。每次由本层到下一层均满足引理 1 的条件，$n=n_j,k=n_{j+1}$，用同一个 $H=m^{o(1)}$。每个母标号有两份清单，跨清单任选的两行允许求交，且所给端点允许连线。每张表的标号数至多 $Hn_j$。

**推论 2。** 顶表全体标号可由 $m^{1/t+o(1)}$ 个顶表真实点经至多 $t-1$ 轮连线后求交得到。每一轮只需要对子表递归求出两个点，另外两个点直接读取。一个点的完全展开式所用真实点次数至多 $3\cdot2^{t-1}-2$。若底层直接有误差，下结论时还要逐轮传递该误差。

**证明。** 底层全取，至多 $Hs$ 个种子。每上升一层，引理 1 只调用 $m^{o(1)}$ 张子表，加 $s m^{o(1)}$ 个真实点。固定层数下相乘仍只损失 $m^{o(1)}$。两份清单各提供一条线。深度增加一轮，单式的点次数满足 $l_0=1,l_{j+1}\le2l_j+2$。$\square$

三点需要分别说明。第一，种子总数可以远小于所有子表的种子数之和。第二，$t$ 增大时单式的叶数会增长，不能在要求固定次数的结论中让它随 $m$ 任意增长。第三，表树需在每层同时具有规定的最小度，不能逐个目标单独删掉坏行后仍使用原来的度数。

<a id="english"></a>

## English proof

In a parent table on at most $Hn$ labels, suppose there are at most $Hs^2$ child tables on at most $Hk$ labels each, $n=sk$. Every active row survives intact in a child and two rows share at most one label. Every possible first endpoint is in at least $n/H$ active rows. A child accounts for at most $Hk$ of these rows, since their other labels are all different. Hence each first endpoint belongs to at least $s/H^2$ children.

For a list of at least $n/H$ rows through a target, choose two other distinct endpoints on each row. First endpoints are distinct across rows, as are second endpoints. Summing the number of available first endpoints over children gives at least $s^2k/H^3$. At least $s^2/(2H^4)$ children contain $k/(2H^4)$ or more such endpoints. Sampling the first number in (1) suffices to find one such child for each list. Fix a successful child per list. The associated second endpoints form a set of size at least $k/(2H^4)$ in the parent. Sampling the second number in (1) from the parent hits all these sets. Neither step needs a bound on overlap.

Use two lists at each target with admissible joins and meets. If each chosen child supplies its points, this constructs every parent point. Starting with all labels at size $m^{1/t}$ and taking $t-1$ steps, each step costs $m^{o(1)}$ child tables and $m^{1/t+o(1)}$ extra seeds. For fixed $t$ the total stays $m^{1/t+o(1)}$. One expanded expression has at most $3\cdot 2^{t-1}-2$ leaves.
