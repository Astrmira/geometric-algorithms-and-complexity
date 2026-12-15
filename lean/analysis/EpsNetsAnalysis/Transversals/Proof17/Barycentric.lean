module

public import EpsNetsAnalysis.Transversals.Proof17.MonotoneRows

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

/-- 点 o 与任意三个标号仿射无关。 -/
def Apart (v : A → Space 3) (o : Space 3) :=
  ∀ S : Finset A, S.card ≤ 3 → ∃ a : Form 3, eval a o = 1 ∧ ∀ i ∈ S, eval a (v i) = 0

def Rep (v : A → Space 3) (o : Space 3) (w : A → ℝ) :=
  ∀ a : Form 3, (∑ i, w i * eval a (v i)) = eval a o

def positive (w : A → ℝ) := univ.filter (fun i => 0 < w i)

structure Mix (v : A → Space 3) (o : Space 3) (Q : Finset A) (w : A → ℝ) : Prop where
  rep : Rep v o w
  nn : ∀ i, 0 ≤ w i
  pos : positive w = Q

def Base (v : A → Space 3) (o : Space 3) (Q : Finset A) :=
  Q.card = 4 ∧ ∃ w, Mix v o Q w

abbrev Bases (v : A → Space 3) (o : Space 3) := {Q : Finset A // Base v o Q}

omit [DecidableEq A] in
theorem Rep.total (h : Rep v o w) : ∑ i, w i = 1 := by
  simpa [FreeSites.eval] using h (0,1)

omit [DecidableEq A] in
theorem Mix.in_pos (h : Mix v o Q w) (i) : i ∈ Q ↔ 0 < w i := by
  rw [← h.pos];simp [positive]

omit [DecidableEq A] in
theorem Mix.off (h : Mix v o Q w) {i} (m : i ∉ Q) : w i = 0 :=
  le_antisymm (le_of_not_gt (mt (h.in_pos i).mpr m)) (h.nn i)

omit [DecidableEq A] in
theorem Mix.eval_sum (h : Mix v o Q w) (a : Form 3) :
    (∑ i ∈ Q, w i * eval a (v i)) = eval a o := by
  rw [← h.rep a]
  exact sum_subset (subset_univ _) fun _ _ l => by rw [h.off l,zero_mul]

omit [DecidableEq A] in
theorem Mix.lower (h : Mix v o Q w) (t : Apart v o) : 4 ≤ Q.card := by
  by_contra! z
  obtain ⟨a,l,r⟩ := t Q (by omega)
  have u := h.eval_sum a
  rw [l,sum_eq_zero fun i m => by rw [r i m,mul_zero]] at u
  exact zero_ne_one u

omit [DecidableEq A] in
theorem Mix.compare (h : Mix v o Q w) {c : Score} (b : ∀ i ∈ Q, c (v i) < c o) : False := by
  let a : Form 3 := ((InnerProductSpace.toDual ℝ (Space 3)).symm c.toContinuousLinearMap,-c o)
  have r (y) : eval a y = c y - c o := by simp [FreeSites.eval,a,sub_eq_add_neg]
  have n : Q.Nonempty := by
    by_contra m
    have q := h.rep.total
    rw [sum_eq_zero fun i _ => h.off (fun f => m ⟨i,f⟩)] at q
    exact zero_ne_one q
  have t := sum_neg (s:=Q) (f:=fun i => w i * eval a (v i)) (fun i l =>
    mul_neg_of_pos_of_neg ((h.in_pos i).mp l) (by rw [r];exact sub_neg.mpr (b i l))) n
  rw [h.eval_sum,r,sub_self] at t
  exact lt_irrefl _ t

end
end EpsNets3D.Transversals.Records.Gale
