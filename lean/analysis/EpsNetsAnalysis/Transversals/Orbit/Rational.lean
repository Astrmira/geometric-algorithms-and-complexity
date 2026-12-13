module

public import EpsNetsAnalysis.Transversals.Orbit.Realization
public import EpsNetsAnalysis.Transversals.Tiers.Costs

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

open Tier Moment
variable {A B : Target (Fin m) r}

theorem distinct {f : Site (Fin m) r → Space (2*r)} (o : 0 < r)
    (e : Eucl f = Table (Fin m) r) : Function.Injective f := by
  intro i j h
  have a (k) : Table (Fin m) r i k ↔ Table (Fin m) r j k := by rw [←e,Eucl,Eucl,h]
  have b (k) : Table (Fin m) r k i ↔ Table (Fin m) r k j := by rw [←e,Eucl,Eucl,h]
  cases i with
  | inl i =>
    cases j with
    | inl j =>
      have u := a (.inr ⟨{i},by simp;omega⟩)
      simp [Table] at u
      rw [u]
    | inr j => exact False.elim ((a (.inl i)).mp trivial)
  | inr i =>
    cases j with
    | inl j => exact False.elim ((a (.inl j)).mpr trivial)
    | inr j =>
      congr 1
      ext k
      exact not_iff_not.mp (b (.inl k))

structure Exact (f : Site (Fin m) r → Space (2*r)) : Prop where
  inj : Function.Injective f
  nz : Valid f
  rat : ∀ i,Rational (f i)
  strict : Signs (Table (Fin m) r) f

theorem rational (o : 0 < r) (m : ℕ) : ∃ f : Site (Fin m) r → Space (2*r), Exact f := by
  obtain ⟨_,_,g⟩ := geometric o m
  obtain ⟨f,t,h⟩ := approximate g.stable
  exact ⟨f,distinct o h.table,h.valid,t,h⟩

theorem dimensions (o : 1 ≤ r) (c : 2*r ≤ m) :
    ∃ f : Site (Fin m) r → Space (2*r), Exact f ∧
      opt (Eucl f) = r+1 ∧ lp (Eucl f) = ((m:ℝ)+1)/(m-r+1:ℝ) ∧
      gap (Eucl f) = ((r:ℝ)+1)*(m-r+1)/(m+1) := by
  obtain ⟨f,h⟩ := rational o m
  have v : r < Fintype.card (Fin m) := by rw [Fintype.card_fin];omega
  have k := fractional o v (k:=m-r+1) (by rw [Fintype.card_fin];omega) (by omega)
  rw [Fintype.card_fin,Nat.cast_add,Nat.cast_one,Nat.cast_sub (by omega : r ≤ m)] at k
  refine ⟨f,h,?_⟩
  rw [h.strict.table,gap,integral v,k,Nat.cast_add,Nat.cast_one,div_div_eq_mul_div]
  exact ⟨rfl,rfl,rfl⟩

theorem four (c : 4 ≤ m) :
    ∃ f : Site (Fin m) 2 → Space 4, Exact f ∧ opt (Eucl f) = 3 ∧
      lp (Eucl f) = ((m:ℝ)+1)/(m-1:ℝ) ∧
      sa (Eucl f) = ((m:ℝ)-1)*(m+1)/(m^2-3*m+3:ℝ) ∧
      sdp (Eucl f) = ((m:ℝ)-1)*(m+1)/(m^2-3*m+3:ℝ) := by
  obtain ⟨f,h⟩ := rational (r:=2) (by decide) m
  refine ⟨f,h,?_⟩
  rw [h.strict.table]
  have q := four_cost (I:=Fin m) (by simpa using c)
  rw [Fintype.card_fin,Uniform.crossing] at q
  rw [show ((m:ℝ)-1)^2-((m:ℝ)-1)+1 = (m:ℝ)^2-3*m+3 by ring] at q
  exact q

end
end EpsNets3D.Transversals.Orbit
