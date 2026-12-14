module

public import EpsNetsAnalysis.Transversals.Octant.Cost
public import EpsNetsAnalysis.Transversals.TimeGrid.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Shallow Real
variable {I J α : Type} {f g h : I → ℝ} {X A : Finset I}
  {d p : ℕ} {P : I → Test d} {T : Finset J} {Z : Finset α} {U : α → Finset I}
  {G A₀ : J → Finset I} {D : α → Finset J} {q w u : ℝ}

def hull (f g h : I → ℝ) (X A : Finset I) := X.filter fun x =>
  (∃ a ∈ A,f x ≤ f a) ∧ (∃ a ∈ A,f a ≤ f x) ∧ (∃ b ∈ A,g x ≤ g b) ∧ (∃ c ∈ A,h x ≤ h c)

theorem hull_sub (f g h : I → ℝ) (s : A ⊆ X) : A ⊆ hull f g h X A :=
  fun x m => mem_filter.mpr ⟨s m,⟨x,m,le_rfl⟩,⟨x,m,le_rfl⟩,⟨x,m,le_rfl⟩,⟨x,m,le_rfl⟩⟩

theorem hull_strip (f g h : I → ℝ) (X A : Finset I) : Strip f g h X (hull f g h X A) := by
  refine ⟨filter_subset ..,?_⟩
  rintro x t ⟨y,m,e⟩ ⟨z,n,u⟩ ⟨a,p,r⟩ ⟨b,q,v⟩
  obtain ⟨i,h₁,k⟩ := (mem_filter.mp m).2.1
  obtain ⟨j,h₂,l⟩ := (mem_filter.mp n).2.2.1
  obtain ⟨s,h₃,d⟩ := (mem_filter.mp p).2.2.2.1
  obtain ⟨w,h₄,c⟩ := (mem_filter.mp q).2.2.2.2
  exact mem_filter.mpr ⟨t,⟨i,h₁,e.trans k⟩,⟨j,h₂,l.trans u⟩,⟨s,h₃,r.trans d⟩,⟨w,h₄,v.trans c⟩⟩

def stripRate (d : ℕ) (q u : ℝ) := q*8*(2+u)*Raffle.repairRate d 4

theorem envelopes [Fintype I] [DecidableEq I] [DecidableEq J] [DecidableEq α]
    (sub : ∀ c ∈ Z,U c ⊆ X) (cov : ∀ j ∈ T,∃ c ∈ Z,j ∈ D c)
    (data : ∀ c ∈ Z,∃ f g h : I → ℝ,∀ j ∈ D c,
      A₀ j ⊆ U c ∧ hull f g h (U c) (A₀ j) ⊆ G j ∧ w/q ≤ (A₀ j).card)
    (b : X.card ≤ 2^p) (a : 0 ≤ u) (e : 0 < q) (y : 0 < w)
    (cost : (p+1:ℝ)*(∑ c ∈ Z,((U c).card:ℝ)) ≤ exp u*X.card)
    (dim : 4 ≤ d) (hi : ∀ j ∈ T,Strict P (G j)) :
    Raffle.Linear G T w (stripRate d q u*X.card) := by
  rw [stripRate,mul_assoc _ (Raffle.repairRate ..)]
  apply TimeGrid.increase _ (by positivity)
  apply strips (α:=ℝ) (β:=ℝ) (γ:=ℝ) sub cov _ b a (by positivity) cost dim hi
  intro c m
  obtain ⟨f,g,h,t⟩ := data c m
  refine ⟨f,g,h,fun j => hull f g h (U c) (A₀ j),fun j l => ?_⟩
  obtain ⟨s,k,r⟩ := t j l
  refine ⟨hull_strip ..,k,le_trans ?_ (r.trans (Nat.cast_le.mpr (card_le_card (hull_sub f g h s))))⟩
  exact le_of_eq (by field_simp)

end
end EpsNets3D.Transversals.Octant
