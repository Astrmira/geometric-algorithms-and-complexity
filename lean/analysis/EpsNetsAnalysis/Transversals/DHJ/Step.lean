module

public import EpsNetsAnalysis.Transversals.DHJ.Rich

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable {F : Pool (Option A)} {a : A} {γ : ℝ}
  {S : (I → Option A) → Prop} {f : (I → Option A) → ℝ}


variable [Fintype A] [Nonempty A]

theorem shadow_avg [Fintype I] [Fintype Y] [Nonempty Y] (v : 0 < θ)
    {R : Y → (I → Option A) → Prop} (g : den (fun x : I → Option A => ¬Active x) < 1/2)
    (u : ∀ x,Active x → θ ≤ den (fun y => shadow (R y) x)) :
    θ/2 ≤ av (fun y => den (shadow (R y))) := by
  have h : ∀ x : I → Option A,θ-θ*flag (¬Active x) ≤ den (fun y => shadow (R y) x) := by
    intro x
    by_cases t : Active x
    · simpa [t] using u x t
    simpa [t] using den_nn (fun y => shadow (R y) x)
  unfold den
  rw [swap]
  apply le_trans _ (av_le h)
  unfold den at g
  rw [av,Law.avg_sub,Law.avg_const,Law.avg_mul]
  unfold av at g
  linarith only [mul_le_mul_of_nonneg_left g.le v.le]

theorem impossible (m : Lines A) (p : 0 < δ) (s : Sharp (Vacant (Option A) 0) δ) :
    False := by
  obtain ⟨I,i,θ,v,b⟩ := fibres m (by positivity : 0 < δ/2)
  let r := min (1/2) (δ*θ/10)
  have t : 0 < r := lt_min (by norm_num) (by positivity)
  obtain ⟨M,k,g,h⟩ := narrow m p s t
  obtain ⟨Y,j,R,f,u,w⟩ := rich b p s t M
  have m₀ := shadow_avg v (R:=R) (g.trans_le (min_le_left _ _)) w
  have m₁ : δ-r ≤ av (fun y => den (R y)) := by
    unfold den
    rw [swap]
    exact av_lower u
  have a := av_upper (fun y => h (R y) (f y))
  rw [av,Law.avg_add,Law.avg_mul] at a
  unfold av at m₀ m₁
  have l : r ≤ δ*θ/10 := min_le_right _ _
  linarith only [m₁,a,mul_le_mul_of_nonneg_left m₀ p.le,l,mul_pos p v]

theorem Lines.next (h : Lines A) : Lines (Option A) := by
  intro ε v
  have e : Level (Vacant (Option A) 0) (ε/2) := by
    by_contra t
    obtain ⟨δ,p,s⟩ := sharp (under _ le_rfl) t
    exact impossible h (lt_of_lt_of_le (by positivity) p) s
  obtain ⟨I,i,g⟩ := e
  refine ⟨I,i,fun S t f => ?_⟩
  have r := g _ ⟨S,f,rfl⟩
  simp only [sub_zero] at r
  unfold den at t
  linarith only [v,t,r]

end
end EpsNets3D.Transversals.DHJ
