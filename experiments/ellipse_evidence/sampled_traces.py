"""按采样到的几何实现汇总互异重迹，保持首次遇见的迹顺序。"""

import math
import numpy as np


def survives_sampled_rectangle(du, dv, threshold):
    """对一个给定实现检查内接矩形的负载。输入按横坐标排序。"""
    for i in range(len(du) - threshold + 1):
        floor = math.log(-math.expm1(du[i]))
        if np.count_nonzero(dv[i:] > floor + 1e-11) >= threshold:
            return False
    return True


class SampledTraces:
    def __init__(self):
        self._traces = {}
        self._surviving = set()

    def needs_realization(self, key, trace):
        """同一迹一旦已有存活实现，后续实现不会再改变存在性。"""
        self._traces.setdefault(key, trace)
        return key not in self._surviving

    def record(self, key, survives):
        if survives:
            self._surviving.add(key)

    def trace_lists(self):
        return list(self._traces.values()), [
            trace for key, trace in self._traces.items() if key in self._surviving
        ]
