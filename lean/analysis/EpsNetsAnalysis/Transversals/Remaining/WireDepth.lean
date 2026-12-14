module

public import EpsNetsAnalysis.Transversals.Remaining.SparseSystem

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

abbrev Sheet (g : ℕ) := Equiv.Perm (Board g)
abbrev Side (g : ℕ) := Pin × Sheet g
def sheets (g : ℕ) := Fintype.card (Sheet g)

theorem sheets_pos (g : ℕ) : 0 < sheets g := Fintype.card_pos

theorem side_card (g : ℕ) : Fintype.card (Side g) = 3*sheets g := by
  rw [Fintype.card_prod,Fintype.card_fin]
  rfl

variable {g : ℕ} {r y : Side g} {x : Board g} {a : Pin}

def wire (g : ℕ) : Tri (Side g) (Side g) :=
  fun r a => (a,move (r.1,a) * r.2)

theorem wire_inj (r : Side g) : Function.Injective (wire g r) :=
  fun _ _ e => congrArg Prod.fst e

theorem wire_different (n : y ≠ r) (e : Uses (wire g) y (wire g r a)) :
    y.1 ≠ r.1 ∧ move (y.1,a) * y.2 = move (r.1,a) * r.2 := by
  obtain ⟨b,h⟩ := e
  have : b=a := congrArg Prod.fst h
  subst b
  have z : move (y.1,a) * y.2 = move (r.1,a) * r.2 := congrArg Prod.snd h
  refine ⟨?_,z⟩
  intro f
  rw [f] at z
  exact n (Prod.ext f (mul_left_cancel z))

def depth (x : Board g) (r : Side g) := (r.2 x).val.length

theorem down_two (n : y ≠ r) (e : Uses (wire g) y (wire g r a))
    (p : (r.2 x).val.head? ≠ some (r.1,a)) (q : depth x r + 1 < 2*g) :
    depth x y = depth x r + 2 := by
  obtain ⟨m,b⟩ := wire_different n e
  have w : move (y.1,a) (y.2 x) = move (r.1,a) (r.2 x) :=
    congrArg (fun f : Sheet g => f x) b
  have k : y.2 x = move (y.1,a) (move (r.1,a) (r.2 x)) := by
    rw [← w];exact (stroke_twice _ _).symm
  unfold depth at *
  have t := push (r.1,a) (r.2 x) p (by omega)
  have v := push (y.1,a) (move (r.1,a) (r.2 x)) (by simp [t,Ne.symm m]) (by simp [t,q])
  rw [k,v,t]
  rfl

theorem next_row {S : Finset (Side g)} (x : Board g)
    (p : Active (wire g) S r) (q : depth x r + 1 < 2*g) :
    ∃ y ∈ S, depth x y = depth x r + 2 := by
  obtain ⟨a,b,n,c,d⟩ := p
  by_cases h : (r.2 x).val.head? = some (r.1,a)
  · obtain ⟨y,m,u,e⟩ := d
    exact ⟨y,m,down_two u e (by simp [h,n]) q⟩
  obtain ⟨y,m,u,e⟩ := c
  exact ⟨y,m,down_two u e h q⟩

end
end EpsNets3D.Transversals.LongGap
