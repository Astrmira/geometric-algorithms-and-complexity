module

public import EpsNetsAnalysis.Transversals.Remaining.JointPlane

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

def value (t : ℕ) := if t = 0 then 0 else if t = 1 then 3 else 4
def extra (t : ℕ) := if t = 0 then 3 else if t = 1 then 1 else 0
def loss (t : ℕ) := if t = 1 then 3 else if t = 2 then 1 else 0
def alive (t : ℕ) := if 0 < t then 1 else 0

theorem value_le (t : ℕ) : value t ≤ 4 := by unfold value; split_ifs <;> omega

theorem rise (t : ℕ) : value (t+1) = value t + extra t := by
  cases t with
  | zero => decide
  | succ t => cases t with
    | zero => decide
    | succ t => simp [value,extra]

-- 只替换一个中心。旧指示量和新指示量可以同时为一。
theorem replace_value {t t' x y : ℕ} (a : x ≤ 1) (b : y ≤ 1) (c : x ≤ t)
    (e : t' + x = t + y) : value t + extra t * y ≤ value t' + loss t * x := by
  unfold value extra loss
  have hx : x = 0 ∨ x = 1 := by omega
  have hy : y = 0 ∨ y = 1 := by omega
  rcases hx with rfl|rfl <;> rcases hy with rfl|rfl <;>
    simp only [Nat.mul_zero,Nat.mul_one] <;> split_ifs <;> omega

theorem three_fifths (t c : ℕ) :
    3*alive c + loss t*t ≤ 5*alive t + extra t*c := by
  unfold alive loss extra
  split_ifs <;> omega

variable {I : Type} {C : Finset I} {A B : I → Graph I} {d : Stars.Task I} {v u : I}

def asks (d : Stars.Task I) (v u : I) := d.extend v {{u,v}} (d.r v)

def mark (d : Stars.Task I) (C : Finset I) (u v : I) (S : Graph I) :=
  if v ∉ C ∧ {u,v} ∈ S ∧ asks d v u then 1 else 0

def count (d : Stars.Task I) (C : Finset I) (A : I → Graph I) (v : I) :=
  ∑ u ∈ C, mark d C u v (A u)

def fee (C : Finset I) (A : I → Graph I) := ∑ u ∈ C, (A u).card

def Valid (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  ∀ u ∈ C, d.row u (A u)

def change (A : I → Graph I) (u : I) (S : Graph I) (v : I) :=
  if v=u then S else A v

theorem Valid.change {S : Graph I} (h : Valid d C A) (s : d.row u S) :
    Valid d C (Choice.change A u S) := by
  intro v m
  unfold Choice.change
  split
  next e => exact e.symm ▸ s
  next => exact h _ m

theorem mark_bit (d : Stars.Task I) (C : Finset I) (u v : I) (S : Graph I) : mark d C u v S ≤ 1 := by
  unfold mark;split <;> decide

theorem count_lower (d : Stars.Task I) (m : u ∈ C) (v : I) (A : I → Graph I) :
    mark d C u v (A u) ≤ count d C A v :=
  single_le_sum (f:=fun u => mark d C u v (A u)) (fun _ _ => Nat.zero_le _) m

theorem change_sum {f : I → Graph I → ℕ} {S : Graph I} (m : u ∈ C) :
    (∑ i ∈ C, f i (change A u S i)) + f u (A u) = (∑ i ∈ C, f i (A i)) + f u S := by
  have a : ∑ i ∈ C.erase u, f i (change A u S i) = ∑ i ∈ C.erase u, f i (A i) :=
    sum_congr rfl fun i mi => by rw [change,ite_eq_right (mem_erase.mp mi).1]
  rw [← add_sum_erase _ (fun i => f i (change A u S i)) m,← add_sum_erase _ (fun i => f i (A i)) m,a]
  simp only [change,ite_true]
  omega

theorem count_step (d : Stars.Task I) (m : u ∈ C) (v : I) (A : I → Graph I) (S : Graph I) :
    value (count d C A v) + extra (count d C A v) * mark d C u v S ≤
    value (count d C (change A u S) v) + loss (count d C A v) * mark d C u v (A u) :=
  replace_value (mark_bit ..) (mark_bit ..) (count_lower d m v A)
    (change_sum (f:=fun i => mark d C i v) m)

end
end EpsNets3D.Transversals.Choice
