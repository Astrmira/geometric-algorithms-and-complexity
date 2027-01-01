"""向 CaDiCaL 提交公式，按块写出可独立复核的二进制推导。"""
import os
import shutil
import tempfile


def exclude(formula, solver, path=None):
    import pysat.solvers as solvers
    separate = bool(path and os.name == "nt" and solver in ("cadical195", "cadical300"))
    with solvers.Solver(name=solver, with_proof=bool(path and not separate)) as s:
        if separate:
            # python-sat 1.9.dev28 的 Windows 绑定用 fdopen 接管传入的描述符。
            # 底层 C 流在进程退出时清理，Python 包装层不再重复关闭同一描述符。
            start = getattr(solvers.pysolvers, solver + "_tracepr")
            with tempfile.TemporaryFile() as file:
                fd = os.dup(file.fileno())
                stream = os.fdopen(fd, "w+b", buffering=0, closefd=False)
                try:
                    s.solver.prfp = start(s.solver.cadical, stream)
                except BaseException:
                    os.close(fd)
                    raise
                s.solver.prfile = stream
        for clause in formula.clauses:
            s.add_clause(clause)
        if s.solve() is not False:
            raise ArithmeticError("存在候选模型或未能判定")
        if path:
            solvers.pysolvers.flushpr(s.solver.prfp)
            stream = s.solver.prfile
            stream.seek(0)
            with path.open("wb") as out:
                shutil.copyfileobj(stream, out)
        return s.accum_stats()
