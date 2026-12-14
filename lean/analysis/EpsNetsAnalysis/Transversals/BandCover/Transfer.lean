module

public import EpsNetsAnalysis.Transversals.BandCover.Actual
public import EpsNetsAnalysis.Transversals.BandCover.Costs

@[expose] public section

namespace EpsNets3D.Transversals.BandCover
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β : Type} {S : J → Finset I} {A Y : Finset J}
  {X : Finset I} {i j n k s r N L D : ℕ} {M C w h q : ℝ}


variable {R : J → α → Prop} {T : Finset α}

theorem actual (u : 0 < N) (p : 0 < r) (a : T.card=N) (R : J → α → Prop) :
    smallestStrongNet R ((r:ℝ)/N) T = optimum (traces R T) r := by
  apply le_antisymm (compare u p a R)
  obtain ⟨V,v,t⟩ := Grid.least R (by positivity : (0:ℝ) < r/N)
    (card_pos.mp (u.trans_eq a.symm))
  let U := univ.filter fun i : T => i.val ∈ V
  have s : U.image Subtype.val = V := by
    ext i
    constructor
    · intro m
      obtain ⟨x,b,rfl⟩ := mem_image.mp m
      exact (mem_filter.mp b).2
    intro m
    exact mem_image.mpr ⟨⟨i,v.1 m⟩,mem_filter.mpr ⟨mem_univ _,m⟩,rfl⟩
  have e := congrArg Finset.card s
  rw [card_image_of_injective _ Subtype.val_injective,t] at e
  apply Nat.sInf_le
  refine ⟨_,e,fun j h => ?_⟩
  rw [trace_card] at h
  obtain ⟨x,b,c⟩ := v.2 j (by rw [a,div_mul_cancel₀ _ (by positivity)];exact_mod_cast h)
  exact ⟨⟨x,v.1 b⟩,mem_filter.mpr ⟨mem_univ _,b⟩,trace_in.mpr c⟩

theorem transfer (u : 0 < N) (a : T.card=N) (R : J → α → Prop)
    (l : N < 2^L) (p : 0 ≤ M)
    (v : ∀ A : Finset J,Budget (traces R T) (band (traces R T) A) L M C) :
    M*(∑ r ∈ Icc 1 N,(smallestStrongNet R ((r:ℝ)/N) T:ℝ)) ≤ 2*C := by
  obtain ⟨A,g⟩ := finite (traces R T)
  have c : ∀ j,(traces R T j).card ≤ N := by
    intro j
    rw [trace_card]
    exact (card_filter_le ..).trans_eq a
  have h := costs g c l p (v A)
  rw [total] at h
  rw [sum_congr rfl (g := fun r => (optimum (traces R T) r:ℝ))
    (fun _ m => by rw [actual u (mem_Icc.mp m).1 a])]
  exact h

end
end EpsNets3D.Transversals.BandCover
