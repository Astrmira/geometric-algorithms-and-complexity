module

public import EpsNetsAnalysis.Transversals.Treetop.Count
public import EpsNetsAnalysis.Transversals.Treetop.Inner

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


open Bend

abbrev Axis (k c : ℕ) := Fin c ⊕ Pair k

def clock (H : Gauge) : Axis k c → ℝ
  | .inl _ => 1
  | .inr e => Choice.time H e.val.1 e.val.2

def code (f : Fin t ↪ (Fin c → Fin m)) (i : Leaf k m t) : Axis k c → Fin m
  | .inl a => f i.1 a
  | .inr e => i.2 e

theorem code_inj (f : Fin t ↪ (Fin c → Fin m)) : Function.Injective (code (k:=k) f) := by
  intro i j h
  exact Prod.ext (f.injective (funext fun a => congrFun h (.inl a)))
    (funext fun e => congrFun h (.inr e))

theorem code_along (f : Fin t ↪ (Fin c → Fin m)) {i j : Leaf k m t} {e : Pair k}
    (h : Line i j e) : Along (Sum.inr e) (code f i) (code f j) := by
  refine ⟨h.2.1,?_⟩
  rintro (a|l) u
  · exact congrFun (congrArg f h.1) a
  exact h.2.2 l (by rintro rfl;exact u rfl)

theorem selection {H G : Gauge} (r : Choice.Ready H k) (e : Pair k) :
    Selector H G (clock (c:=c) H) (Choice.symbol H) (.inr e) e.val.1 e.val.2 := by
  refine ⟨?_,Choice.step e.property,fun i _ _ u v _ a b => Choice.strict r e.property i u v a b⟩
  rintro (a|l) u
  · exact Choice.space_unit H e.property
  apply Choice.space_pair r e.property l.property
  intro z
  exact u (congrArg Sum.inr (Subtype.ext z.symm))

theorem clock_start (H : Gauge) (e : Axis k c) : 1 ≤ clock H e := by
  cases e with
  | inl _ => exact le_rfl
  | inr x => exact Choice.has_time H x.property

theorem clock_bound {H : Gauge} (r : Choice.Ready H k) (e : Axis k c) :
    clock H e ≤ H.hi (8*k+1) := by
  cases e with
  | inl _ => exact H.h1 _
  | inr x => exact Choice.horizon r _ _

theorem manufacture {H G : Gauge} (d : G.depth = 1000) (r : Choice.Ready H k)
    (f : Fin t ↪ (Fin c → Fin m))
    (u : Forest H G (clock (k:=k) (c:=c) H) m)
    (h : 4 ≤ Fintype.card (Sites k m t)) (s : (Fintype.card (Sites k m t):ℝ) ≤ G.r) :
    ∃ P : Sites k m t → Pt, Function.Injective P ∧ General P ∧
      Mesh.IntegralBound P (G.hi 8006) ∧ Pattern P := by
  let α := code (k:=k) f
  have w : H.r ≤ G.r := by simpa using (H.hm (by decide : 1 ≤ 84)).trans u.large
  obtain ⟨P,hi,hg,b,z⟩ := build d.ge (fun i => u.leaf (α i))
    (Choice.small_symbol r w) h s
  rw [d] at b
  refine ⟨P,hi,hg,b,?_⟩
  intro i j l h
  obtain ⟨a,e⟩ := u.support (code_inj f) (code_along f h) (selection r l)
  exact z i j _ _ a e

end Levels

end
end EpsNets3D.Transversals.Treetop
