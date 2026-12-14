module

public import EpsNetsAnalysis.Transversals.Remaining.Envelope

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap

-- 在全部角点上同一条必要不等式都严格失败，才可排除这两个格。
def angular (x y : Z3) : Bool :=
  let d := 2*zdot x y
  decide (0 < d ∧ zdot x x * zdot y y < d*d)

def projected (L H : ℤ) (x y : Z3) : Bool :=
  decide (zdot x x * H < 2*zdot x y*L)

def every (A B : Cell) (test : Z3 → Z3 → Bool) :=
  A.vertices.all fun x => B.vertices.all (test x)

def excludes (A B : Cell) :=
  every A B angular || every A B (projected A.low B.high) ||
    every B A (projected B.low A.high)

theorem angle {x y : Z3} (h : angular x y = true) :
    ‖point x‖*‖point y‖ < 2*inner ℝ (point x) (point y) := by
  have j : 0 < 2*zdot x y ∧ zdot x x * zdot y y < 2*zdot x y*(2*zdot x y) :=
    of_decide_eq_true h
  rw [real_dot]
  have l : 0 < 2*(zdot x y:ℝ) := by exact_mod_cast j.1
  have e : (‖point x‖*‖point y‖)^2 < (2*(zdot x y:ℝ))^2 := by
    rw [mul_pow,real_sq,real_sq,sq]
    exact_mod_cast j.2
  by_contra! le
  exact (not_lt_of_ge (pow_le_pow_left₀ l.le le 2)) e

variable {A B : Cell} {u v : V} {r t : ℝ}

private theorem extend {test : Z3 → Z3 → Bool} {P : V → V → Prop}
    (e : every A B test = true)
    (k : ∀ x y, test x y = true → P (point x) (point y)) :
    ∀ x ∈ A.vertices.map point, ∀ y ∈ B.vertices.map point, P x y := by
  intro x hx y hy
  obtain ⟨i,hi,rfl⟩ := List.mem_map.mp hx
  obtain ⟨j,hj,rfl⟩ := List.mem_map.mp hy
  exact k i j (List.all_eq_true.mp (List.all_eq_true.mp e i hi) j hj)

theorem weight (a : Represents A u r) (b : Represents B v t)
    (p : 2*inner ℝ u v*r ≤ ‖u‖^2*t)
    (h : every A B (projected A.low B.high) = true) : False := by
  apply reject_weight a.1 b.1 p (by exact_mod_cast a.2.1 : (0:ℝ) ≤ A.low)
    a.2.2.1 b.2.2.2.1 b.2.2.2.2
  refine extend h ?_
  intro x y z
  have w : zdot x x * B.high < 2*zdot x y*A.low := of_decide_eq_true z
  rw [real_sq,real_dot]
  exact_mod_cast w

theorem symmetric (p : Together u v r t) : Together v u t r := by
  rw [Together,real_inner_comm,mul_comm ‖v‖]
  exact ⟨p.1,p.2.2,p.2.1⟩

theorem compatible (a : Represents A u r) (b : Represents B v t)
    (p : Together u v r t) (e : excludes A B = true) : False := by
  simp only [excludes,Bool.or_eq_true] at e
  rcases e with (e|e)|e
  · exact reject_angle a.1 b.1 p (extend e (fun _ _ h => angle h))
  · exact weight a b p.2.1 e
  · exact weight b a (symmetric p).2.1 e

end EpsNets3D.Transversals.GreedyCap
