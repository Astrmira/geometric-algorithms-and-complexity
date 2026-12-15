module

public import EpsNetsAnalysis.Transversals.Remaining.PrivatePins

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

variable {S : Finset (Row E T g)} (m : S.card < g) (a : ∀ r ∈ S, Active (matrix G D) S r)

def trackRow (T : Type) (e : E) (j : Fin (2*g+1)) : Row E T g := .inl (e,.inl j)

theorem lane_use {e f : E} {u : Fin (2*g)} {j : Fin (2*g+1)} {b}
    (eq : stripe G D f (.inl j) b = lane e u) :
    f=e ∧ (j=u.succ ∨ j=u.castSucc) := by
  fin_cases b
  · change front (source (G.left f)) (lane f) j = _ at eq
    cases j using Fin.cases with
    | zero => cases eq
    | succ i =>
      rw [front_succ] at eq
      obtain ⟨rfl,rfl⟩ := Prod.mk.inj (Sum.inl.inj (Sum.inr.inj eq))
      simp
  · change back (source (G.right f)) (lane f) j = _ at eq
    cases j using Fin.lastCases with
    | last => rw [back_end] at eq;cases eq
    | cast i =>
      rw [back_cast] at eq
      obtain ⟨rfl,rfl⟩ := Prod.mk.inj (Sum.inl.inj (Sum.inr.inj eq))
      simp
  cases eq

include m a

theorem lane_shared {e : E} {u : Fin (2*g)} {r : Row E T g} (b : r ∈ S)
    (h : Uses (matrix G D) r (lane e u)) :
    r=trackRow T e u.succ ∨ r=trackRow T e u.castSucc := by
  rcases r with ⟨f,j|v⟩|⟨t,y⟩
  · obtain ⟨i,q⟩ := h
    obtain ⟨rfl,d⟩ := lane_use G D (f:=f) (j:=j) (b:=i) q
    rcases d with rfl|rfl
    · exact .inl rfl
    exact .inr rfl
  · exact (no_load G D m a f v b).elim
  exact (global_empty G D m a t y b).elim

theorem connected (e : E) (u : Fin (2*g)) :
    trackRow T e u.castSucc ∈ S ↔ trackRow T e u.succ ∈ S := by
  constructor
  · intro b
    obtain ⟨r,y,n,i,q⟩ := (require_link G D m a b).2
    change matrix G D r i = back (source (G.right e)) (lane e) u.castSucc at q
    rw [back_cast] at q
    have z := (lane_shared G D m a y ⟨i,q⟩).resolve_right n
    exact z ▸ y
  intro b
  obtain ⟨r,y,n,i,q⟩ := (require_link G D m a b).1
  change matrix G D r i = front (source (G.left e)) (lane e) u.succ at q
  rw [front_succ] at q
  have z := (lane_shared G D m a y ⟨i,q⟩).resolve_left n
  exact z ▸ y

theorem too_long (e : E) (j : Fin (2*g+1)) : trackRow T e j ∉ S := by
  have z (u : Fin (2*g+1)) : trackRow T e 0 ∈ S ↔ trackRow T e u ∈ S := by
    induction u using Fin.induction with
    | zero => rfl
    | succ i ih => exact ih.trans (connected G D m a e i)
  intro t
  have c : (univ : Finset (Fin (2*g+1))).card ≤ S.card :=
    card_le_card_of_injOn (trackRow T e) (fun u _ => (z u).mp ((z j).mpr t))
      (fun _ _ _ _ h => Sum.inl.inj (congrArg Prod.snd (Sum.inl.inj h)))
  rw [card_univ,Fintype.card_fin] at c
  omega

omit m a in
theorem long_girth : Rigid (matrix G D) g := by
  intro W p q
  apply eq_empty_of_forall_notMem
  rintro (⟨e,j|i⟩|⟨t,y⟩)
  · exact too_long G D p q e j
  · exact no_load G D p q e i
  exact global_empty G D p q t y

end
end EpsNets3D.Transversals.LongGap
