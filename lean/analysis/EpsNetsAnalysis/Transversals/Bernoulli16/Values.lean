module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Rows
public import EpsNetsAnalysis.Transversals.Slots.Infimum

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

/-- 由正、负文字的乘积陈述 Sherali–Adams。置零的事件也包含在内。 -/
structure SA (R : I → J → Prop) (k : ℕ) (E : Exp I) : Prop where
  unit : E 1=1
  signs : ∀ S T : Finset I,(S ∪ T).card ≤ k → 0 ≤ E (cylinder S T)
  covers : conditional R k E

theorem visible (h : Solvable R) (k : ℕ) :
    ∃ E,SA R k E ∧ E cost ≤ k*lp R := by
  obtain ⟨L,a,b,c⟩ := sa h k
  exact ⟨L,⟨a.unit,fun S T _ => a.pos (cyl_nn S T),b⟩,c⟩

theorem SA.feasible {E : Exp I} (h : SA R k E) (a : 1 ≤ k) : Feasible R (weights E) := by
  constructor
  · intro i
    have u := h.signs {i} ∅ (by simpa using a)
    rw [cyl_in] at u
    exact u
  · intro i
    have u := h.signs ∅ {i} (by simpa using a)
    rw [cyl_out,map_sub,h.unit] at u
    exact sub_nonneg.mp u
  intro j
  have q := h.covers j ∅ ∅ (by simp;omega)
  rw [cyl_empty,h.unit,mul_one,line,map_sum] at q
  exact q

theorem SA.lp {E : Exp I} (h : SA R k E) (a : 1 ≤ k) :
    Nav.lp R ≤ E cost := by
  rw [cost_sum,map_sum]
  exact (h.feasible a).lp_le

/-- 三个松弛的值均按全部可行目标值的下确界定义，适用于非方形矩阵。 -/
def saValue (R : I → J → Prop) (k : ℕ) := sInf {x : ℝ | ∃ E, SA R k E ∧ E cost=x}
def sosValue (R : I → J → Prop) (t : ℕ) := sInf {x : ℝ | ∃ E, Relax R t false E ∧ E cost=x}

theorem original (A : I → I → Prop) (t : ℕ) :
    sosValue A t = Rank.sosValue A t false := rfl

theorem sa_values (h : Solvable R) (a : 1 ≤ k) :
    Nav.lp R ≤ saValue R k ∧ saValue R k ≤ k*Nav.lp R := by
  obtain ⟨E,q,c⟩ := visible h k
  let U := {x : ℝ | ∃ L, SA R k L ∧ L cost=x}
  have u : E cost ∈ U := ⟨E,q,rfl⟩
  have v : ∀ x ∈ U,Nav.lp R ≤ x := by rintro _ ⟨_,b,rfl⟩;exact b.lp a
  exact ⟨le_csInf ⟨_,u⟩ v,(csInf_le ⟨_,v⟩ u).trans c⟩

theorem sos_values (h : Solvable R) (a : 1 ≤ t) :
    Nav.lp R ≤ sosValue R t ∧ sosValue R t ≤ 2*t*Nav.lp R := by
  obtain ⟨E,_,q,c⟩ := sos h t
  let U := {x : ℝ | ∃ L, Relax R t false L ∧ L cost=x}
  have u : E cost ∈ U := ⟨E,q,rfl⟩
  have v : ∀ x ∈ U,Nav.lp R ≤ x := by rintro _ ⟨_,b,rfl⟩;exact b.lp a
  exact ⟨le_csInf ⟨_,u⟩ v,(csInf_le ⟨_,v⟩ u).trans c⟩

theorem sdp_values (h : Solvable R) : Nav.lp R ≤ Moment.sdp R ∧ Moment.sdp R ≤ 2*Nav.lp R :=
  ⟨(Moment.monotone h).1.trans (Moment.monotone h).2,sdp_upper h⟩

def compares (R : I → J → Prop) (D V : ℝ) :=
  gap R / D ≤ (opt R:ℝ)/V ∧ (opt R:ℝ)/V ≤ gap R

theorem comparison [Nonempty J] (s : Solvable R) (_a : 0 < x)
    (u : lp R ≤ y ∧ y ≤ x * lp R) : compares R x y := by
  have q := zero_lt_one.trans_le s.one
  refine ⟨?_,div_le_div_of_nonneg_left (by positivity) q u.1⟩
  rw [gap, show ((opt R:ℝ)/lp R)/x = (opt R:ℝ)/(x*lp R) by
    simp only [div_eq_mul_inv,mul_inv_rev];ring]
  exact div_le_div_of_nonneg_left (by positivity) (q.trans_le u.1) u.2

def allThree (R : I → J → Prop) (k t : ℕ) :=
  compares R k (saValue R k) ∧ compares R 2 (Moment.sdp R) ∧ compares R (2*t) (sosValue R t)

theorem gaps [Nonempty J] (s : Solvable R) (a : 1 ≤ k) (b : 1 ≤ t) : allThree R k t :=
  ⟨comparison s (by positivity) (sa_values s a),comparison s (by norm_num) (sdp_values s),
    comparison s (by positivity) (sos_values s b)⟩

end
end EpsNets3D.Transversals.Bernoulli16
