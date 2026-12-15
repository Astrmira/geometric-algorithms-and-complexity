module

public import EpsNetsAnalysis.Transversals.Remaining.Clause

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {C V : Type} (G : Reduction C V) {A : Finset (Node C)}

def Codes (A : Finset (Node C)) (x : V → Bool) :=
  ∀ o b, state o b ∈ A ↔ x (G.tag o) = b

def chooseNode (x : V → Bool) (j : C → Fin 3) : Slot C → Node C
  | .inl o => state o (x (G.tag o))
  | .inr c => lit (c,j c)

theorem backs (x : V → Bool) (j : C → Fin 3) (q : Slot C) :
    slot (chooseNode G x j q) = q := by cases q <;> rfl

variable [Fintype C]

theorem slot_size : Fintype.card (Slot C) = 4*Fintype.card C := by
  simp [Slot,Occ]; omega

theorem from_truth (x : V → Bool) (s : Satisfies G x) :
    ∃ J, Independent G J ∧ J.card = 4*Fintype.card C ∧ Codes G J x := by
  choose j l using s
  let f := chooseNode G x j
  let J := univ.image f
  have inv (p) (m : p ∈ J) : f (slot p) = p := by
    obtain ⟨q,_,rfl⟩ := mem_image.mp m
    rw [show slot (f q) = q from backs G x j q]
  have bits : Codes G J x := by
    intro o b
    constructor
    · intro h
      have g : state o (x (G.tag o)) = state o b := inv _ h
      simpa [state] using g
    · intro h
      exact mem_image.mpr ⟨.inl o,mem_univ _,by change state o _ = _; rw [h]⟩
  have inj : Function.Injective f := Function.LeftInverse.injective
    (show Function.LeftInverse slot f from backs G x j)
  refine ⟨J,⟨?_,?_,?_⟩,?_,bits⟩
  · intro p u q v e
    exact (inv _ u).symm.trans ((congrArg f e).trans (inv _ v))
  · intro o a b
    have t := (bits _ _).mp b
    rw [G.order.stays,(bits _ _).mp a] at t
    contradiction
  · rintro ⟨c,i⟩ m h
    have w : lit (c,j c) = lit (c,i) := inv _ m
    have a : j c = i := by simpa [lit] using w
    subst i
    exact l c ((bits _ _).mp h)
  · unfold J; rw [card_image_of_injective _ inj,card_univ,slot_size]

theorem full (h : Independent G A) (e : A.card = 4*Fintype.card C) (q : Slot C) :
    ∃ p ∈ A, slot p = q := by
  have all : A.image slot = univ := eq_univ_of_card _
    (by rw [card_image_of_injOn h.inj,e,slot_size])
  exact mem_image.mp (all.symm ▸ mem_univ q : q ∈ A.image slot)

theorem pair_full (h : Independent G A) (e : A.card = 4*Fintype.card C) (o : Occ C) :
    state o false ∈ A ∨ state o true ∈ A := by
  obtain ⟨p,m,b⟩ := full G h e (.inl o)
  rcases p with ⟨i,t⟩|i
  · have : i = o := Sum.inl.inj b
    subst i
    cases t
    · exact Or.inl m
    · exact Or.inr m
  · cases b

theorem to_truth (h : Independent G A) (e : A.card = 4*Fintype.card C) :
    ∃ x, Satisfies G x ∧ Codes G A x := by
  let absent := fun v => ∃ i, G.tag i = v ∧ state i false ∈ A
  let x := fun v => if absent v then false else true
  have step (o) (a : state o false ∈ A) : state (G.order.perm o) false ∈ A :=
    (pair_full G h e _).resolve_right (h.cycle o a)
  have neg (o) : absent (G.tag o) ↔ state o false ∈ A := by
    refine ⟨?_,fun a => ⟨o,rfl,a⟩⟩
    rintro ⟨i,eq,f⟩
    obtain ⟨k,hk⟩ := G.order.reaches i o eq
    exact hk ▸ orbit (σ:=G.order.perm) (fun z => state z false ∈ A) step i f k
  have bits : Codes G A x := by
    intro o b
    have ne : state o false ∈ A → state o true ∉ A := by
      intro u v
      have w : state o false = state o true := h.inj u v rfl
      simp [state] at w
    have all := pair_full G h e o
    cases b <;> simp [x,neg]; tauto
  refine ⟨x,?_,bits⟩
  intro c
  obtain ⟨p,m,b⟩ := full G h e (.inr c)
  rcases p with p|⟨d,j⟩
  · cases b
  · have w : d = c := Sum.inr.inj b
    subst d
    exact ⟨j,fun z => h.link _ m ((bits _ _).mpr z)⟩

end
end EpsNets3D.Transversals.CheckRows
