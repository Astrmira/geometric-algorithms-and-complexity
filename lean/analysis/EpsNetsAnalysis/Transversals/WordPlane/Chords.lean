module

public import EpsNetsAnalysis.Transversals.WordPlane.Letters

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


variable {l : I → Option A} {a b : A} {u : A → ℝ}

theorem distinct (e : Active l) : Function.Injective (fun a => fill a l) := by
  obtain ⟨i,h⟩ := e
  intro p q t
  simpa [fill,h] using congrFun t i

theorem unique (e : a ≠ b) (l : I → Option A) :
    pattern (fill a l) (fill b l)=l := by
  funext i
  rcases h : l i with _|c
  · simp [pattern,fill,h,e]
  simp [pattern,fill,h]

variable [Fintype I]

def rate (p : I → ℝ) (l : I → Option A) := ∑ i,if l i=none then p i else 0

theorem diff (u : A → ℝ) (p : I → ℝ) (l : I → Option A) (a b : A) :
    image u p (fill a l)-image u p (fill b l)=rate p l*(u a-u b) := by
  unfold image rate
  rw [←sum_sub_distrib,sum_mul]
  apply sum_congr rfl
  intro i _
  unfold fill
  cases l i <;> simp [mul_sub]

theorem on_line (u : A → ℝ) (p q : I → ℝ) (l : I → Option A) (a b c : A) :
    turn (image u p) (image u q) (fill a l) (fill b l) (fill c l)=0 := by
  unfold turn
  simp only [diff]
  ring

structure Accurate (u : A → ℝ) (p q : I → ℝ) : Prop where
  exact_letters : Rigid u
  inj : Function.Injective (image u p)
  exact_turn : ∀ x y z,turn (image u p) (image u q) x y z=0 →
    ∀ i,turn (image u p) (fun w => u (w i)) x y z=0

variable {p q : I → ℝ} {v w r : I → A}

theorem Accurate.precise (e : Accurate u p q) (s : Apart v w r)
    (f : turn (image u p) (image u q) v w r=0) :
    v ∈ Set.range (fun a => fill a (pattern v w)) ∧
    w ∈ Set.range (fun a => fill a (pattern v w)) ∧
    ∀ x,turn (image u p) (image u q) v w x=0 ↔
      x ∈ Set.range (fun a => fill a (pattern v w)) := by
  let l := pattern v w
  obtain ⟨i,h⟩ := Function.ne_iff.mp s.1
  obtain ⟨a,b,_⟩ := together e.exact_letters e.inj s (e.exact_turn _ _ _ f) h
  refine ⟨⟨_,a⟩,⟨_,b⟩,fun x => ⟨fun t => ?_,?_⟩⟩
  · by_cases z : v=x
    · exact ⟨_,a.trans z⟩
    by_cases y : w=x
    · exact ⟨_,b.trans y⟩
    exact ⟨_,(together e.exact_letters e.inj ⟨s.1,z,y⟩ (e.exact_turn _ _ _ t) h).2.2⟩
  rintro ⟨c,rfl⟩
  have m := on_line u p q l (v i) (w i) c
  change turn _ _ (fill _ (pattern v w)) (fill _ (pattern v w)) _=0 at m
  rw [a,b] at m
  exact m

theorem Accurate.only (e : Accurate u p q) (h : Active l) (m : a ≠ b) (x : I → A) :
    turn (image u p) (image u q) (fill a l) (fill b l) x=0 ↔
      x ∈ Set.range (fun r => fill r l) := by
  constructor
  · intro t
    by_cases z : fill a l=x
    · exact ⟨_,z⟩
    by_cases y : fill b l=x
    · exact ⟨_,y⟩
    have f := (e.precise ⟨(distinct h).ne m,z,y⟩ t).2.2 x
    rw [unique m] at f
    exact f.mp t
  rintro ⟨r,rfl⟩
  exact on_line ..

end
end EpsNets3D.Transversals.WordPlane
