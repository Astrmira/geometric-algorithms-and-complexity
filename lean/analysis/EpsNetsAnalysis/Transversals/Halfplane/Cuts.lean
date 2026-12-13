module

public import Mathlib.Analysis.Convex.Radon
public import Mathlib.Analysis.Convex.Caratheodory
public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

structure Half (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H] where
  f : H →ₗ[ℝ] ℝ
  b : ℝ

def inside (F : Half H) := {u | F.b < F.f u}

def cls (P A : Finset H) := P.filter fun x => x ∈ convexHull ℝ (A : Set H)

def Stab (F : J → Half H) (A : Finset H) := ∀ j, ∃ u ∈ A, u ∈ inside (F j)

def Private (A : Finset H) (u : H) (D : Half H) :=
  u ∈ inside D ∧ ∀ v ∈ A, v ∈ inside D → v = u

variable {D : Half H} {F : J → Half H}

omit [FiniteDimensional ℝ H] in
theorem cv (D : Half H) : Convex ℝ (inside D) :=
  convex_halfSpace_gt D.f.isLinear D.b

omit [FiniteDimensional ℝ H] in
theorem out (D : Half H) : Convex ℝ (inside D)ᶜ := by
  have e : (inside D)ᶜ = {v | D.f v ≤ D.b} := by ext; simp [inside]
  rw [e]
  exact convex_halfSpace_le D.f.isLinear _

omit [FiniteDimensional ℝ H] in
theorem lifted (p : x ∈ convexHull ℝ (A : Set H)) (h : x ∈ inside D) :
    ∃ v ∈ A, v ∈ inside D := by
  by_contra! e
  exact (convexHull_min (show ↑A ⊆ (inside D)ᶜ from fun v b => e _ b) (out D) p) h

omit [FiniteDimensional ℝ H] in
theorem cmon (p : (A:Set H) ⊆ convexHull ℝ (B:Set H)) : cls P A ⊆ cls P B := by
  intro v a
  obtain ⟨u,g⟩ := mem_filter.mp a
  exact mem_filter.mpr ⟨u,convexHull_min p (convex_convexHull ..) g⟩

omit [FiniteDimensional ℝ H] in
theorem cls_ext (u : x ∈ P) (e : x ∈ A) : x ∈ cls P A :=
  mem_filter.mpr ⟨u,subset_convexHull ℝ _ e⟩

omit [FiniteDimensional ℝ H] in
theorem Private.lower (h : Private A u D) (a : v ∈ A) (b : v ≠ u) : D.f v < D.f u :=
  (le_of_not_gt (fun c => b (h.2 _ a c)) : D.f v ≤ D.b).trans_lt h.1

omit [FiniteDimensional ℝ H] in
theorem Private.unique (h : Private A u D) (a : q ∈ convexHull ℝ (A:Set H)) (b : q ≠ u) :
    D.f q < D.f u := by
  obtain ⟨w,l,s,r⟩ := Finset.mem_convexHull'.mp a
  have g : ∃ v ∈ A, v ≠ u ∧ 0 < w v := by
    by_contra! e
    apply b
    rw [←r]
    calc
      _ = ∑ v ∈ A, w v • u := by
        apply sum_congr rfl
        intro v m
        by_cases eq : v = u
        · rw [eq]
        rw [(e v m eq).antisymm (l v m),zero_smul,zero_smul]
      _ = u := by rw [←sum_smul,s,one_smul]
  obtain ⟨v,m,n,o⟩ := g
  rw [←r,map_sum]
  calc
    _ < ∑ i ∈ A, w i * D.f u := by
      refine sum_lt_sum (fun i t => ?_) ⟨v,m,?_⟩
      · rw [map_smul,smul_eq_mul]
        apply mul_le_mul_of_nonneg_left _ (l _ t)
        by_cases a' : i=u
        · rw [a']
        exact (h.lower t a').le
      · rw [map_smul,smul_eq_mul]
        exact mul_lt_mul_of_pos_left (h.lower m n) o
    _ = D.f u := by rw [←sum_mul,s,one_mul]

omit [FiniteDimensional ℝ H] in
theorem Private.omitted (h : Private A u D) (a : q ∈ convexHull ℝ (A:Set H)) (b : q ≠ u) :
    u ∉ convexHull ℝ (↑(insert q (A.erase u)):Set H) := by
  intro e
  have s : (↑(insert q (A.erase u)):Set H) ⊆ {v | D.f v < D.f u} := by
    intro v t
    rcases mem_insert.mp t with rfl|m
    · exact h.unique a b
    exact h.lower (mem_erase.mp m).2 (mem_erase.mp m).1
  exact lt_irrefl (D.f u) (convexHull_min s (convex_halfSpace_lt D.f.isLinear _) e)

end
end EpsNets3D.Transversals.Flat
