module

public import EpsNetsAnalysis.Transversals.Dual.Portions
public import EpsNetsAnalysis.Transversals.Dual.Height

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

def cost (s : ℕ) (t : ℝ) := ((s:ℝ)+1)^2 * capacity * (logInv t+20:ℕ) * t

theorem bucket_masks [Nonempty V] (E : V → Ell) (p : X → Pt) (c : V → Bool)
    (hl : 0 < l) (w : ∀ i, l*(E i).b ≤ (E i).a ∧ (E i).a ≤ 2^(s+1)*l*(E i).b)
    (y : 1 ≤ t) (n : Fintype.card V ≤ Shallow.batch 4 t) :
    ∃ T, Tickets (fun i x => hit (c i) (E i) (p x)) (Fintype.card V/(5*t)) T ∧
      (T.card:ℝ) ≤ cost s t := by
  let M (d : Fin (s+1)) := portionTable (2^d.val*l) E p c
  have e (i : V) (x : X) : hit (c i) (E i) (p x) ↔ ∃ d, M d i x := by
    obtain ⟨d,u⟩ := index (w i).1 (w i).2
    exact ⟨fun a => ⟨d,u,a⟩,fun ⟨_,b⟩ => b.2⟩
  have b (d : Fin (s+1)) : ∃ T, Tickets (M d)
      ((Fintype.card V:ℝ)/(5*t)/Fintype.card (Fin (s+1))) T ∧
        (T.card:ℝ) ≤ capacity*(logInv t+20:ℕ)*(t*(s+1:ℝ)) := by
    obtain ⟨F,q,g⟩ := portion_model (show 0 < 2^d.val*l by positivity) E p c
    rw [Fintype.card_fin,Nat.cast_add,Nat.cast_one,div_div, mul_assoc 5 t]
    have z : 0 < t := by linarith
    exact masks g (by have := height y;omega) (by omega) (fee_log t) (by positivity)
  obtain ⟨T,g,z⟩ := combine_masks M e b
  refine ⟨T,g,z.trans_eq ?_⟩
  rw [Fintype.card_fin,Nat.cast_add,Nat.cast_one,cost]
  ring

theorem finite_dual [Nonempty V] (E : V → Ell) (p : X → Pt) (c : V → Bool)
    (hl : 0 < l) (w : ∀ i, l*(E i).b ≤ (E i).a ∧ (E i).a ≤ 2^(s+1)*l*(E i).b)
    (y : 1 ≤ t) :
    ∃ T, Tickets (fun i x => hit (c i) (E i) (p x)) (Fintype.card V/t) T ∧
      (T.card:ℝ) ≤ cost s t := by
  choose u a g using fun i => strict_dilation p (E i) (c i)
  obtain ⟨v,f⟩ := reduce_table g y
  have : NeZero (Shallow.batch 4 t) := ⟨by have := Shallow.batch_big 4 y;omega⟩
  obtain ⟨T,b,d⟩ := bucket_masks (E ∘ v) p (c ∘ v) hl (fun i => w (v i)) y
    (by rw [Fintype.card_fin])
  refine ⟨T.image v,fun x z => ?_,(Nat.cast_le.mpr card_image_le).trans d⟩
  rw [Fintype.card_fin] at b
  obtain ⟨i,e,r⟩ := b x (f x z)
  exact ⟨v i,mem_image_of_mem _ e,r⟩

end
end EpsNets3D.Transversals.Dual
