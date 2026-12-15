module

public import Mathlib.Analysis.Convex.Topology
public import Mathlib.Analysis.LocallyConvex.Separation
public import Mathlib.Analysis.InnerProductSpace.Dual
public import Mathlib.Analysis.Convex.Radon
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {S : Finset (I → ℝ)}

def Positive (I : Type) : Set (I → ℝ) := {x | ∀ i, 0 < x i}

def cone (S : Finset (I → ℝ)) : Set (I → ℝ) :=
  {x | ∃ r : (I → ℝ) → ℝ, (∀ y ∈ S, 0 ≤ r y) ∧ ∑ y ∈ S, r y • y = x}

theorem open_positive (I : Type) [Fintype I] : IsOpen (Positive I) := by
  have h : Positive I = ⋂ i : I, {x : I → ℝ | 0 < x i} := by ext; simp [Positive]
  rw [h]
  exact isOpen_iInter_of_finite fun i => isOpen_lt continuous_const (continuous_apply _)

omit [Fintype I] in
theorem convex_positive : Convex ℝ (Positive I) := by
  intro x hx y hy a b ha hb s i
  change 0 < a*x i+b*y i
  rcases ha.eq_or_lt with e|e
  · have h : b = 1 := by linarith
    rw [← e,h,zero_mul,zero_add,one_mul]
    exact hy i
  exact add_pos_of_pos_of_nonneg (mul_pos e (hx i)) (mul_nonneg hb (hy i).le)

omit [Fintype I] in
theorem convex_cone : Convex ℝ (cone S) := by
  rintro _ ⟨r,u,rfl⟩ _ ⟨s,v,rfl⟩ a b ha hb _
  refine ⟨fun y => a*r y + b*s y,fun y h =>
    add_nonneg (mul_nonneg ha (u y h)) (mul_nonneg hb (v y h)),?_⟩
  simp only [add_smul, mul_smul, sum_add_distrib, smul_sum]

omit [Fintype I] in
theorem ray {y : I → ℝ} (h : y ∈ S) {r : ℝ} (k : 0 ≤ r) : r • y ∈ cone S := by
  refine ⟨fun x => if x = y then r else 0,fun x _ => ?_,?_⟩
  · change 0 ≤ if x = y then r else 0
    split <;> first | exact k | exact le_rfl
  simp [ite_smul,h]

theorem separation (h : Disjoint (Positive I) (cone S)) :
    ∃ f : (I → ℝ) →L[ℝ] ℝ, f 1 < 0 ∧
      (∀ i, f (Pi.single i 1) ≤ 0) ∧ ∀ x ∈ S, 0 ≤ f x := by
  obtain ⟨f,u,l,g⟩ := geometric_hahn_banach_open convex_positive (open_positive I)
    convex_cone h
  have z : (0 : I → ℝ) ∈ cone S := ⟨fun _ => 0,fun _ _ => le_rfl,by simp⟩
  have k : u ≤ 0 := by simpa using g _ z
  have a : f 1 < 0 := (l _ (show (1 : I → ℝ) ∈ Positive I from fun _ => one_pos)).trans_le k
  refine ⟨f,a,fun i => ?_,fun x hx => ?_⟩
  · by_contra! v
    let y : I → ℝ := Pi.single i 1
    let r := -f 1/f y
    have d : 0 ≤ r := (div_pos (neg_pos.mpr a) v).le
    have p : (1 : I → ℝ) + r • y ∈ Positive I := by
      intro j
      change 0 < 1+r*y j
      have m : 0 ≤ y j := by simp only [y,Pi.single_apply]; split <;> norm_num
      exact add_pos_of_pos_of_nonneg one_pos (mul_nonneg d m)
    have e : r * f y = -f 1 := div_mul_cancel₀ _ v.ne'
    have b := l _ p
    rw [map_add,map_smul,smul_eq_mul,e,add_neg_cancel] at b
    exact b.not_ge k
  · by_contra! v
    have d : 0 ≤ (u-1)/f x := div_nonneg_of_nonpos (by linarith) v.le
    have b := g _ (ray hx d)
    rw [map_smul,smul_eq_mul,div_mul_cancel₀ _ v.ne] at b
    linarith

theorem on_basis (f : (I → ℝ) →L[ℝ] ℝ) (x : I → ℝ) :
    ∑ i, f (Pi.single i 1) * x i = f x := by
  have e : (∑ i, x i • (Pi.single i 1 : I → ℝ)) = x := by
    ext j
    simp [Pi.single_apply]
  calc
    _ = ∑ i, f (x i • (Pi.single i 1 : I → ℝ)) := by
      apply sum_congr rfl
      intro i _
      rw [map_smul,smul_eq_mul,mul_comm]
    _ = _ := by rw [← map_sum,e]

end
end EpsNets3D.Transversals.Variance
