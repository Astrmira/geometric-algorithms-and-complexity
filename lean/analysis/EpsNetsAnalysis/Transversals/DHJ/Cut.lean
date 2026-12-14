module

public import EpsNetsAnalysis.Transversals.DHJ.Remove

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


def Little {A : Type} [Fintype A] [Nonempty A] (F : Pool A) :=
  ∀ u : ℝ,0 < u → Level F u

theorem small_error {n : ℝ} (w : 0 < n) (p : 0 < ε) (q : 0 < θ) :
    ∃ r : ℝ,0 < r ∧ 2*r*n < ε ∧ 2*r < θ := by
  obtain ⟨r,a,l⟩ := exists_between (lt_min (by positivity : 0 < ε/(2*n))
    (by positivity : 0 < θ/2))
  exact ⟨r,a,by linarith only [(lt_div_iff₀ (by positivity : 0 < 2*n)).mp (lt_min_iff.mp l).1],by linarith only [(lt_min_iff.mp l).2]⟩

variable [Fintype A] [Nonempty A]

theorem masked (m : Lines A) (q : Closed F) (c : Capped F)
    (p : 0 < γ) (h : Level F (γ/2)) (a : A) : Little (Cut a γ F) := by
  intro ε b
  by_contra v
  obtain ⟨δ,d,t⟩ := sharp (c.cut p.le) v
  obtain ⟨I,i,g⟩ := h
  obtain ⟨X,k,θ,u,l⟩ := (m.dense I).common (by positivity : 0 < ε/2)
  have n := size_pos (X → Option A)
  obtain ⟨r,s,f,y⟩ := small_error n (by positivity : 0 < ε/2)
    (by positivity : 0 < γ/2/size (X → Option A)*θ)
  obtain ⟨Y,j,_,⟨g₀,D,h₀,e,rfl⟩,w,o,z⟩ := t.rows q.cut X s
  have j₀ (x : X → A) : ε/2 ≤ den (fun v => D (join (some ∘ x) v)) := by
    have v₀ := z (some ∘ x)
    apply le_trans _ (av_le (fun v : Y → Option A => gate_bound
      (S:=D) (f:=fun y => g₀ y-γ) (fun u => (sub_le_self _ p.le).trans (c h₀ u))
        (join (some ∘ x) v)))
    linarith only [d,v₀,f]
  have b₀ : ε/2 ≤ av (fun v : Y → Option A => den (fun x : X → A =>
      D (join (some ∘ x) v))) := by
    unfold den
    rw [swap]
    exact av_lower j₀
  obtain ⟨E,b₁⟩ := l (fun x v => D (join (some ∘ x) v)) b₀
  have b₂ : θ ≤ den (region E D) := by
    apply b₁.trans
    apply av_le
    intro v
    by_cases r₀ : ∀ x,D (join (some ∘ E.read x) v)
    · rw [yes r₀,yes (show region E D v from e.expand E v r₀)]
    rw [no r₀]
    exact flag_nn _
  have b₃ := removed p q h₀ g e E w
  linarith only [b₃,o,y,mul_le_mul_of_nonneg_left b₂
    (show 0 ≤ γ/2/size (X → Option A) by positivity)]

end
end EpsNets3D.Transversals.DHJ
