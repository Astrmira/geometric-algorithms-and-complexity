module

public import EpsNetsAnalysis.Transversals.Copies.Shear

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable (A : Rail I) {a b p q D : ℝ}


def Conflict (a b : ℝ) (s u : Finset I) (p : ℝ) :=
  ∃ x : V,A.v x=1 ∧ (∀ i ∈ s,shifted A a 0 i x=0) ∧
    (∀ i ∈ u,shifted A b 0 i x=p)

theorem parallel (e : A.v x=1) {z : ℝ} (h : ∀ i ∈ s,shifted A a 0 i x=z) :
    x+(2*a) • A.h ∈ flat A.P s := by
  refine ⟨z-(a*A.w x+(a^2+0)*A.v x),fun i t => ?_⟩
  have v := h i t
  rw [pull_eval,pull,e,mul_one] at v
  rw [e]
  exact eq_sub_of_add_eq v

theorem total (n : a ≠ b) (g : Groups s u) (h : Conflict A a b s u p) : SumAll A.P s u := by
  obtain ⟨x,e,d,f⟩ := h
  apply A.generic _ _ g
  have w : 2*a-2*b ≠ 0 := by intro l;apply n;linarith
  rw [← (flat A.P s ⊔ flat A.P u).smul_mem_iff w,sub_smul,
    ← add_sub_add_left_eq_sub ((2*a) • A.h) ((2*b) • A.h) x]
  exact Submodule.sub_mem _ (Submodule.mem_sup_left (parallel A e d))
    (Submodule.mem_sup_right (parallel A e f))

theorem common_diff {r t : ℝ} (e : A.v x=1) (f : A.v y=1)
    (l : ∀ i ∈ s,shifted A a 0 i x=r) (m : ∀ i ∈ s,shifted A a 0 i y=t) :
    x-y ∈ flat A.P s := by
  rw [← add_sub_add_right_eq_sub x y ((2*a) • A.h)]
  exact (flat A.P s).sub_mem (parallel A e l) (parallel A f m)

/-- 固定两组标号后，两个副本之间至多有一个坏偏差。 -/
theorem unique_conflict (n : a ≠ b) (l : s.Nonempty) (r : u.Nonempty)
    (d : s.card+u.card=6) (h : Conflict A a b s u p) (k : Conflict A a b s u q) : p=q := by
  have g := total A n ⟨l,r,d.le⟩ h
  obtain ⟨x,e,xs,xu⟩ := h
  obtain ⟨y,f,ys,yu⟩ := k
  obtain ⟨t,w⟩ := uniform A.unit six_dim A.interp A.vert A.v0 l r d g
    (common_diff A e f xs ys) (common_diff A e f xu yu) (by rw [map_sub,e,f,sub_self])
  obtain ⟨i,m⟩ := l
  obtain ⟨j,o⟩ := r
  have e₁ := congrArg (shifted A a 0 i) w
  have e₂ := congrArg (shifted A b 0 j) w
  rw [map_sub,map_smul,shifted_unit,xs i m,ys i m] at e₁
  rw [map_sub,map_smul,shifted_unit,xu j o,yu j o,← e₁,sub_self] at e₂
  exact sub_eq_zero.mp e₂

theorem conflict_of_zero (d : A.v x ≠ 0) (l : ∀ i ∈ s,shifted A a p i x=0)
    (r : ∀ i ∈ u,shifted A b q i x=0) : Conflict A a b s u (p-q) := by
  let y := (A.v x)⁻¹ • x+p • c0
  have z (a t : ℝ) (i : I) (e : shifted A a t i x=0) : shifted A a 0 i y=p-t := by
    rw [show y=(A.v x)⁻¹ • x+p • c0 from rfl,map_add,map_smul,map_smul,
      shifted_unit,smul_eq_mul,smul_eq_mul,shifted_eval]
    rw [shifted_eval] at e
    field_simp
    linarith only [e]
  exact ⟨y,by simp [y,A.v0,d],fun i t => by simpa using z a p i (l i t),
    fun i t => z b q i (r i t)⟩

end
end EpsNets3D.Transversals.Copies
