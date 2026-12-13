module

public import EpsNetsAnalysis.Transversals.Dual.Reduce
public import EpsNetsAnalysis.TwoB.BucketNet

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

variable {l h : ℝ} {s : ℕ}

def Portion (l : ℝ) (F : Ell) := l*F.b ≤ F.a ∧ F.a ≤ 2*l*F.b

theorem index {F : Ell} (low : l*F.b ≤ F.a) (high : F.a ≤ 2^(s+1)*l*F.b) :
    ∃ d : Fin (s+1), Portion (2^d.val*l) F := by
  induction s with
  | zero => exact ⟨0,by simpa [Portion] using And.intro low high⟩
  | succ s ih =>
    rcases le_total F.a (2^(s+1)*l*F.b) with c|c
    · obtain ⟨d,w⟩ := ih c
      exact ⟨d.castSucc,w⟩
    · exact ⟨Fin.last _,c,by rw [pow_succ' (2:ℝ) (s+1)] at high; simpa [mul_assoc] using high⟩

theorem remote (p : X → Pt) : ∃ H : Ell, Normal H ∧ ∀ x c, ¬ hit c H (p x) := by
  let Y := insert (0:ℝ) (univ.image fun x => (p x).1)
  let y := Y.max' (insert_nonempty ..)
  refine ⟨⟨y+2,0,1,1,one_pos,one_pos⟩,⟨le_rfl,by norm_num⟩,?_⟩
  intro x c
  have h : (p x).1 ≤ y := le_max' Y _
    (mem_insert_of_mem (mem_image_of_mem (fun i => (p i).1) (mem_univ x)))
  have q : 1 < ((p x).1-(y+2))^2 + (p x).2^2 := by nlinarith [sq_nonneg (p x).2]
  cases c <;> simp [hit,radialSq] <;> linarith

def portionTable (l : ℝ) (E : V → Ell) (p : X → Pt) (c : V → Bool) (i : V) (x : X) :=
  Portion l (E i) ∧ hit (c i) (E i) (p x)

theorem portion_model (hl : 0 < l) (E : V → Ell) (p : X → Pt) (c : V → Bool) :
    ∃ F q, Model (portionTable l E p c) univ F q := by
  let q := rescale l ∘ p
  obtain ⟨H,o,g⟩ := remote q
  let G := fun i => if Portion l (E i) then rescaleE l hl (E i) else H
  have n (i) : Normal (G i) := by
    unfold G
    split
    next e =>
      change (E i).b ≤ (E i).a/l ∧ (E i).a/l ≤ 2*(E i).b
      exact ⟨(le_div_iff₀ hl).mpr (by linarith [e.1]),(div_le_iff₀ hl).mpr (by linarith [e.2])⟩
    exact o
  have e : portionTable l E p c = fun i x => hit (c i) (G i) (q x) := by
    funext i x
    by_cases w : Portion l (E i)
    · simp [portionTable,G,w,q,rescale_hit]
    simp [portionTable,G,w,g]
  rw [e]
  exact strict_model q G c n _

end
end EpsNets3D.Transversals.Dual
