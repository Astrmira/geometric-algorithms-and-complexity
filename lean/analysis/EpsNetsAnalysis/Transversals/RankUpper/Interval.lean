module

public import EpsNetsAnalysis.Transversals.Rank.Lagrange
public import Mathlib.Topology.Algebra.Polynomial

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

/-- 闭区间上的非负性证书。每剥去一次端点因子或平方，预算增加一层。 -/
inductive Interval (a b : ℝ) : Polynomial ℝ → ℕ → Prop
  | const {c : ℝ} {d : ℕ} (hc : 0 ≤ c) : Interval a b (C c) d
  | shift {P : Polynomial ℝ} {d : ℕ} {c : ℝ} (hc : 0 ≤ c) (h : Interval a b P d) :
      Interval a b (C c + P) d
  | left {P : Polynomial ℝ} {d : ℕ} (h : Interval a b P d) :
      Interval a b ((Polynomial.X-C a)*P) (d+1)
  | right {P : Polynomial ℝ} {d : ℕ} (h : Interval a b P d) :
      Interval a b ((C b-Polynomial.X)*P) (d+1)
  | square {P : Polynomial ℝ} {d : ℕ} (y : ℝ) (h : Interval a b P d) :
      Interval a b ((Polynomial.X-C y)^2*P) (d+1)

def Nonneg (a b : ℝ) (P : Polynomial ℝ) := ∀ x ∈ Set.Icc a b,0 ≤ P.eval x

theorem extend_right (h : a < b) (g : ∀ x ∈ Set.Ioc a b,0 ≤ P.eval x) :
    Nonneg a b P := by
  have e := closure_minimal (t:={x | 0 ≤ P.eval x})
    (show Set.Ioc a b ⊆ _ from fun x u => g x u)
    (isClosed_le continuous_const P.continuous)
  rw [closure_Ioc h.ne] at e
  exact fun _ u => e u

theorem extend_left (h : a < b) (g : ∀ x ∈ Set.Ico a b,0 ≤ P.eval x) :
    Nonneg a b P := by
  have e := closure_minimal (t:={x | 0 ≤ P.eval x})
    (show Set.Ico a b ⊆ _ from fun x u => g x u)
    (isClosed_le continuous_const P.continuous)
  rw [closure_Ico h.ne] at e
  exact fun _ u => e u

theorem factor_deg (g : Q ≠ 0) (y : ℝ) :
    ((Polynomial.X-C y)*Q).natDegree=Q.natDegree+1 := by
  rw [natDegree_mul (X_sub_C_ne_zero y) g,natDegree_X_sub_C,add_comm]

theorem left_pos (h : a < b) (e : Nonneg a b ((Polynomial.X-C a)*P)) :
    Nonneg a b P := by
  apply extend_right h
  intro x u
  have t := e x ⟨u.1.le,u.2⟩
  rw [eval_mul,eval_sub,eval_X,eval_C] at t
  exact nonneg_of_mul_nonneg_right t (sub_pos.mpr u.1)

theorem right_pos (h : a < b) (e : Nonneg a b ((Polynomial.X-C b)*P)) :
    Nonneg a b (-P) := by
  apply extend_left h
  intro x u
  have t := e x ⟨u.1,u.2.le⟩
  rw [eval_mul,eval_sub,eval_X,eval_C] at t
  rw [eval_neg]
  apply nonneg_of_mul_nonneg_right _ (sub_pos.mpr u.2)
  linarith

theorem inner_root (u : a < y) (v : y < b) (e : Nonneg a b ((Polynomial.X-C y)*P)) :
    P.eval y=0 := by
  have l := right_pos u (P:=P) fun _ g => e _ (Set.Icc_subset_Icc_right v.le g)
  have q := left_pos v (P:=P) fun _ g => e _ (Set.Icc_subset_Icc_left u.le g)
  have t := l y ⟨u.le,le_rfl⟩
  rw [eval_neg] at t
  exact le_antisymm (neg_nonneg.mp t) (q y ⟨le_rfl,v.le⟩)

theorem square_pos (u : a < y) (v : y < b) (e : Nonneg a b ((Polynomial.X-C y)^2*P)) :
    Nonneg a b P := by
  have l (x) (h : x ∈ Set.Icc a b) (g : x ≠ y) : 0 ≤ P.eval x := by
    have t := e x h
    rw [eval_mul,eval_pow,eval_sub,eval_X,eval_C] at t
    exact nonneg_of_mul_nonneg_right t (sq_pos_of_ne_zero (sub_ne_zero.mpr g))
  intro x t
  rcases lt_trichotomy x y with w|w|w
  · exact l _ t w.ne
  · subst x
    exact extend_right v (fun x h => l _ ⟨u.le.trans h.1.le,h.2⟩ h.1.ne') y ⟨le_rfl,v.le⟩
  exact l _ t w.ne'

theorem interval_proof (h : a < b) (e : Nonneg a b P) (q : P.natDegree ≤ d) :
    Interval a b P d := by
  induction d generalizing P with
  | zero =>
    have l := eq_C_of_natDegree_eq_zero (Nat.eq_zero_of_le_zero q)
    rw [l] at e ⊢
    exact .const (by simpa using e a ⟨le_rfl,h.le⟩)
  | succ d ih =>
    obtain ⟨y,g,t⟩ := isCompact_Icc.exists_isMinOn
      (Set.nonempty_Icc.mpr h.le) P.continuousOn
    let c := P.eval y
    have p : 0 ≤ c := e _ g
    by_cases k : P-C c=0
    · rw [sub_eq_zero.mp k];exact .const p
    obtain ⟨Q,v⟩ := dvd_iff_isRoot.mpr (show IsRoot (P-C c) y by
      simp [IsRoot,c])
    have m : Nonneg a b ((Polynomial.X-C y)*Q) := by
      rw [←v]
      intro x s
      rw [eval_sub,eval_C]
      exact sub_nonneg.mpr (t s)
    have w : Q ≠ 0 := fun n => k (by rw [v,n,mul_zero])
    have o : Q.natDegree ≤ d := by
      have z := congrArg natDegree v
      rw [natDegree_sub_C,factor_deg w] at z
      omega
    rw [show P=C c+((Polynomial.X-C y)*Q) by rw [←v];ring]
    apply Interval.shift p
    rcases g.1.eq_or_lt with rfl|f
    · exact .left (ih (left_pos h m) o)
    rcases g.2.eq_or_lt with rfl|u
    · rw [show (Polynomial.X-C y)*Q = (C y-Polynomial.X)*(-Q) by ring]
      exact .right (ih (right_pos h m) (by rw [natDegree_neg];exact o))
    obtain ⟨T,z⟩ := dvd_iff_isRoot.mpr (show IsRoot Q y from inner_root f u m)
    have l : T.natDegree ≤ Q.natDegree := natDegree_le_of_dvd (by rw [z];exact dvd_mul_left ..) w
    rw [z,←mul_assoc,←sq] at m ⊢
    exact .square _ (ih (square_pos f u m) (l.trans o))

end
end EpsNets3D.Transversals.Rank
