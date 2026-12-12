"""用整数枚举核验八行有序四项下图到三次下图的转移证书。"""

from itertools import combinations
import json
import lzma
from pathlib import Path


TRIPLES = tuple(combinations(range(8), 3))
CERTIFICATES = (
    Path(__file__).resolve().parents[1]
    / "experiments"
    / "certificates"
    / "eight_row_quartic_transfer.jsonl.xz"
)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def enumerate_masks():
    """固定首位为正，枚举每个二元组纤维上的至多一次换号。"""
    signs = {pair: [] for pair in combinations(range(8), 2)}

    def extend(position, mask):
        if position == len(TRIPLES):
            yield mask
            return
        pairs = tuple(combinations(TRIPLES[position], 2))
        for bit in ((1,) if position == 0 else (0, 1)):
            if any(len(signs[pair]) == 2 and signs[pair][-1] != bit for pair in pairs):
                continue
            changed = [pair for pair in pairs if not signs[pair] or signs[pair][-1] != bit]
            for pair in changed:
                signs[pair].append(bit)
            yield from extend(position + 1, mask | (bit << position))
            for pair in changed:
                signs[pair].pop()

    return extend(0, 0)


def check_complex(numbers):
    """把整数量度还原为半周期编号，取相对首组的符号。"""
    require(len(numbers) == 10, "共轭型参数数目错误")
    angles, phase, period = numbers[:8], numbers[8], numbers[9]
    require(all(a < b for a, b in zip(angles, angles[1:])), "角坐标顺序错误")
    require(angles[-1] - angles[0] < period, "角跨度不小于半周期")
    waves = []
    for triple in TRIPLES:
        total = phase + sum(angles[i] for i in triple)
        wave, remainder = divmod(total, period)
        require(remainder != 0, "共轭型出现相位边界等号")
        waves.append(wave)
    return sum(1 << j for j, wave in enumerate(waves) if (wave - waves[0]) % 2 == 0)


def check_real(settings, numbers):
    """沿三段实数区间恢复截比符号与对数和比较。"""
    require(len(settings) == 4 and len(numbers) == 9, "实根型参数数目错误")
    left, right, lambda_sign, k_sign = settings
    require(0 <= left <= right <= 8, "实根型分段错误")
    require(lambda_sign in (-1, 1) and k_sign in (-1, 1), "实根型全局符号错误")
    logs, threshold = numbers[:8], numbers[8]
    for i, value in enumerate(logs):
        if i < left:
            require(value < 0, "左段对数应为负")
        if i >= right:
            require(value > 0, "右段对数应为正")
        if i > 0 and i not in (left, right):
            if left <= i < right:
                require(logs[i - 1] < value, "中段对数应当递增")
            else:
                require(logs[i - 1] > value, "外段对数应当递减")
    mask = 0
    for j, triple in enumerate(TRIPLES):
        mid = (-1) ** sum(left <= i < right for i in triple)
        exterior = (-1) ** sum(i >= right for i in triple)
        if mid != k_sign:
            comparison = -k_sign
        else:
            delta = sum(logs[i] for i in triple) - threshold
            require(delta != 0, "实根型出现阈值等号")
            comparison = k_sign * (1 if delta > 0 else -1)
        if lambda_sign * exterior * comparison > 0:
            mask |= 1 << j
    return mask


def main():
    possible = set(enumerate_masks())
    require(len(possible) == 39016, "组合签名数量与理论枚举不符")
    counts = {"c": 0, "r": 0}
    with lzma.open(CERTIFICATES, "rt", encoding="utf-8") as source:
        for number, line in enumerate(source, 1):
            mask, kind, *params = json.loads(line)
            require(mask in possible, f"第 {number} 条签名不在待核集合或已经重复")
            require(kind in counts, "未知证书类型")
            values = [x for part in params for x in part]
            require(all(type(x) is int for x in values), "证书必须只含整数")
            if kind == "c":
                require(len(params) == 1, "共轭型多余参数")
                actual = check_complex(params[0])
            else:
                require(len(params) == 2, "实根型参数不全")
                actual = check_real(*params)
            require(actual == mask, f"第 {number} 条签名与整数见证不符")
            possible.remove(mask)
            counts[kind] += 1
    require(not possible, f"缺少 {len(possible)} 条签名的证书")
    print(f"核验通过，共轭型 {counts['c']} 条，实根型 {counts['r']} 条。")


if __name__ == "__main__":
    main()
