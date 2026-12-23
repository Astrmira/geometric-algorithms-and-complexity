# 1070　带格另一岸的入边交对，只沿一串零厚边找回

2026-12-23 UTC · [来源岸](1069_pair_scans_from_any_nonband_end_and_the_source_end_of_a_band.md#main) · [尖端](1056_charging_the_compressed_bands_by_their_two_outer_sides.md#outer) · [原侧面任务](941_tracing_a_preserved_band_through_a_smaller_table.md#price) · [固定检验线](939_decoding_partial_segments_and_lines_selected_along_an_axis.md) · [English proof](#english)

<a id="main"></a>

## 1　一个任务按一岸算一次

对 1066 的每只带格 $Q$ 和每张正侧 $F$ 记一项 $\sigma$。令
$$
      I_\sigma=\{i:\partial_{\rm rel}T_i\cap Q^\circ\ne\varnothing\}.
$$
这些都是未标标签。令 $D_{\sigma i}$ 为 $T_i$ 在侧面支撑平面上的截线的仿射延长，在 $F$ 相对内部被其余实际非真截段相对内部横穿的总权。无有效截线时记零。只计一般位置横穿，允许限于墙主之外的标签。令
$$
                           R_\sigma=\sum_{i\in I_\sigma}pD_{\sigma i}.
$$

**定理 1。** 对绝对常数 $c>0$，
$$
              \boxed{\displaystyle
                 \mathbb E\sum_\sigma e^{c\sqrt{R_\sigma}}=O(N).}     \tag{1}
$$
这是给同一张墙的全部选线共用的价格。实际应用中同一份价格不能直接按端点数乘开。

<a id="chain"></a>

## 2　联合抽薄产生的中途小格

采用 1069 的联合抽薄。保住带格的两张外侧、两道零边的真定义对、四个尖端处的支撑以及两侧不被合并的证据。按 1056、1057，还可固定沿 $F$ 从一头走的第一对上下支撑。每项成功概率有统一正下界。这不保证内部没有出现新留墙。

在两外侧之间，考虑仍然存在的原始竖切。每条都沿一条旧的内弦从同一条零边到另一条零边。给定相邻两条仍存竖切，含两端的外侧，在旧带内它们之间的若干旧开条归到同一小原始格中。事实上消失的边界在旧开部内不再有任何墙或真面，保留下来的竖切含有原来的开截面。这个小原始格的投影恰为两弦之间的旧投影。两竖切提供一对支撑，零边的两对真面仍是支撑，已经给出另两道限制。旧格只扩大。此论证只涉及旧开高度区间，不是说删真以后所有高度都不变。

小表再做合并。两侧的证据使合并不能越出头尾。故所得小格 $P$ 构成一条有序链 $\mathcal D_\sigma$，每只投影仍为正零交替四边形，两条零边都是旧零边的非退化子段。即使小格出现真三重交内点而作为非条格保留，这个投影结论仍然成立。两界在开投影内包含旧带的整段开高度。

每只这样的小格至多供一只成功大带。沿它的一条开零边取避开所有端点及三面事件的普通点。该段的两张真支撑和投影内侧都已确定。在这一侧紧贴收缩位置的正厚真间隙唯一。使用该小格的每只旧带在同一段都收缩于相同支撑，且占满这只小格的开投影，故两只这样的旧带会有公共开部。于是
$$
              \sum_{\sigma\ {\rm 成功}}|\mathcal D_\sigma|
                      \le 2\#\{\text{小格}\}.                        \tag{2}
$$
每个 $i\in I_\sigma$ 必有原边开段进入链上一只小格开部，因为原边不在任何保留墙内，也不在小真片上。为每次成功的 $(\sigma,i)$ 任指一只即可。

给定一只小格和 $s\ge|\mathcal D_\sigma|$，沿其零边的实际真交间隔，在指定收缩扇区按正长区间次序读两头各 $s$ 步。每一步列出两端相接的正侧支撑。每个收缩点只有有界多局部扇区。成功大带的目标侧实际在此表内，沿边向内的起步支撑也在。候选数为 $O(1+s)$。没有无零边的小格需要横向搜索。

<a id="decode"></a>

## 3　只预读一个检验线

设 $u_P$ 为有实际原边进入 $P^\circ$ 的标签数。这里只计小表投影正零交替四边的格，记作 $\mathcal P_4$，有
$$
               \mathbb E\sum_{P\in\mathcal P_4}(1+p u_P)=O(N).
$$
带格用 1056 的入边估计。非条格只有四个投影角，用 1054 的前三个读数，或 1061 式 (1)。这里小表的末批率为 $5p/8$，入末批后真概率 $2/5$。所需版本仍成立。1049 的计数上界按保留子集只减小，1053 以完整末批作共同上界。再减真、删纯时的保留率仍为绝对正常数，表外补回真或补回纯的概率均至少为 $p$ 的固定正倍数，1054 的权与真概率比较只改绝对常数。$R_0$ 不动。

对每只 $P$ 枚举上述起步，再取每个原边入内的小表未标标签 $i$。给定小表，固定 $i$ 在大表仍未标，其余尚未决定的状态独立。用 $i$ 的延长线作检验线，沿目标侧向内微移，读整个间隙。起点取靠近所列尖端的一般位置，终点取靠近另一头的一般位置。有限几何关联允许事先统一选足够小的微移，保留第一对上下支撑和所有严格的交点。间隙在内部正厚，上凹下凸，起步后可以任意截短。由 939 定理 1 的固定检验线估计和 (2) 的有界重数，有
$$
    \mathbb E\sum_{\substack{\sigma\ {\rm 成功}\\
                         |\mathcal D_\sigma|\le s}}
             \sum_{i\in I_\sigma}p\, e^{c_0D_{\sigma i}}
                    \le C(1+s)N .                              \tag{3}
$$
确实 $D_{\sigma i}$ 只在成功时用实际前缀，条件估计则对所有合格前缀取最大。若检验线过侧角，按微移后有实际相对内点横穿的项计，其他项不加。没有先条件于大表的成功。

按 1060，$U_\sigma=p|I_\sigma|$ 有逐任务的可求和指数矩。令 $B_\sigma$ 为 (3) 内层之和。以 $s=\lceil e^{z/2}\rceil$ 截断，(2) 支付更长的链，(3) 支付 $\log(1+B_\sigma)>z$。二者的成功任务期望数为 $O(Ne^{-z/2})$，大表每任务恢复概率有正下界。最后
$$
       c_0 R_\sigma\le
         U_\sigma\log(1+B_\sigma)+1/e
$$
由 Jensen，空和直接取零。合并两种尾界得 (1)。$\square$

<a id="english"></a>

## English proof

For a compressed band and one of its sides, retain the two outer supports, exterior certificates, zero-side defining pairs and the starting supports at a tip under joint thinning. Success has uniformly positive probability. Every remaining raw chord through the band connects the same two zero sides. Consecutive survivors bound precisely the old projected strip since the four supports persist. After compression the intervening small cells still have two genuine zero sides. Each is used by at most one successful old band, by uniqueness of the open true gap near any ordinary point of a retained zero side.

From a small cell read at most $s$ intervals in either direction along the zero side. This gives $O(1+s)$ starting candidates when the chain length is at most $s$. Enumerate the unmarked labels having a rim in the open small cell. Their total scaled count over the relevant four-sided projections has expectation $O(N)$ by the existing band and nonband estimates. Fix the status of the test label and use Note 939 on a slight inward shift of each candidate. This yields (3) without conditioning on success. The total chain length bound, exponential truncation and Jensen give (1).
