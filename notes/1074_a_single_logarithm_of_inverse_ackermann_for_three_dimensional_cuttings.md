# 1074　三维切割的稀疏项只留一个逆 Ackermann 函数的对数

2026-12-23 UTC · [原问](151_handbook47_cuttings_and_exact_subdivisions.md) · [活跃腔室](198_preparing_the_grid_before_inserting_the_last_triangles.md#active) · [先前的三次方](210_three_logarithmic_factors_in_the_sparse_cutting.md) · [切片路径](884_reaching_a_crossing_by_a_slice_path_with_few_blocking_labels.md#main) · [全部原边墙](1059_zero_detour_for_every_surviving_red_contact.md#main) · [逐档计费](1073_pricing_whole_batches_by_expected_registration_counts.md#main) · [English proof](#english)

<a id="main"></a>

## 1　对每个指定的 $r$ 作切割

给三维空间中 $n$ 张有标号的闭三角形，$m$ 为有公共点的无序三元组数。给定实数 $1\le r\le n$，记
$$
 p=r/n,\quad a=mp^3/r^2,\quad N=r^2(1+a),\quad
 A=1+\alpha(\lceil r\rceil+2),\qquad L_*=1+\log(2+A).
$$
$\alpha$ 为 879 中的逆 Ackermann 函数。设 $0<\eta<1$ 为 198 引理 1 的绝对常数。

**定理 1。** 存在覆盖全空间、开内部两两不交、各开内部至多遇到 $n/r$ 张输入的普通四面体切割，规模为
$$
 \boxed{\displaystyle
     O\left(mp^3+
       r^2(1+a)^{1-\eta}[1+\log(1+a)]^2
       \left[1+\log\left(1+\frac{A}{(1+a)^{1-\eta}}\right)\right]\right).}   \tag{1}
$$
特别地，对每个固定的 $0<\eta'<\eta$，这是
$$
             O_{\eta'}\left(mp^3+r^2(1+a)^{1-\eta'} L_*\right).
$$
当 $mr\le n^3$ 时为 $O(r^2 L_*)$。与 210 的 $O(r^2 L_*^3)$ 相比，这里减少了两个对数因子。若 $(1+a)^\eta\ge [1+\log(1+a)]^2 L_*$，则达到 $O(N)$。这些是指定尺度结果，未去掉一般稀疏输入的最后一个 $L_*$，没有解决手册原问。

<a id="table"></a>

## 2　两种规模不可混用

先取 611 的一般位置。在 1066 的表上记 $P$ 为以下数量之和加一。只计与竖墙相邻的活跃部分的列、特殊角和端见证记录（含删去的单格），另计全部原红、蓝接触和极大行。取上下端。$X$ 为内部普通横穿总数，因此 $X=\sum_b w_b$。有
$$
   \mathbb E P=O(P_0),\qquad \mathbb E X=O(X_0),\qquad
   P_0=r^2(1+a)^{1-\eta},\quad X_0=r^2 A.                         \tag{2}
$$

**第一界。** 用 198 的活跃定义，以 $A_{\rm in}$ 表示初始样本，避免与本篇 $A$ 混淆。只按 $A_{\rm in}$ 真面分开腔室。若无界或闭包碰到 $L$ 中任一实际原边，即为活跃。给定 $L$，各标签在 $A_{\rm in}$ 中的条件概率为 $p/[1-(1-p)^3]\ge1/3$，相互独立。由 198 引理 1，活跃闭包中 $L$ 的实际三重交数期望为 $O(P_0)$。

每张墙来自与其实际原边有开接触的初始凸通道。沿墙内一般点向该原边的开段连线可避开其他初始面。若墙主也是初始面，它在本平面只给出原边本身，从该边的一侧走到它即可。因此紧邻该墙的开格都在活跃腔室内。其后真面只增加，格的开部不跨初始面。无墙格没有正侧和常规排。外框只遇无界腔室。

现把 1053、1055、1057 的**计数**限到活跃腔室。墙片、登记及初始切口不需缩减，除实际三重交外的这些项本来期望就是 $O(r^2)$，见 1047、1049、1050 第 2 节及 1053 第 1 节。投影角估计中没有竖墙的角用活跃闭包的真三重交或框。1053 的弦压缩逐格进行，1055 的内部顶点和特殊片估计也逐格进行。1057 的第三类含加宽项仍只用 $O(|L|^2)$。由此列、角和见证记录有第一界。原接触按端点计，极大行以边界单位计。每条长列只给两个蓝边界单位，新增外露红单位至多为被删单格的两倍。红、蓝链都直通且不能闭合，故亦有第一界。**这里只缩减记录数。** 1072–1073 的价格指数矩仍用 $O(N)$，无需在小表里重新识别活跃性。

