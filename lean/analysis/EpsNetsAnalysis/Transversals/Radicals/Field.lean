module

public import Mathlib.Algebra.AlgebraicCard
public import Mathlib.Algebra.Polynomial.Cardinal
public import Mathlib.Algebra.MonoidAlgebra.Cardinal
public import Mathlib.Analysis.Real.Cardinality
public import Mathlib.Algebra.Polynomial.Roots
public import Mathlib.Algebra.Field.Subfield.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Radicals
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {K L : Subfield ℝ} {x y c r : ℝ}


/-- 由单个实数生成的有理式域，允许任意实系数子域。 -/
def extend (K : Subfield ℝ) (c : ℝ) : Subfield ℝ where
  carrier := {x | ∃ p q : K[X],aeval c q ≠ 0 ∧ x=aeval c p / aeval c q}
  zero_mem' := ⟨0,1,by simp⟩
  one_mem' := ⟨1,1,by simp⟩
  add_mem' := by
    rintro _ _ ⟨p,q,m,rfl⟩ ⟨u,v,l,rfl⟩
    refine ⟨p*v+u*q,q*v,by rw [map_mul];exact mul_ne_zero m l,?_⟩
    simp only [map_add,map_mul]
    field_simp
  neg_mem' := by
    rintro _ ⟨p,q,m,rfl⟩
    exact ⟨-p,q,m,by rw [map_neg,neg_div]⟩
  mul_mem' := by
    rintro _ _ ⟨p,q,m,rfl⟩ ⟨u,v,l,rfl⟩
    exact ⟨p*u,q*v,by rw [map_mul];exact mul_ne_zero m l,
      by rw [map_mul,map_mul,div_mul_div_comm]⟩
  inv_mem' := by
    rintro _ ⟨p,q,m,rfl⟩
    by_cases h : aeval c p=0
    · exact ⟨0,1,by simp [h]⟩
    exact ⟨q,p,h,inv_div _ _⟩

theorem into (K : Subfield ℝ) (c : ℝ) : K ≤ extend K c :=
  fun x h => ⟨C (⟨x,h⟩ : K),1,by simp,by rw [aeval_C,map_one,div_one];rfl⟩

theorem gen (K : Subfield ℝ) (c : ℝ) : c ∈ extend K c :=
  ⟨X,1,by simp⟩

theorem countable (K : Subfield ℝ) [Countable K] (c : ℝ) : Countable (extend K c) := by
  let f (p : K[X] × K[X]) := (aeval c p.1:ℝ)/aeval c p.2
  have s : (extend K c : Set ℝ) ⊆ Set.range f := by
    rintro x ⟨p,q,_,rfl⟩
    exact ⟨(p,q),rfl⟩
  have t : (extend K c : Set ℝ).Countable := (Set.countable_range f).mono s
  exact t

theorem small (T : Finset ℝ) : ∃ K : Subfield ℝ,Countable K ∧ ∀ x ∈ T,x ∈ K := by
  induction T using Finset.induction_on with
  | empty =>
    exact ⟨(algebraMap ℚ ℝ).fieldRange,Set.countable_range (algebraMap ℚ ℝ),by simp⟩
  | insert x t _ ih =>
    obtain ⟨K,k,u⟩ := ih
    exact ⟨extend K x,countable _ _,fun y h => by
      rcases mem_insert.mp h with rfl|v
      · exact gen _ _
      exact into _ _ (u y v)⟩

theorem fresh (K : Subfield ℝ) [Countable K] (x : ℝ) :
    ∃ c : ℝ,x < c ∧ Transcendental K c := by
  by_contra! e
  have h : (Set.Ioi x).Countable := by
    apply (Algebraic.countable K ℝ).mono
    intro y t
    change IsAlgebraic K y
    exact Classical.byContradiction (e y t)
  have t := Cardinal.le_aleph0_iff_set_countable.mpr h
  rw [Cardinal.mk_Ioi_real] at t
  exact Cardinal.aleph0_lt_continuum.not_ge t

end
end EpsNets3D.Transversals.Radicals
