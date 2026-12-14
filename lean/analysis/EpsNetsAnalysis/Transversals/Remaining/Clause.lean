module

public import EpsNetsAnalysis.Transversals.Remaining.Rotation

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

abbrev Occ (C : Type) := C × Fin 3
abbrev Node (C : Type) := (Occ C × Bool) ⊕ Occ C
abbrev Slot (C : Type) := Occ C ⊕ C

structure Reduction (C V : Type) where
  tag : Occ C → V
  reject : Occ C → Bool
  order : Rotation tag

variable {C V : Type} (G : Reduction C V)

def state (o : Occ C) (b : Bool) : Node C := .inl (o,b)
def lit (o : Occ C) : Node C := .inr o
def slot : Node C → Slot C
  | .inl p => .inl p.1
  | .inr o => .inr o.1

def Satisfies (x : V → Bool) :=
  ∀ c : C, ∃ j, x (G.tag (c,j)) ≠ G.reject (c,j)

-- 同一出现位置的两点、同一子句的三个点各占一个槽。
-- 不同槽之间只连轮换边和通往假状态的边。
structure Independent (A : Finset (Node C)) : Prop where
  inj : Set.InjOn slot (A : Set (Node C))
  cycle : ∀ o, state o false ∈ A → state (G.order.perm o) true ∉ A
  link : ∀ o, lit o ∈ A → state o (G.reject o) ∉ A

def MaxInd (A : Finset (Node C)) :=
  Independent G A ∧ ∀ B, A ⊆ B → Independent G B → B ⊆ A

def hood : Node C → Finset (Node C)
  | .inl (o,false) => {state o false,state o true,state (G.order.perm o) true,lit o}
  | .inl (o,true) => {state o true,state o false,state (G.order.perm.symm o) false,lit o}
  | .inr o => {lit (o.1,0),lit (o.1,1),lit (o.1,2),state o (G.reject o)}

theorem hood_size (p : Node C) : (hood G p).card ≤ 4 := by
  have h (a b c d : Node C) : ({a,b,c,d} : Finset _).card ≤ 4 :=
    (card_insert_le ..).trans (Nat.succ_le_succ ((card_insert_le ..).trans
      (Nat.succ_le_succ ((card_insert_le ..).trans (by simp)))))
  rcases p with ⟨o,(_|_)⟩|o <;> exact h ..

theorem slot_in {p q : Node C} (e : slot p = slot q) : p ∈ hood G q := by
  rcases p with ⟨o,b⟩|⟨c,i⟩ <;> rcases q with ⟨u,a⟩|⟨d,j⟩ <;> simp [slot] at e
  · subst u; cases b <;> cases a <;> simp [hood,state]
  · subst d; fin_cases i <;> simp [hood,lit]

variable {A : Finset (Node C)}

theorem subset_free (h : Independent G A) {B : Finset (Node C)} (s : B ⊆ A) :
    Independent G B :=
  ⟨fun _ x _ y => h.inj (s x) (s y),fun o m t => h.cycle o (s m) (s t),
    fun o m t => h.link o (s m) (s t)⟩

theorem outside (h : Independent G A) (p : Node C) (out : p ∉ A.biUnion (hood G)) :
    Independent G (insert p A) := by
  have no (q) (m : q ∈ A) (u : p ∈ hood G q) := out (mem_biUnion.mpr ⟨q,m,u⟩)
  constructor
  · intro r hr s hs e
    rcases mem_insert.mp hr with rfl|x <;> rcases mem_insert.mp hs with rfl|y
    · rfl
    · exact (no _ y (slot_in G e)).elim
    · exact (no _ x (slot_in G e.symm)).elim
    · exact h.inj x y e
  · intro o x y
    rcases mem_insert.mp x with a|a <;> rcases mem_insert.mp y with b|b
    · subst p; simp [state] at b
    · subst p; exact no _ b (by simp [hood,state])
    · subst p; exact no _ a (by simp [hood,state])
    · exact h.cycle o a b
  · intro o x y
    rcases mem_insert.mp x with a|a <;> rcases mem_insert.mp y with b|b
    · subst p; simp [state,lit] at b
    · subst p; exact no _ b (by cases G.reject o <;> simp [hood,state,lit])
    · subst p; exact no _ a (by simp [hood,state,lit])
    · exact h.link o a b

theorem covers_all (m : MaxInd G A) (p : Node C) : p ∈ A.biUnion (hood G) := by
  by_contra out
  have h := outside G m.1 p out
  exact out (mem_biUnion.mpr ⟨p,m.2 _ (subset_insert ..) h (mem_insert_self ..),slot_in G rfl⟩)

theorem maximal_size [Fintype C] (m : MaxInd G A) : 9*Fintype.card C ≤ 4*A.card := by
  have sub : univ ⊆ A.biUnion (hood G) := fun p _ => covers_all G m p
  have v := (card_le_card sub).trans card_biUnion_le
  have a := v.trans (sum_le_sum fun p _ => hood_size G p)
  simp [Node,Occ,card_univ] at a
  omega

theorem vertex_bound [Fintype C] (h : Independent G A) : A.card ≤ 4*Fintype.card C := by
  have e := (card_image_of_injOn h.inj).symm.le.trans (card_le_univ _)
  simp [Slot,Occ] at e
  omega

end
end EpsNets3D.Transversals.CheckRows