**第二界。** 给定 $L,R$，初始身份在 $R$ 内独立且概率至少 $2/5$。由 1059 引理 1，每个普通横穿均为 884 的零绕行候选。按观察边和定义对计只有常数重数，因空间点固定，邻近高度局部扇区有界。对 $u=|L|$，在 879 的树中取 $2^k>1+u^2$，近点若存在须在某个叶室有两活跃标签，与 $\sum_C s_C^2<1$ 矛盾。故 884 式 (1) 给条件期望 $O(u^2[1+\alpha(u+2)])$。这是对全部几何候选的上界，不条件于最后的墙或次序。对 $u\le(\lceil r\rceil+2)^2$ 用逆 Ackermann 函数的固定幂比较，对更大者用二项尾与粗界 $O(1+u^3)$，得到第二界。

<a id="wide"></a>

## 3　宽操作的次数

1073 的 $s_i,t_i$ 满足
$$
  s_0+t_0\le CP_0,\qquad
  s_i+t_i\le C\min(P_0,2^{-i}X_0)\quad(i\ge1).                    \tag{3}
$$
对 $t_i$ 由 (2) 直接得到。对 $s_i$，固定大表，1072 第 2 节表明每档中每个端记录只出现在期望常数次必要位置组合中。根、孩子和新增整批检验的次数也都用同样的位置组合。因此每档都是 $O(P_0)$。

再取 $W=2^i\ge2$。给每只高度至少二、旧宽至少 $W$ 的红拆选择一条紧邻首行的**内部已配对**蓝接触，记它与新缝 $e$ 的横穿。这是原曲面的横穿。旧宽内其他内部红位置都晚于 $e$。从此横穿至少向一边有 $\max(0,\lceil(W-2)/2\rceil)$ 个连续晚到者。对每个固定原横穿，沿原蓝接触的任一侧预读这许多位置，若位置不足就不能取该侧。因相异且次序均匀，必要事件概率合计为 $O(1/W)$。每个实际横穿在插入其红缝时至多给一只旧块。

对分界 $z$，若 $D+\delta_z\ge W$，从原端到 $e$ 再到 $f$ 的两个开区间合计有 $D+\delta_z-2$ 个晚到者。用 $z$ 与 $e$ 的横穿作同一检查。一个横穿至多撤一道分界，两个非根孩子与整批检验均随分界登记。宽 $D\ge W$ 的根另取它的一道分界即可。所有宽度至少 $W$ 的这些登记合计期望 $O(\mathbb E X/W)$，甚至不必逐档相加。这证明 (3)。

<a id="sum"></a>

## 4　合计与退化

$\Phi_N$ 单调，放大自变量常数倍只放大常数倍。对 $0<t\le P_0$，在 $t=2^{-j}P_0$ 处有
$$
         \Phi_N(t)\le C\,2^{-j}P_0
              [3+\log(1+N/P_0)+j]^2 .
$$
因此 (3) 中的平段至多 $O(1+\log(1+X_0/P_0))$ 档，其余几何下降的部分共付常数档。代入 1073 得
$$
          O\big(N+\Phi_N(P_0)[1+\log(1+X_0/P_0)]\big).
$$
以 $N/P_0=(1+a)^\eta$ 化简即为 (1)。有限输入可按 151 取一般位置逼近，保持所有原本无公共点的三元组仍无公共点。在 (2)–(3) 中一开始即用原始 $m$ 作上界。取子列极限仅保留满维体，开内部要求保持，外框外用常数个标准无界单形。$\square$

<a id="english"></a>

## English proof

Let $P$ count the records, columns and contacts used in the sweep and let $X$ count ordinary internal crossings. The former has expectation $O(P_0)$ for $P_0=r^2(1+a)^{1-\eta}$. Indeed all walls lie in initial channels meeting their generating edges. Thus every incident cell lies in an active initial chamber. Conditional on the final labels their initial probability is at least one third. Apply Note 198 to the triples in active closures and keep the quadratic wall and station estimates. The remaining projection, compression and face counts are local to cells. Only the number of names is reduced. The exponential estimates still use $N$.

For $X$ condition on the labels and true faces. By Note 1059 all ordinary crossings are zero-detour candidates. Take the tree in Note 879 deep enough that no leaf has two active labels. Note 884 then bounds the expected count by a quadratic times inverse Ackermann. Binomial tails give $\mathbb E X=O(r^2 A)$.

Each scale uses bounded expected registrations per end record by Note 1072. For a split of width at least $W$ in a block of height at least two, choose an internal paired crease. From its crossing with the new wall at least half of $W-2$ contiguous neighbours on one side have later priority. The same holds for a divider whose extended width is at least $W$. Every fixed crossing has probability $O(1/W)$ of this event. It pays for boundedly many positions including the root and the two children. This proves (3).

In Note 1073 at most logarithmically many scales in $1+X_0/P_0$ cost $\Phi_N(P_0)$ each. The decreasing tail costs only $O(\Phi_N(P_0))$ altogether. This gives (1) and the sparse bound $O(r^2[1+\log(2+A)])$. The argument leaves an unbounded factor for general sparse input and does not settle the handbook question.
