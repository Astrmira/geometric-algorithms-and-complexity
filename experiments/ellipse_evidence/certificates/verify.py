from fractions import Fraction as F
from pathlib import Path
from itertools import combinations
import json

def require(test, message):
    if not test:
        raise ValueError(message)

data = json.loads(Path(__file__).with_name("upper29.json").read_text("utf8"))
pts, H = data["points"], data["net"]
require(len(pts) == len(set(map(tuple,pts))) == 29 and len(H) == len(set(H)) == 15
        and set(H) <= set(range(29)), "样本或候选命中网有误")
# 将证书和主程序使用的有序点集绑定，避免坐标或编号漂移。
import ast
source = Path(__file__).resolve().parents[3] / "src" / "axis_ellipses_general_op2a.py"
fields = [node.value for node in ast.parse(source.read_text("utf-8-sig")).body
          if isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name)
          and node.target.id == "PTS_Z2_N29_R4"]
require(len(fields) == 1 and list(map(tuple, pts)) == list(ast.literal_eval(fields[0])),
        "证书坐标或点的编号与主程序不一致")
v = [(x*x,x,y*y,y,1) for x,y in pts]
pending = set(combinations(sorted(set(range(29))-set(H)),4))
for indices, weights in data["certificate_rows"]:
    four=tuple(indices)
    require(four in pending,"四元组错误或重复")
    pending.remove(four)
    # 系数顺序为 x²、x、y²、y、常数。前六行严格小于零，其余行小于等于零。
    rows=[v[i] for i in four]+[(-1,0,0,0,0),(0,0,-1,0,0)]+[tuple(-a for a in v[i]) for i in H]
    terms=[(i,F(w)) for i,w in weights]
    require(all(0<=i<len(rows) and w>=0 for i,w in terms) and any(i<6 and w>0 for i,w in terms),"证书权重不符")
    require(all(sum(rows[i][j]*w for i,w in terms)==0 for j in range(5)),"五个系数未全部消去")
require(not pending,"有未认证的四元组")
print("已精确验证 1001 个不可行证书。给定的 15 点网命中全部至少含四个样本点的轴平行开椭圆。")

a,b,x,y=F(1025,1024),F(7),F(1023,1024),F(1,64)
q,qp=0,-6
require(2**q<=b/4<2**(q+1) and F(2)**qp<=y<F(2)**(qp+1),"尺度编号错误")
require(F(3,4)<x<a<2 and b/a*(a-x)<y<=b/4,"不满足尖角条件")
good=0
for h in [0,F(1,3),F(2,3)]:
    w=F(4)
    while (x+h)//(w/2)==(a+h)//(w/2):
        w/=2
    left=((x+h)//w)*w-h
    if w>6*(a-x):
        continue
    good+=1
    require(w==F(1,256) and left<x and y<b/a*(a-left),"对齐尺度或非内接条件不成立")
    require(qp+8-q==2,"偏移量不符")
require(good==2,"应有两棵满足对齐条件的平移树")
print("已精确验证笔记 36.12 的反例。两棵对齐的平移树都给出修订后保留的偏移量 2。")
