module

public import EpsNetsAnalysis.Transversals.Treetop.Build
public import EpsNetsAnalysis.Transversals.NoSimplex.Main

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


open Polyhedral
variable {I : Type} [Fintype I] {V : I → Vec} {s : Finset I}

/-- 用通常的四维坐标直接检验极大真支撑面。 -/
def linear5 (p : Vec) : Form Vec5 where
  toFun c := form4 c p
  map_add' x y := by simp [form4];ring
  map_smul' a x := by simp [form4];ring

def params (x : NoSimplex.Eqn 4) : Vec5 := ![x.1,x.2 0,x.2 1,x.2 2,x.2 3]

theorem value5 (x : NoSimplex.Eqn 4) (v : Vec) :
    linear5 v (params x) = NoSimplex.cost v x := by
  simp [linear5,params,form4,NoSimplex.cost,Fin.sum_univ_four];ring

theorem onto5 (c : Vec5) : ∃ x, params x = c := by
  refine ⟨(c 0,![c 1,c 2,c 3,c 4]),?_⟩
  funext i
  fin_cases i <;> rfl

omit [Fintype I] in
theorem proper5 (V : I → Vec) (s : Finset I) :
    NoSimplex.Support V s ↔ ProperFace (linear5 ∘ V) s := by
  constructor
  · rintro ⟨e,x,a⟩
    refine ⟨e,params x,fun i => ?_,fun i => ?_⟩
    · rw [Function.comp_apply,value5];exact (a i).1
    rw [Function.comp_apply,value5];exact (a i).2
  rintro ⟨e,c,t⟩
  obtain ⟨x,rfl⟩ := onto5 c
  refine ⟨e,x,fun i => ?_⟩
  rw [← value5]
  exact ⟨t.nonneg i,t.hit i⟩

theorem spans_full (h : Inscribed V) : Full (linear5 ∘ V) := by
  obtain ⟨f⟩ : Nonempty (Fin 5 ↪ I) :=
    Function.Embedding.nonempty_of_card_le (by rw [Fintype.card_fin];exact h.1)
  intro c e
  exact h.2.2.2.2 f f.injective c (fun i => e (f i))

theorem at_most (h : Inscribed V) (t : ProperFace (linear5 ∘ V) s) : s.card ≤ 4 := by
  by_contra! u
  obtain ⟨f⟩ : Nonempty (Fin 5 ↪ s) := Function.Embedding.nonempty_of_card_le
    (by rw [Fintype.card_fin,Fintype.card_coe];exact u)
  obtain ⟨e,c,a⟩ := t
  have z : c=0 := h.2.2.2.2 (Subtype.val ∘ f) (Subtype.val_injective.comp f.injective)
    c (fun i => a.zero (f i).property)
  exact (proper_iff (spans_full h) a).mpr e z

theorem side_iff (h : Inscribed V) (s : Finset I) :
    NoSimplex.Side V s ↔ Facet4 V s := by
  have e : NoSimplex.Side V s ↔ MaxFace (linear5 ∘ V) s := by
    simp only [NoSimplex.Side,MaxFace,proper5]
  rw [e]
  constructor
  · intro m
    obtain ⟨c,w⟩ := (facet_iff (spans_full h)).mpr m
    have z : 5 ≤ s.card+1 := by simpa [Vec5] using w.size
    exact ⟨le_antisymm (at_most h m.1) (by omega),c,w.proper,
      fun _ l => w.toTouch.zero l,fun _ l => w.toTouch.strict l⟩
  rintro ⟨d,c,n,g,b⟩
  have a : Touch (linear5 ∘ V) s c := by
    constructor
    · intro i
      by_cases l : i ∈ s
      · exact (g i l).ge
      exact (b i l).le
    intro i
    exact ⟨fun w => Classical.byContradiction fun l => (b i l).ne' w,g i⟩
  refine ⟨⟨(proper_iff (spans_full h) a).mp n,c,a⟩,fun u hu l => ?_⟩
  exact eq_of_subset_of_card_le l ((at_most h hu).trans_eq d.symm)

end Levels

end
end EpsNets3D.Transversals.Treetop
