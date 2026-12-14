module

public import EpsNetsAnalysis.Transversals.PowerSlice.Prefix
public import EpsNetsAnalysis.Transversals.PowerSlice.Unit

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}


variable {V : I → ℝ} {r s : Branch b}

theorem nearby (u : 0 < τ) (e : 0 < w) (v : Chart X S A V Y g τ b r s t a ξ)
    (l : ∀ p ∈ A,localPart X g t p) (h : (2:ℝ)^i/w ≤ A.card) :
    ∃ z,Dense (cell X g τ z) S Y V r (2^i/(w*capacity τ)) := by
  have c := width_pos τ
  have b := zero_lt_one.trans_le c
  by_cases m : ∀ x ∈ X,t < g x
  · refine ⟨none,v.supports (filter_subset ..) (fun _ d => m _ (mem_filter.mp d).1),
      A,fun _ d => mem_filter.mpr ⟨(v.mark _ d).1,.inl rfl⟩,?_,fun _ d => (v.mark _ d).2.2.1⟩
    exact (div_le_div_of_nonneg_left (by positivity) e
      (le_mul_of_one_le_right e.le c)).trans h
  have q := bins (A:=A) (g:=g) (t:=t) u
    (fun p d => ⟨(v.mark _ d).2.1,(l p d).resolve_left m⟩)
  obtain ⟨p,k,f⟩ := Occurrences.largest e (by positivity) b q h
  refine ⟨some (bin τ (g p)),v.supports (filter_subset ..) ?_,_,?_,f,?_⟩
  · intro x d
    obtain h|h := (mem_filter.mp d).2
    · contradiction
    exact unit u (v.mark _ k).2.1 (Option.some.inj h).symm
  · intro x d
    obtain ⟨a,c⟩ := Cross.mem.mp d
    exact mem_filter.mpr ⟨(v.mark _ a).1,.inr (congrArg some c)⟩
  exact fun _ d => (v.mark _ (Cross.mem.mp d).1).2.2.1

end
end EpsNets3D.Transversals.PowerSlice
