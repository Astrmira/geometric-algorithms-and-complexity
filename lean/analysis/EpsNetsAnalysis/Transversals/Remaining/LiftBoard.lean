module

public import EpsNetsAnalysis.Transversals.Progress.Ballots

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

abbrev Pin := Fin 3
abbrev Ink := Pin × Pin
def Board (g : ℕ) := {l : List Ink // l.length ≤ 2*g ∧ l.IsChain (· ≠ ·)}

def pad {g : ℕ} (l : Board g) :
    Σ n : Fin (2*g+1), List.Vector Ink n.val :=
  ⟨⟨l.val.length,Nat.lt_succ_of_le l.property.1⟩,⟨l.val,rfl⟩⟩

instance (g : ℕ) : Fintype (Board g) :=
  Fintype.ofInjective pad (by
    intro x y e
    have h := congrArg (fun z : Σ n : Fin (2*g+1), List.Vector Ink n.val => z.2.val) e
    exact Subtype.ext h)

def blank (g : ℕ) : Board g := ⟨[],by simp⟩

def twist (g : ℕ) (t : Ink) (l : List Ink) :=
  if l.head? = some t then l.tail else if l.length < 2*g then t::l else l

theorem leading {l : List Ink} {t : Ink} :
    (t::l).IsChain (· ≠ ·) ↔ l.head? ≠ some t ∧ l.IsChain (· ≠ ·) := by
  cases l with
  | nil => simp
  | cons a l => simp [List.isChain_cons_cons,ne_comm]

theorem returns {g : ℕ} (t : Ink) (l : List Ink)
    (h : l.length ≤ 2*g ∧ l.IsChain (· ≠ ·)) :
    ((twist g t l).length ≤ 2*g ∧ (twist g t l).IsChain (· ≠ ·)) ∧
      twist g t (twist g t l) = l := by
  by_cases e : l.head? = some t
  · cases l with
    | nil => simp at e
    | cons a l =>
      have m : a=t := Option.some.inj e
      subst a
      rw [leading] at h
      have u : l.length < 2*g := h.1
      simp [twist,h.2.1,h.2.2,u,u.le]
  by_cases m : l.length < 2*g
  · have r := (leading (t:=t)).mpr ⟨e,h.2⟩
    simp only [twist,ite_eq_right e,ite_eq_left m,List.length_cons,List.head?_cons,
      ite_true,List.tail_cons,r]
    simp [m]
  simp [twist,e,m,h]

def stroke {g : ℕ} (t : Ink) (x : Board g) : Board g :=
  ⟨twist g t x.val,(returns t x.val x.property).1⟩

theorem stroke_twice {g : ℕ} (t : Ink) (x : Board g) : stroke t (stroke t x) = x :=
  Subtype.ext (returns t x.val x.property).2

def move {g : ℕ} (t : Ink) : Equiv.Perm (Board g) :=
  ⟨stroke t,stroke t,stroke_twice t,stroke_twice t⟩

theorem push {g : ℕ} (t : Ink) (x : Board g) (p : x.val.head? ≠ some t)
    (a : x.val.length < 2*g) : (move t x).val = t::x.val := by
  exact show twist g t x.val = _ by rw [twist,ite_eq_right p,ite_eq_left a]

end
end EpsNets3D.Transversals.LongGap
