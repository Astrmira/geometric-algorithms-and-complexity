module

public import EpsNetsAnalysis.Transversals.Shell.Tiers
public import EpsNetsAnalysis.Transversals.Pockets.Selection

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {R Q P₀ : ℕ}


def Span (X S A : Finset I) (Y g : I → ℝ) (b : ℕ) (ξ : ℤ) (a : ℝ) :=
  ∀ x ∈ X,(∃ p ∈ A,g x ≤ g p) → (∃ p ∈ A,g p ≤ g x) →
    a < Y x → Y x-a ≤ size b ξ (g x) → x ∈ S

theorem Span.shrink {V : Finset I} (h : Span X S A Y g b ξ a) (d : V ⊆ A) :
    Span X S V Y g b ξ a := by
  rintro x r ⟨p,m,u⟩ ⟨q,n,v⟩
  exact h x r ⟨p,d m,u⟩ ⟨q,d n,v⟩

def finish (b : ℕ) (l : ℤ) (f : I → ℕ) (A : Finset I) := deep b l (A.sup f)

theorem finish_le (b : ℕ) (l : ℤ) (f : I → ℕ) (A : Finset I) : finish b l f A ≤ l := by
  have := stretch b (A.sup f)
  unfold finish deep
  omega

theorem remains (h : A.Nonempty)
    (v : ∀ p ∈ A,room X Y σ (deep b l (f p)) a m) :
    room X Y σ (finish b l f A) a m := by
  obtain ⟨p,r,s⟩ := exists_max_image A f h
  apply (v p r).up
  have k := growing b (show A.sup f ≤ f p from Finset.sup_le s)
  unfold finish deep
  omega

theorem near (e : 0 < b) (u : q ∈ block X Y σ (finish b (index b ξ t) f A) a)
    (r : p ∈ A) (h : Interior X S Y g b ξ t a (f p) p) :
    16*|a-Y q| ≤ size b ξ (g p) := by
  apply close_by (σ:=σ) e le_rfl (wide h.time)
  apply nested _ (member.mp u).2.symm
  have := growing b (Finset.le_sup (f:=f) r)
  unfold finish deep
  omega

/-- 早段的三坐标包络可放大到同组的其他点，共用一个备用纵坐标。 -/
theorem envelope {U : Finset I} (e : 0 < b)
    (u : q ∈ block X Y σ (finish b (index b ξ t) f A) a)
    (h : ∀ p ∈ A,Interior X S Y g b ξ t a (f p) p)
    (v : Span X S A Y g b ξ a) (r : U ⊆ X) :
    Octant.hull g (fun p => -Y p) (fun p => score b (g p) (Y p) (Y q)) U A ⊆ S := by
  intro x m
  obtain ⟨c,s,t₀,⟨y,k,d⟩,⟨z,l,w⟩⟩ := mem_filter.mp m
  apply v _ (r c) s t₀ ((h _ k).above.trans_le (neg_le_neg_iff.mp d))
  apply safe (z:=Y q)
  · exact (mul_le_mul_of_nonneg_left w (by norm_num : (0:ℝ) ≤ 8)).trans
      (small_score (h z l).spare (near e u l (h _ l)))
  obtain ⟨i,j,o⟩ := s
  exact (near e u j (h _ j)).trans (decreasing _ _ o)

end
end EpsNets3D.Transversals.Shell
