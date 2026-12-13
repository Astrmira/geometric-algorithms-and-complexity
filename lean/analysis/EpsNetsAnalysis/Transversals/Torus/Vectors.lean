module

public import EpsNetsAnalysis.Transversals.Torus.Level

@[expose] public section

namespace EpsNets3D.Transversals.Torus
noncomputable section
open scoped Classical
open Finset


open Nav Hyp
variable {m r k l : ℕ} {x y a b c d A B : ℝ}

variable {i j : DualNode m}

abbrev Leaf (m : ℕ) := Fin (m+1) → Fin 4
abbrev Tuple := ℚ × ℚ × ℚ × ℚ

def vec (q : Tuple) : Space 4 :=
  WithLp.toLp 2 ![(q.1:ℝ),(q.2.1:ℝ),(q.2.2.1:ℝ),(q.2.2.2:ℝ)]
def point (x y : Leaf m) := vec (cliffordPtQ x y)
def normal (i : DualNode m) := vec (capVecQ i)

theorem pairing (u v : Tuple) : inner ℝ (vec u) (vec v) =
    (u.1:ℝ)*v.1+(u.2.1:ℝ)*v.2.1+(u.2.2.1:ℝ)*v.2.2.1+(u.2.2.2:ℝ)*v.2.2.2 := by
  rw [inner_sum]
  simp [vec,Fin.sum_univ_succ]
  ring

theorem unit (x y : Leaf m) : ‖point x y‖ = 1 := by
  have h : ‖point x y‖^2 = 1 := by
    rw [←real_inner_self_eq_norm_sq,point,pairing]
    simp only [←pow_two]
    exact (cliffordPt_unit_and_pos x y).1
  nlinarith [norm_nonneg (point x y)]

theorem marks (i : DualNode m) (x y : Leaf m) :
    (nodeCovers i x y → 1 < inner ℝ (normal i) (point x y)) ∧
    (¬nodeCovers i x y → inner ℝ (normal i) (point x y) < 1) := by
  rw [normal,point,pairing]
  exact (capVec_dot_and_bounds i x y).2

theorem iff_mark (i : DualNode m) (x y : Leaf m) :
    1 < inner ℝ (normal i) (point x y) ↔ nodeCovers i x y :=
  ⟨fun h => Classical.byContradiction fun t => ((marks i x y).2 t).not_gt h,
    (marks i x y).1⟩

theorem injective (m : ℕ) : Function.Injective (@normal m) := by
  intro i j h
  apply dualNode_trace_injective
  intro x y
  rw [←iff_mark,←iff_mark,h]

def baseX (i : DualNode m) := t40R i.1.val (nodeU i.1 i.2)
def baseY (i : DualNode m) := t40R (m+1-i.1.val) (nodeV i.1 i.2)
def ax (i : DualNode m) := scaleX (weight i.1.val) (weight (m+1-i.1.val))
def ay (i : DualNode m) := scaleY (weight i.1.val) (weight (m+1-i.1.val))

def pair (a b x y : ℝ) : Space 4 := WithLp.toLp 2
  ![a*(circR x).1,a*(circR x).2,b*(circR y).1,b*(circR y).2]

theorem normal_pair (i : DualNode m) :
    normal i = pair (ax i) (ay i) (baseX i) (baseY i) := by
  unfold normal vec pair ax ay scaleX scaleY baseX baseY weight capVecQ circR circQ
  dsimp
  push_cast
  simp only [t40Q_coe,r40Q_coe]

end
end EpsNets3D.Transversals.Torus
