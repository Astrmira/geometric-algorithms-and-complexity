module

public import EpsNetsAnalysis.Transversals.LocalBall.Frame

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

open Lines.Lattice

def depth (k : ℕ) := 128*k*55

def sep (k : ℕ) := radius k ^ 50 / 2

theorem sep_pos (k : ℕ) : 0 < sep k := half_pos (pow_pos (dy_pos _) _)

theorem Frame.round (A : Frame) (h : 0 < k) (T : Finset (Site k)) (o : Kid k) :
    ∃ (F : Kid k → Space) (G : Test k → Space),
      F o = A.p ∧ (∀ i, i ≠ o → Grid (depth k) (F i)) ∧
      (∀ i, dist (F i) A.p ≤ 3 * radius k) ∧
      (∀ j,dist (G j) A.q ≤ 2 * radius k) ∧
      ∀ i j, Margin (hit T j i) (sep k) (F i) (G j) := by
  obtain ⟨X,Y,v,b,c,w⟩ := A.place h T o
  let F := fun i => if i = o then A.p else snap (depth k) (X i)
  have E (i : Kid k) : dist (F i) (X i) ≤ sep k := by
    by_cases a : i=o
    · simpa [a,F,v] using (sep_pos k).le
    rw [show F i = snap (depth k) (X i) by simp [F,a]]
    apply (snap_err _ _).trans
    change 2 * dy (128*k*55) ≤ _
    rw [←dy_pow]
    change 2 * radius k ^ 55 ≤ radius k ^ 50 / 2
    linarith [(tiny h).step (by decide : 50 < 55),pow_nonneg (tiny h).pos.le 55]
  refine ⟨F,Y,by simp [F],?_,?_,c,?_⟩
  · intro i a
    simpa [F,a] using snap_grid (depth k) (X i)
  · intro i
    have e : sep k ≤ radius k := by
      unfold sep
      linarith [(tiny h).low (by decide : 0 < 50),(tiny h).pos]
    linarith [dist_triangle (F i) (X i) A.p,E i,b i]
  intro i j
  have r := E i
  unfold sep at r ⊢
  constructor
  · intro a
    linarith [dist_triangle (F i) (X i) (Y j),(w i j).1 a]
  intro a
  linarith [dist_triangle (X i) (F i) (Y j),(w i j).2 a,dist_comm (F i) (X i)]

/-- 下一层每个孩子都继承一条严格分隔兄弟的单位方向。 -/
structure Branch (A : Frame) (T : Finset (Site k)) (o : Kid k) where
  child : Kid k → Frame
  ball : Test k → Space
  zero : (child o).p = A.p
  grid : ∀ i, i ≠ o → Grid (depth k) (child i).p
  points : ∀ i, dist (child i).p A.p ≤ 3 * radius k
  centers : ∀ j, dist (ball j) A.q ≤ 2 * radius k
  moves : ∀ i, dist (child i).q A.q ≤ 7 * radius k
  margin : ∀ i j, Margin (hit T j i) (sep k) (child i).p (ball j)
  apart : ∀ i l, l ≠ i → 1 + sep k ≤ dist (child l).p (child i).q

theorem branch_exists (A : Frame) (h : 0 < k) (T : Finset (Site k)) (o : Kid k) :
    Nonempty (Branch A T o) := by
  obtain ⟨F,G,z,g,v,w,m⟩ := A.round h T o
  let Y := fun i => G (.inl i)
  have a (i : Kid k) : 1 - 5*radius k ≤ dist (Y i) (F i) := by
    linarith [A.unit,dist_triangle A.q (Y i) A.p,dist_triangle (Y i) (F i) A.p,
      dist_comm A.q (Y i),v i,show dist (Y i) A.q ≤ 2*radius k from w _]
  have b (i : Kid k) : dist (Y i) (F i) ≤ 1 := by
    rw [dist_comm]
    exact ((m i (.inl i)).1 (by exact rfl)).trans (sub_le_self _ (sep_pos k).le)
  choose Z u d l using (fun i => extend_ray (by linarith [a i,(tiny h).small] :
    0 < dist (Y i) (F i)) (b i))
  refine ⟨⟨fun i => ⟨F i,Z i,u i⟩,G,z,g,v,w,?_,m,?_⟩⟩
  · intro i
    change dist (Z i) A.q ≤ _
    linarith [d i,dist_triangle (Z i) (Y i) A.q,a i,show dist (Y i) A.q ≤ 2*radius k from w _]
  intro i j e
  apply l i (F j) _ _ (sep_pos k).le ((m j (.inl i)).2 e)
  linarith [dist_triangle_right (F j) (F i) A.p,v j,v i,(tiny h).small]

def spawn (A : Frame) (h : 0 < k) (T : Finset (Site k)) (o : Kid k) : Branch A T o :=
  Classical.choice (branch_exists A h T o)

end
end EpsNets3D.Transversals.LocalBall
