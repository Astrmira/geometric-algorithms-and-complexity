"""二维无向最少边严格可导航图（Min-Undirected-Nav-2D）NP-完全性归约全套零漏气小装置库。

所有小装置均构造在纯整数格 100Z x 100Z 真空密封法拉第笼（Faraday Cage）之上，
坐标均为精确整数，100% 零浮点误差：
- LEGO 0: 真空密封方形法拉第笼（100Z x 100Z，所有长 100 格边均必选，残余约束为 0）；
- LEGO 1: 标准直锯齿导线（删 1 行格点，锯齿偏移 65，零背景墙漏气）；
- LEGO 1.5A: 零漏气极性翻转器（(425,265), (475,135)，同时翻转锯齿极性与奇偶性）；
- LEGO 1.5B: 零漏气同极性奇偶移位器（删 (400,100)，加对称双点 (350,60), (450,60)，封闭 Z_2 x Z_2 群）；
- LEGO 2: 0° -> 45° -> 90° 光滑对称转弯（3-对角 d=35，mid_h=None，精确偶数 4 态 [9,9,9,8]）；
- LEGO 4: 极简 y-对称双点 3 臂顶点枢纽（标准 T 型路口 + 删 (100,±100) + 仅 2 个核心点 (90, ±90)）；
- LEGO 5: 1 点奇偶死端封帽（中立封帽与精确锁-OFF 封帽，用于端到端零 drop 完整密封验证）。
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, Iterable, List, Sequence, Set, Tuple

from src.exact_nav import IntPoint


@dataclass(frozen=True)
class GadgetSpec:
    """带外端口与远端封帽标注的小装置规格。"""

    name: str
    points: Tuple[IntPoint, ...]
    ports: Tuple[IntPoint, ...]
    drop_caps: Tuple[IntPoint, ...]
    allowed_residual: frozenset[IntPoint]


def _make_grid_points(
    xmin: int,
    xmax: int,
    ymin: int,
    ymax: int,
    deleted: Set[IntPoint],
    extra: Sequence[IntPoint],
) -> Tuple[IntPoint, ...]:
    pts: List[IntPoint] = []
    for x in range(xmin, xmax + 1, 100):
        for y in range(ymin, ymax + 1, 100):
            if (x, y) not in deleted:
                pts.append((x, y))
    seen: Set[IntPoint] = set(pts)
    for p in extra:
        if p not in seen:
            pts.append(p)
            seen.add(p)
    return tuple(pts)


def build_faraday_cage(nx: int = 5, ny: int = 5) -> Tuple[IntPoint, ...]:
    """LEGO 0：完整 100Z x 100Z 法拉第笼实心网格（残余约束恒为 0）。"""
    return tuple((100 * i, 100 * j) for i in range(nx) for j in range(ny))


def build_straight_wire(length: int = 7) -> GadgetSpec:
    """LEGO 1：标准水平直锯齿导线（删 y=200, x=100..100*length，锯齿位于北侧 y=265）。"""
    deleted = {(100 * k, 200) for k in range(1, length + 1)}
    extra = [(100 * k + 50, 265) for k in range(1, length)]
    pts = _make_grid_points(-100, (length + 2) * 100, 0, 400, deleted, extra)
    caps = ((0, 200), ((length + 1) * 100, 200))
    ports = ((100, 100), (length * 100, 100))
    # 只允许通道内壁 y in {100, 300}、两封帽和锯齿有约束（且北死墙 y=300 实测也将是 0 约束）
    allowed = set(extra) | set(caps) | {(100 * k, 100) for k in range(1, length + 1)}
    return GadgetSpec(
        name=f"LEGO1_StraightWire(L={length})",
        points=pts,
        ports=ports,
        drop_caps=caps,
        allowed_residual=frozenset(allowed),
    )


def build_polarity_flipper() -> GadgetSpec:
    """LEGO 1.5A：零漏气极性翻转器（同时翻转锯齿极性与奇偶性）。"""
    deleted = {(100 * k, 200) for k in range(1, 8)}
    extra = [
        (150, 265), (250, 265), (350, 265),
        (425, 265), (475, 135),
        (550, 135), (650, 135),
    ]
    pts = _make_grid_points(-100, 900, 0, 400, deleted, extra)
    caps = ((0, 200), (800, 200))
    ports = ((100, 100), (700, 300))
    allowed = (
        set(extra)
        | set(caps)
        | {(100 * k, 100) for k in range(1, 5)}
        | {(100 * k, 300) for k in range(4, 8)}
    )
    return GadgetSpec(
        name="LEGO1.5A_PolarityFlipper",
        points=pts,
        ports=ports,
        drop_caps=caps,
        allowed_residual=frozenset(allowed),
    )


def build_same_polarity_parity_shifter() -> GadgetSpec:
    """LEGO 1.5B：零漏气同极性奇偶移位器（删南墙 (400,100) + 对称双点 (350,60), (450,60)）。"""
    deleted = {(100 * k, 200) for k in range(1, 8)} | {(400, 100)}
    extra = [
        (150, 265), (250, 265), (350, 265), (450, 265), (550, 265), (650, 265),
        (350, 60), (450, 60),
    ]
    pts = _make_grid_points(-100, 900, -100, 500, deleted, extra)
    caps = ((0, 200), (800, 200))
    ports = ((100, 100), (700, 100))
    allowed = (
        set(extra)
        | set(caps)
        | {(100 * k, 100) for k in range(1, 8) if k != 4}
        | {(300, 0), (400, 0), (500, 0)}
    )
    return GadgetSpec(
        name="LEGO1.5B_SamePolarityParityShifter",
        points=pts,
        ports=ports,
        drop_caps=caps,
        allowed_residual=frozenset(allowed),
    )


# LEGO 2B 光滑对称 0°->45°->90° 弯道标准模板
BEND_DELETED_STD: Tuple[IntPoint, ...] = (
    (100, 200), (200, 200), (300, 200), (400, 200), (500, 200),
    (400, 300), (500, 300), (500, 400),
    (600, 300), (600, 400), (600, 500), (600, 600), (600, 700),
)
BEND_EXTRA_STD: Tuple[IntPoint, ...] = (
    (150, 265), (250, 265),
    (385, 315), (485, 415),
    (535, 550), (535, 650),
)


def build_smooth_90_bend() -> GadgetSpec:
    """LEGO 2：光滑对称 0°->45°->90° 转弯（3-对角 d=35, mid_h=None, W--W 精确 [9,9,9,8]）。"""
    deleted = set(BEND_DELETED_STD)
    extra = list(BEND_EXTRA_STD)
    pts = _make_grid_points(-100, 900, 0, 900, deleted, extra)
    caps = ((0, 200), (600, 800))
    ports = ((100, 100), (700, 700))
    allowed = set(extra) | set(caps)
    for dx, dy in deleted:
        for ox in (-100, 0, 100):
            for oy in (-100, 0, 100):
                allowed.add((dx + ox, dy + oy))
    return GadgetSpec(
        name="LEGO2_Smooth90Bend",
        points=pts,
        ports=ports,
        drop_caps=caps,
        allowed_residual=frozenset(allowed),
    )


def build_vertex_hub_2pt(arm_length: int = 5) -> Tuple[GadgetSpec, Tuple[IntPoint, ...], Tuple[IntPoint, ...]]:
    """LEGO 4：极简 y-对称双点 3 臂顶点枢纽（核心仅 2 点 (90, ±90)）。

    返回 (spec_wss, wall_ports, saw_ports)：
    - spec_wss 的默认端口为 [W_北, S_南, S_东]（直接给出 Type A: F=[C,C,C,C,C,C,C,C-1]）；
    - 若改测 [S_北, W_南, W_东] 则给出精确对偶 Type B: H=[C, C+1, ..., C+1]。
    """
    L = arm_length
    deleted = set(
        [(0, 0), (100, 100), (100, -100)]
        + [(0, 100 * k) for k in range(1, L + 1)]
        + [(0, -100 * k) for k in range(1, L + 1)]
        + [(100 * k, 0) for k in range(1, L + 1)]
    )
    extra: List[IntPoint] = [(90, 90), (90, -90)]
    for k in range(1, L):
        extra.append((-65, 100 * k + 50))
        extra.append((-65, -(100 * k + 50)))
        extra.append((100 * k + 50, 65))
    pts = _make_grid_points(-300, (L + 3) * 100, -(L + 3) * 100, (L + 3) * 100, deleted, extra)

    wall_ports = ((100, L * 100), (100, -L * 100), (L * 100, -100))
    saw_ports = ((-65, (L - 1) * 100 + 50), (-65, -((L - 1) * 100 + 50)), ((L - 1) * 100 + 50, 65))
    caps = ((0, (L + 1) * 100), (0, -(L + 1) * 100), ((L + 1) * 100, 0))

    # 严格允许区域：仅允许中心腔体紧邻边界、各臂活墙侧、两核心点、锯齿及远端封帽；各臂死墙侧绝不许漏气！
    allowed = set(extra) | set(caps)
    for dx, dy in deleted:
        for ox in (-100, 0, 100):
            for oy in (-100, 0, 100):
                allowed.add((dx + ox, dy + oy))
    # 明确剔除延伸臂的死墙侧（k >= 2 处北/南臂西墙、东臂北墙严禁漏气）
    for k in range(2, L + 1):
        allowed.discard((-100, 100 * k))
        allowed.discard((-100, -100 * k))
        allowed.discard((100 * k, 100))

    spec_wss = GadgetSpec(
        name=f"LEGO4_Symmetric2PtVertexHub(L={L})",
        points=pts,
        ports=(wall_ports[0], saw_ports[1], saw_ports[2]),
        drop_caps=caps + (wall_ports[1], wall_ports[2]),
        allowed_residual=frozenset(allowed),
    )
    return spec_wss, wall_ports, saw_ports


def build_shielded_vertex_hub(ext_length: int = 2) -> GadgetSpec:
    """LEGO 4S：带内置东臂 90° 弯道视线封堵器的常半径顶点枢纽。

    通过在东臂 x=200..700 处直接串联一个 LEGO 2 光滑 90° 转弯，使实心墙点 (700, 0) 精确封堵
    (-100, 0) 的正东视线（距 (-100, 0) 恒为 800），从而令全装置每个非封帽点的所有极小残余约束
    候选边欧氏长度严格受限于绝对常数 <= 1303.8 < 1600（与臂长 ext_length -> ∞ 及图规模 |V| 完全无关！）。
    """
    L_ext = ext_length
    deleted: Set[IntPoint] = {(0, 0), (100, 100), (100, -100), (100, 0)}
    extra: List[IntPoint] = [(90, 90), (90, -90), (150, 65)]
    for u, v in BEND_DELETED_STD:
        deleted.add((u + 100, v - 200))
    for u, v in BEND_EXTRA_STD:
        extra.append((u + 100, v - 200))
    for k in range(1, 5 + L_ext):
        deleted.add((0, 100 * k))
        if k < 4 + L_ext:
            extra.append((-65, 100 * k + 50))
    for k in range(1, 5 + L_ext):
        deleted.add((0, -100 * k))
        if k < 4 + L_ext:
            extra.append((-65, -(100 * k + 50)))
    for k in range(1, L_ext + 1):
        deleted.add((700, 500 + 100 * k))
        extra.append((635, 450 + 100 * k))

    ymax = (7 + L_ext) * 100
    ymin = -(7 + L_ext) * 100
    pts = _make_grid_points(-300, 1000, ymin, ymax, deleted, extra)

    # 三条真实外端口: 北臂墙端 (100, (4+L_ext)*100), 南臂锯齿端 (-65, -((3+L_ext)*100+50)), 东转北臂锯齿端 (635, (4+L_ext)*100+50)
    p_north_w = (100, (4 + L_ext) * 100)
    p_south_w = (100, -(4 + L_ext) * 100)
    p_south_s = (-65, -((3 + L_ext) * 100 + 50))
    p_east_w = (800, (5 + L_ext) * 100)
    p_east_s = (635, (4 + L_ext) * 100 + 50)
    caps = ((0, (5 + L_ext) * 100), (0, -(5 + L_ext) * 100), (700, (6 + L_ext) * 100))

    allowed = set(extra) | set(caps)
    for dx, dy in deleted:
        for ox in (-100, 0, 100):
            for oy in (-100, 0, 100):
                allowed.add((dx + ox, dy + oy))
    return GadgetSpec(
        name=f"LEGO4S_ShieldedVertexHub(ext={L_ext})",
        points=pts,
        ports=(p_north_w, p_south_s, p_east_s),
        drop_caps=caps + (p_south_w, p_east_w),
        allowed_residual=frozenset(allowed),
    )


def build_sealed_single_hub(
    arm_length: int = 5,
    arm_neutral_flags: Tuple[int, int, int] = (1, 1, 1),
) -> Tuple[IntPoint, ...]:
    """构建零 drop 完整密封单 Hub（用于验证物理封帽 8 态表）。

    arm_neutral_flags = (b0, b1, b2) 中：
      - b_i = 1 表示该臂装中立死端（允许该臂进入 ON 状态 d_i = 1）；
      - b_i = 0 表示该臂装精确锁-OFF 死端（迫使 d_i = 0，且与中立死端具有完全相同的 d=0 基准代价！）。
    具体使用已标定零基准偏移封帽：
      - 北臂（W 端口，接锯齿侧）：无封点即中立 C=(L,L)，加 (10, L*100+60) 即锁-0 C=(L,L+1)；
      - 南臂（S 端口，接墙侧）：无封点即锁-0 C=(L,L+1)，加 (40, -(L*100+10)) 即中立 C=(L,L)；
      - 东臂（S 端口，接墙侧）：无封点即锁-0 C=(L,L+1)，加 (L*100+10, -40) 即中立 C=(L,L)。
    """
    L = arm_length
    b0, b1, b2 = arm_neutral_flags
    deleted = set(
        [(0, 0), (100, 100), (100, -100)]
        + [(0, 100 * k) for k in range(1, L + 1)]
        + [(0, -100 * k) for k in range(1, L + 1)]
        + [(100 * k, 0) for k in range(1, L + 1)]
    )
    extra: List[IntPoint] = [(90, 90), (90, -90)]
    for k in range(1, L):
        extra.append((-65, 100 * k + 50))
        extra.append((-65, -(100 * k + 50)))
        extra.append((100 * k + 50, 65))
    if b0 == 0:
        extra.append((10, L * 100 + 60))
    if b1 == 1:
        extra.append((40, -(L * 100 + 10)))
    if b2 == 1:
        extra.append((L * 100 + 10, -40))
    return _make_grid_points(-300, (L + 3) * 100, -(L + 3) * 100, (L + 3) * 100, deleted, extra)


def build_two_hub_instance(
    connected: bool,
    locks: Tuple[int, int] = (0, 0),
    distance: int = 1200,
    arm_ns: int = 4,
) -> Tuple[IntPoint, ...]:
    """端到端完整密封 Z^2 实例：K_2 (connected=True, alpha=1) vs K_2_bar (connected=False, alpha=2)。"""
    D = distance
    L_ns = arm_ns
    deleted: Set[IntPoint] = set()
    extra: List[IntPoint] = []

    # 左 Hub u at (0, 0)
    deleted |= {(0, 0), (100, 100), (100, -100)}
    deleted |= {(0, 100 * k) for k in range(1, L_ns + 1)}
    deleted |= {(0, -100 * k) for k in range(1, L_ns + 1)}
    extra += [(90, 90), (90, -90)]
    for k in range(1, L_ns):
        extra += [(-65, 100 * k + 50), (-65, -(100 * k + 50))]
    extra.append((40, -(L_ns * 100 + 10)))  # u 南臂中立封帽
    if locks[0]:
        extra.append((10, L_ns * 100 + 60))  # u 北臂锁-OFF 封帽（零 d=0 基准偏移）

    # 右 Hub v at (D, 0)，关于 x = D/2 镜像
    deleted |= {(D, 0), (D - 100, 100), (D - 100, -100)}
    deleted |= {(D, 100 * k) for k in range(1, L_ns + 1)}
    deleted |= {(D, -100 * k) for k in range(1, L_ns + 1)}
    extra += [(D - 90, 90), (D - 90, -90)]
    for k in range(1, L_ns):
        extra += [(D + 65, 100 * k + 50), (D + 65, -(100 * k + 50))]
    extra.append((D - 40, -(L_ns * 100 + 10)))  # v 南臂镜像中立封帽
    if locks[1]:
        extra.append((D - 10, L_ns * 100 + 60))  # v 北臂镜像锁-OFF 封帽

    if not connected:
        for x in (100, 200, 300, 400):
            deleted.add((x, 0))
            deleted.add((D - x, 0))
        for k in (1, 2, 3):
            extra.append((100 * k + 50, 65))
            extra.append((D - (100 * k + 50), 65))
        extra.append((410, -40))
        extra.append((D - 410, -40))
    else:
        for x in range(100, D, 100):
            deleted.add((x, 0))
        for x in range(150, D - 100, 100):
            extra.append((x, 65))

    return _make_grid_points(-300, D + 300, -(L_ns + 3) * 100, (L_ns + 3) * 100, deleted, extra)


def build_three_hub_instance(
    mode: str,
    locks: Tuple[int, int, int] = (0, 0, 0),
) -> Tuple[IntPoint, ...]:
    """端到端完整密封 Z^2 三顶点平面图实例（动用全部 LEGO 0–5）：
      - mode == 'K3_bar': 3 孤立顶点（alpha = 3）
      - mode == 'P3':     路径 v1 -- v3 -- v2（alpha = 2，YES 实例）
      - mode == 'K3':     三角形 v1 -- v2 -- v3 -- v1（alpha = 1，NO 实例）
    """
    if mode not in ("K3_bar", "P3", "K3"):
        raise ValueError(f"未知图模式: {mode}")
    D, H, L_s = 2200, 1400, 3
    cx = D // 2
    deleted: Set[IntPoint] = set()
    extra: List[IntPoint] = []

    # Hub v1 at (0, 0)
    deleted |= {(0, 0), (100, 100), (100, -100)} | {(0, -100 * k) for k in range(1, L_s + 1)}
    extra += [(90, 90), (90, -90)] + [(-65, -(100 * k + 50)) for k in range(1, L_s)]
    if not locks[0]:
        extra.append((40, -(L_s * 100 + 10)))

    # Hub v2 at (D, 0)，关于 x = cx 镜像
    deleted |= {(D, 0), (D - 100, 100), (D - 100, -100)} | {(D, -100 * k) for k in range(1, L_s + 1)}
    extra += [(D - 90, 90), (D - 90, -90)] + [(D + 65, -(100 * k + 50)) for k in range(1, L_s)]
    if not locks[1]:
        extra.append((D - 40, -(L_s * 100 + 10)))

    # Hub v3 at (cx, H)，标准 Hub 逆时针旋转 90°
    deleted |= {(cx, H), (cx - 100, H + 100), (cx + 100, H + 100)} | {(cx, H + 100 * k) for k in range(1, L_s + 1)}
    extra += [(cx - 90, H + 90), (cx + 90, H + 90)] + [(cx - 65, H + 100 * k + 50) for k in range(1, L_s)]
    if not locks[2]:
        extra.append((cx + 40, H + L_s * 100 + 10))

    # 底边 e12 (v1 东臂 -- v2 西臂，天然奇数边装置)
    if mode == "K3":
        deleted |= {(x, 0) for x in range(100, D, 100)}
        extra += [(x, 65) for x in range(150, D - 100, 100)]
    else:
        for x in (100, 200, 300, 400):
            deleted.add((x, 0))
            deleted.add((D - x, 0))
        for k in (1, 2, 3):
            extra += [(100 * k + 50, 65), (D - (100 * k + 50), 65)]
        extra += [(410, -40), (D - 410, -40)]

    # 顶两侧边 e13, e23（各含 1 个垂直极性翻转器 + 1 个 0°->45°->90° 转弯；e13 再加 1 个同极性奇偶移位器使两侧均为精确奇数边装置！）
    if mode in ("K3", "P3"):
        # e13 (左)
        deleted |= {(0, y) for y in range(100, 900, 100)}
        extra += [
            (-65, 150), (-65, 250), (-65, 350),
            (-65, 425), (65, 475),  # 垂直极性翻转器 LEGO 1.5A
            (65, 550), (65, 650), (65, 750), (65, 850),
        ]
        deleted |= {(600 - u, 1600 - v) for u, v in BEND_DELETED_STD}
        extra += [(600 - u, 1600 - v) for u, v in BEND_EXTRA_STD]
        deleted |= {(x, H) for x in range(600, cx, 100)}
        extra += [(x, H - 65) for x in range(550, cx - 100, 100)]
        # 同极性奇偶移位器 LEGO 1.5B (于 x=800 处将 e13 精确调为奇数边装置)
        deleted.add((800, H + 100))
        extra += [(750, H + 140), (850, H + 140)]

        # e23 (右，天然奇数边装置)
        deleted |= {(D, y) for y in range(100, 900, 100)}
        for px, py in [
            (-65, 150), (-65, 250), (-65, 350),
            (-65, 425), (65, 475),
            (65, 550), (65, 650), (65, 750), (65, 850),
        ]:
            extra.append((D - px, py))
        deleted |= {(D - (600 - u), 1600 - v) for u, v in BEND_DELETED_STD}
        extra += [(D - (600 - u), 1600 - v) for u, v in BEND_EXTRA_STD]
        deleted |= {(x, H) for x in range(cx + 100, D - 500, 100)}
        extra += [(x, H - 65) for x in range(cx + 150, D - 500, 100)]
    else:
        for y in (100, 200, 300):
            deleted.add((0, y))
            deleted.add((D, y))
        for k in (1, 2):
            extra += [(-65, 100 * k + 50), (D + 65, 100 * k + 50)]
        for x in (100, 200, 300):
            deleted.add((cx - x, H))
            deleted.add((cx + x, H))
        for k in (1, 2):
            extra += [(cx - (100 * k + 50), H - 65), (cx + (100 * k + 50), H - 65)]
        extra.append((cx + 310, H + 40))

    return _make_grid_points(-300, D + 300, -(L_s + 3) * 100, H + (L_s + 3) * 100, deleted, extra)
