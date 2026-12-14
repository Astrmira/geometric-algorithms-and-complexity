module

public import EpsNetsAnalysis.Transversals.Pockets.Bound
public import EpsNetsAnalysis.Transversals.Octant.Hull
public import EpsNetsAnalysis.Transversals.Occurrences.Groups

@[expose] public section

namespace EpsNets3D.Transversals.Pockets
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} {X : Finset I} {T : Finset J}
  {B V W : J → Finset I} {q : J → ℕ} {m : ℕ → ℕ}
  {R Q : ℕ} {x : I} {j k : J}


variable [DecidableEq I] {z : ℕ × Finset I} {u : ℕ}

open Shallow Real

variable [Fintype I] [DecidableEq J] {d p : ℕ} {P : I → Test d} {G A₀ : J → Finset I}
  {w l H : ℝ}

theorem net (a : Chain T B) (c : Chain T V) (s : ∀ j ∈ T,(B j).card < R*m (q j))
    (v : ∀ j ∈ T,m (q j) ≤ (V j).card) (b : ∀ j ∈ T,V j ⊆ B j)
    (g : ∀ j ∈ T,q j < Q) (d₀ : ∀ j ∈ T,B j ⊆ X)
    (e : ∀ j ∈ T,0 < m (q j)) (k : ∀ j ∈ T,A₀ j ⊆ B j)
    (cover : ∀ x : I,∃ f g h : I → ℝ,∀ j ∈ T,x ∈ V j →
      ∀ U ⊆ X,Octant.hull f g h U (A₀ j) ⊆ G j)
    (size : X.card ≤ 2^p) (t : 0 ≤ H) (r : 0 < w) (y : 0 < l)
    (cost : (p+1:ℝ)*(Q*R:ℝ) ≤ exp H) (dim : 4 ≤ d)
    (hi : ∀ j ∈ T,Strict P (G j)) (heavy : ∀ j ∈ T,l/w ≤ (A₀ j).card) :
    Raffle.Linear G T l (Octant.stripRate d w H*X.card) := by
  obtain ⟨W,u⟩ := select T V q
  apply Octant.envelopes (A₀:=A₀) (Z:=T.image (tag q W))
    (U:=base T B q W) (D:=Occurrences.assigned T (tag q W))
    (fun _ _ => sub d₀) _ _ size t r y _ dim hi
  · intro j t
    exact ⟨_,mem_image_of_mem (tag q W) t,Occurrences.member.mpr ⟨t,rfl⟩⟩
  · intro z h
    obtain ⟨j,n,rfl⟩ := mem_image.mp h
    obtain ⟨k₀,h₀,_,o⟩ := u.certified j n
    obtain ⟨x,hx⟩ := card_pos.mp ((e k₀ h₀).trans_le (v _ h₀))
    rw [o] at hx
    obtain ⟨f,g₀,h₁,s₁⟩ := cover x
    refine ⟨f,g₀,h₁,fun i r₁ => ?_⟩
    obtain ⟨p₁,m₁⟩ := Occurrences.member.mp r₁
    have w₁ : W i=W j := congrArg Prod.snd m₁
    have a₁ := (k i p₁).trans (own (W:=W) (q:=q) p₁)
    rw [m₁] at a₁
    exact ⟨a₁,s₁ i p₁ (u.sub _ p₁ (w₁.symm ▸ hx)) _ (sub d₀),heavy i p₁⟩
  have z := mul_le_mul_of_nonneg_left (total u c a v b s g d₀)
    (show (0:ℝ) ≤ p+1 by positivity)
  rw [←mul_assoc] at z
  exact z.trans (mul_le_mul_of_nonneg_right cost (Nat.cast_nonneg _))

end
end EpsNets3D.Transversals.Pockets
