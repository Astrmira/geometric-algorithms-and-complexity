module

public import EpsNetsAnalysis.Transversals.Dual.Paint
public import EpsNetsAnalysis.Transversals.Dual.Bands

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS TwoB.Upper
variable {V : Type} {M : V → ℝ → Prop} {C : Charts V} {E : V → Ell} {p : ℝ → Pt}
  {S U : Finset ℝ} {I J K : Finset V} {i j : V} {x y z : ℝ} {L : ℕ}

variable {j0 : V → ℤ} {d : Paint}

def charts (j0 : V → ℤ) (p : ℝ → Pt) : Charts V :=
  ⟨j0,grid,fun i x => grid i (slope (p x))⟩

def trace (d : Paint) (E : V → Ell) (j0 : V → ℤ) (p : ℝ → Pt) (i : V) (x : ℝ) :=
  panel d (E i) (j0 i) (p x)

theorem in_box (h : ∀ x, (p x).1 = x) :
    Together (charts j0 p) i x y ↔ key (j0 i) (p x) = key (j0 i) (p y) := by
  simp only [Together,charts,key,Prod.mk.injEq,h]

theorem real_arcs (u : ∀ i, Scale (E i) (j0 i)) (h : ∀ x, (p x).1 = x)
    (n : ∀ i x, radialSq (E i) (p x) ≠ 1) :
    Arcs (charts j0 p) E p (trace d E j0 p) := by
  refine ⟨h,?_,fun a _ _ e => grid_mono a e.le,?_,fun i => (u i).ratio,
    fun _ _ w => w.2,?_,?_,?_⟩
  · intro i x y w v a e
    have f := key_up e (w.1.2.trans v.1.2.symm)
    simp only [key,Prod.mk.injEq,h] at f
    exact f
  · intro a x y e
    exact lt_of_not_ge (fun l => e.not_ge (grid_mono _ l))
  · intro i x y w v
    have f : Covers d (E i) (j0 i) (p y) := ⟨w.1.1,((in_box h).mp v).symm.trans w.1.2⟩
    refine ⟨f.safe (u i), fun e => ?_⟩
    exact lt_of_le_of_ne (le_of_not_gt (fun l => e ⟨f,l⟩)) (n i y).symm
  · intro i j x y w v e q
    have g : j0 i = j0 j := e
    obtain ⟨p1,b1,r1,y1⟩ := w.1.1.2.2
    obtain ⟨p2,b2,r2,y2⟩ := v.1.1.2.2
    have z := (in_box h).mp q
    have a : key (j0 i) p1 = key (j0 i) p2 := by
      rw [y1,←w.1.2,z,g,v.1.2,y2]
    exact (u i).nearby (by rw [g];exact u j) b1 b2 r1 r2 a
      (w.1.1.2.1.trans (by rw [g];exact v.1.1.2.1.symm))
  intro i j x y w v e
  exact (u i).separated (u j) e (w.1.1.1.trans v.1.1.1.symm)

theorem panel_pairs [Fintype V] (u : ∀ i, Scale (E i) (j0 i))
    (h : ∀ x, (p x).1 = x) (n : ∀ i x, radialSq (E i) (p x) ≠ 1)
    (r : 4*Fintype.card V+1 ≤ ack L 3)
    (g : ∀ x ∈ S, (labels (trace d E j0 p) I x).card = 2)
    (v : Set.InjOn (labels (trace d E j0 p) I) ↑S) :
    S.card ≤ fee (104*(L+1))*I.card :=
  ((real_arcs u h n).good L r).pairs I g v

end
end EpsNets3D.Transversals.Dual
