module

public import EpsNetsAnalysis.Transversals.Shell.Span

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

def lower (A : Finset I) (f : I → ℕ) (p : I) := ∃ q ∈ A,f q+2 ≤ f p

def higher (A : Finset I) (f : I → ℕ) (p : I) := ∃ q ∈ A,f p+2 ≤ f q

def middle (A : Finset I) (f : I → ℕ) (p : I) := lower A f p ∧ higher A f p

theorem edge_count (h : U ⊆ A) (k : ∀ p ∈ U,¬middle A f p) :
    ((U.image f).card:ℝ) ≤ 4 := by
  let V := U.filter fun p => ¬lower A f p
  let W := U.filter fun p => ¬higher A f p
  have s : U.image f ⊆ V.image f ∪ W.image f := by
    intro i t
    obtain ⟨p,n,rfl⟩ := mem_image.mp t
    by_cases u : lower A f p
    · exact mem_union_right _ (mem_image_of_mem _ (mem_filter.mpr ⟨n,fun r => k _ n ⟨u,r⟩⟩))
    exact mem_union_left _ (mem_image_of_mem _ (mem_filter.mpr ⟨n,u⟩))
  have inj : Function.Injective (fun i : ℕ => (i:ℤ)) := fun _ _ e => Int.ofNat_inj.mp e
  have l : (V.image f).card ≤ 2 := by
    apply Drops.short (inj.injOn)
    intro i x j y
    obtain ⟨p,u,rfl⟩ := mem_image.mp x
    obtain ⟨q,v,rfl⟩ := mem_image.mp y
    have d : ¬ f p+2 ≤ f q := fun r => (mem_filter.mp v).2 ⟨p,h (mem_filter.mp u).1,r⟩
    omega
  have r : (W.image f).card ≤ 2 := by
    apply Drops.short (inj.injOn)
    intro i x j y
    obtain ⟨p,u,rfl⟩ := mem_image.mp x
    obtain ⟨q,v,rfl⟩ := mem_image.mp y
    have d : ¬ f p+2 ≤ f q := fun r => (mem_filter.mp u).2 ⟨q,h (mem_filter.mp v).1,r⟩
    omega
  exact_mod_cast (card_le_card s).trans ((card_union_le ..).trans (Nat.add_le_add l r))

theorem prior (u : ShortWindows.time t x i) (e : i+2 ≤ j) (r : Wide t j z) : x ≤ z := by
  have f := pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) e
  rw [pow_succ] at f
  linarith only [u.2,f,r.1,show 0 ≤ (2:ℝ)^(i+1) by positivity]

theorem after (r : Wide t i z) (e : i+2 ≤ j) (u : ShortWindows.time t x j) : z ≤ x := by
  have f := pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) e
  rw [pow_add] at f
  linarith only [u.1,f,r.2,show 0 ≤ (2:ℝ)^i by positivity]

theorem inner (v : Span X S A Y g b ξ a)
    (h : ∀ q ∈ A,q ∈ X ∧ ShortWindows.time t (g q) (f q))
    (e : p ∈ A) (r : middle A f p) (l : a < Y p)
    (w : 16*(Y p-a) ≤ size b ξ (g p)) : Interior X S Y g b ξ t a (f p) p := by
  obtain ⟨⟨i,u,d⟩,⟨j,n,y⟩⟩ := r
  exact ⟨(h _ e).1,(h _ e).2,l,w,fun x k z => v x k
    ⟨j,n,after z y (h _ n).2⟩ ⟨i,u,prior (h _ u).2 d z⟩⟩

end
end EpsNets3D.Transversals.PowerSlice
