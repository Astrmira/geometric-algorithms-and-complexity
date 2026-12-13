module

public import EpsNetsAnalysis.Transversals.Dual.Combine
public import EpsNetsAnalysis.TwoB.ChartOpen

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

abbrev Codes := Turn × Paint

def curtain (E : V → Ell) (j : V → ℤ) (p : X → Pt) (d : Codes) :=
  selected d.2 (turnE d.1 ∘ E) j (turnP d.1 ∘ p)

theorem code_exists : Nonempty Codes := by
  have o : Offset := ⟨0,mem_Icc.mpr (by norm_num)⟩
  exact ⟨(false,false,false),0,0,o,o⟩

omit [Fintype X] in
theorem c_iff (h : Model U univ E p) (w : ∀ i, InScale (E i) (j i)) (i : V) (x : X) :
    U i x ↔ ∃ d, curtain E j p d i x := by
  constructor
  · intro a
    have e := h.yes i (mem_univ _) x a
    obtain ⟨u,g⟩ := sector_cover e
    obtain ⟨d,b⟩ := paint (turned (h.norm _ (mem_univ _)) (w i) u) g (by rwa [turn_sq])
    exact ⟨(u,d),b⟩
  · rintro ⟨d,b⟩
    have f : radialSq (turnE d.1 (E i)) (turnP d.1 (p x)) < 1 := b.2
    rw [turn_sq] at f
    by_contra e
    exact (h.no i (mem_univ _) x e).not_ge f.le

theorem c_simple (h : Model U univ E p) (w : ∀ i, InScale (E i) (j i))
    (q : 4*Fintype.card V+1 ≤ ack L 3) (d : Codes) :
    Thin.Simple (curtain E j p d) (fee (104*(L+1))) := by
  apply selected_simple _
    (fun i => turned (h.norm _ (mem_univ _)) (w i) d.1) (p := turnP d.1 ∘ p)
    (h.ordered ⟨0,0,0,0,0,d.1⟩) _ q
  intro i x
  simp only [Function.comp_apply,turn_sq]
  by_cases e : U i x
  · exact (h.yes i (mem_univ _) x e).ne
  exact (h.no i (mem_univ _) x e).ne'

def capacity : ℝ := 5*2^86*(Fintype.card Codes : ℝ)^2

theorem masks [Nonempty V] (h : Model U univ E p) (q : 4*Fintype.card V+1 ≤ ack L 3)
    (a : 0 < m) (g : (fee (104*(L+1)):ℝ) ≤ Real.exp m) (y : 0 < t) :
    ∃ T, Tickets U (Fintype.card V/(5*t)) T ∧ (T.card:ℝ) ≤ capacity*m*t := by
  have := code_exists
  choose j w using fun i => scale_exists (E i)
  have c : (0:ℝ) < Fintype.card Codes := by exact_mod_cast Fintype.card_pos
  have v : (0:ℝ) < Fintype.card V := by positivity
  obtain ⟨T,f,z⟩ := combine_masks (curtain E j p) (r := (Fintype.card V:ℝ)/(5*t))
    (c_iff h w) (fun d => ticket_bound (c_simple h w q d) a g (by positivity))
  refine ⟨T,f,z.trans (le_of_eq ?_)⟩
  unfold capacity
  field_simp

end
end EpsNets3D.Transversals.Dual
