module

public import EpsNetsAnalysis.Transversals.DHJ.Escape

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

theorem Little.escape (t : Little F) (m : Lines A) (q : Closed F) (c : Capped F)
    (s : Finset A) : Little (Escape s F) := by
  induction s using Finset.induction_on with
  | empty =>
    intro r p
    refine ⟨Empty,inferInstance,?_⟩
    rintro _ ⟨f,B,h,v,rfl⟩
    exact av_upper fun x => by simp [DHJ.gate,p.le]
  | @insert a s _ ih =>
    intro r p
    have w : 0 < r/2 := by positivity
    obtain ⟨I,i,u⟩ := t.gate m q c a _ w
    obtain ⟨J,j,v⟩ := ih.gate m (q.escape s) (c.escape s) a _ w
    let _ : DecidableEq (I ⊕ J) := fun _ _ => Classical.propDecidable _
    refine ⟨I ⊕ J,inferInstance,?_⟩
    rintro _ ⟨f,B,h,k,rfl⟩
    let G := DHJ.gate (fun x => ¬B a x) (fun x => f x-0)
    let H := DHJ.gate (B a) (fun x => DHJ.gate (fun y => ¬∀ b ∈ s,B b y) f x-0)
    have d := u.left (Y:=J) q.cut G ⟨f,_,h,(k a).not,rfl⟩
    have l := v.right (X:=I) (Closed.cut (q.escape s)) H ⟨_,_,⟨f,B,h,k,rfl⟩,k a,rfl⟩
    have g : DHJ.gate (fun x => ¬∀ b ∈ insert a s,B b x) f=fun x => G x+H x := by
      funext x
      by_cases e : B a x <;> simp [G,H,DHJ.gate,e]
    rw [g,av,Law.avg_add]
    exact (add_le_add d l).trans (by linarith)

end
end EpsNets3D.Transversals.DHJ
